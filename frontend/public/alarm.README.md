# Alarm Sound Setup

The alarm.mp3 file is required for the notification sound feature.

## Option 1: Use an existing audio file
1. Find a .mp3 alarm sound file (e.g., from freesound.org or zapsplat.com)
2. Save it as `alarm.mp3` in this directory
3. Make sure it's a looping-friendly sound (2-5 seconds is ideal)

## Option 2: Generate a beep sound (fallback)
If no audio file is provided, the app will fall back to a programmatic beep sound using the Web Audio API.

## Recommended alarm sounds:
- Classic alarm clock beep
- Police siren
- Air horn
- Doorbell chime
- Notification ping (repeated)

The sound will loop continuously until the user stops it or marks the task complete.
