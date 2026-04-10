import { useEffect, useRef, useState, useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import api from '../utils/api';

export const useAlarm = () => {
  const { tasks, markComplete, snoozeTask } = useContext(TaskContext);
  const [alarmTasks, setAlarmTasks] = useState([]);
  const [isAlarmActive, setIsAlarmActive] = useState(false);
  const audioRef = useRef(null);
  const intervalRef = useRef(null);

  // Initialize audio - try MP3 file first, fallback to Web Audio API
  useEffect(() => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    let audioElement = null;
    let useAudioFile = false;

    // Try to use alarm.mp3 file if available
    try {
      audioElement = new Audio('/alarm.mp3');
      audioElement.loop = true;
      useAudioFile = true;
      console.log('Using custom alarm.mp3 file');
    } catch (e) {
      console.log('Custom audio file not available, using Web Audio API');
    }

    audioRef.current = {
      playing: false,
      intervalId: null,
      audioContext,
      useAudioFile,
      audioElement,
      play: function () {
        if (this.playing) return;
        this.playing = true;

        // Try to play custom audio file
        if (this.useAudioFile && this.audioElement) {
          this.audioElement.currentTime = 0;
          this.audioElement.play().catch((err) => {
            console.log('Could not play audio file, falling back to Web Audio API:', err);
            this.useWebAudioAPI();
          });
        } else {
          this.useWebAudioAPI();
        }
      },
      useWebAudioAPI: function () {
        // Fallback: Create beeping alarm using Web Audio API
        this.intervalId = setInterval(() => {
          try {
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();

            osc.connect(gain);
            gain.connect(audioContext.destination);

            osc.frequency.value = 900;
            gain.gain.setValueAtTime(0.4, audioContext.currentTime);

            osc.start(audioContext.currentTime);
            osc.stop(audioContext.currentTime + 0.2);
          } catch (e) {
            console.log('Error in alarm beep:', e);
          }
        }, 300);
      },
      pause: function () {
        this.playing = false;

        // Stop audio file if playing
        if (this.audioElement) {
          this.audioElement.pause();
          this.audioElement.currentTime = 0;
        }

        // Stop Web Audio API beeps
        if (this.intervalId) {
          clearInterval(this.intervalId);
          this.intervalId = null;
        }
      },
      currentTime: 0,
    };

    return () => {
      if (audioRef.current?.intervalId) {
        clearInterval(audioRef.current.intervalId);
      }
      if (audioRef.current?.audioElement) {
        audioRef.current.audioElement.pause();
      }
    };
  }, []);

  // Main alarm check logic
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      const now = new Date();
      const overdue = [];

      tasks.forEach((task) => {
        if (task.completed) return;

        const dueDate = new Date(task.dueDateTime);
        const snoozedUntil = task.snoozedUntil ? new Date(task.snoozedUntil) : null;

        // Check if task is overdue and not snoozed
        if (dueDate <= now) {
          if (!snoozedUntil || now >= snoozedUntil) {
            if (!task.notified) {
              overdue.push(task);
            }
          }
        }
      });

      if (overdue.length > 0) {
        setAlarmTasks(overdue);
        setIsAlarmActive(true);

        // Play audio alarm
        if (audioRef.current && !audioRef.current.playing) {
          audioRef.current.play();
        }

        // Mark tasks as notified (so alarm only triggers once)
        overdue.forEach((task) => {
          if (!task.notified) {
            api.patch(`/tasks/${task._id}`, { notified: true }).catch((err) => {
              console.log('Could not mark task as notified:', err);
            });
          }
        });

        // Request browser notification
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('Task Alert! 🔔', {
            body: `${overdue.length} task(s) are overdue!`,
            icon: '/favicon.ico',
            tag: 'task-alarm',
          });
        }
      }
    }, 1000); // Check every second

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [tasks, markComplete, snoozeTask]);

  const stopAlarm = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsAlarmActive(false);
    setAlarmTasks([]);
  };

  const dismissTask = async (taskId) => {
    try {
      // Mark as notified so alarm doesn't trigger again until manually reset
      await markComplete(taskId);
      setAlarmTasks(alarmTasks.filter((t) => t._id !== taskId));

      if (alarmTasks.length <= 1) {
        stopAlarm();
      }
    } catch (err) {
      console.error('Failed to mark task complete:', err);
    }
  };

  const snoozeTaskAlarm = async (taskId, minutes = 5) => {
    try {
      await snoozeTask(taskId, minutes);
      setAlarmTasks(alarmTasks.filter((t) => t._id !== taskId));

      if (alarmTasks.length <= 1) {
        stopAlarm();
      }
    } catch (err) {
      console.error('Failed to snooze task:', err);
    }
  };

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  return {
    alarmTasks,
    isAlarmActive,
    stopAlarm,
    dismissTask,
    snoozeTaskAlarm,
  };
};
