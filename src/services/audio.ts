import { Audio } from 'expo-av';

export async function configureAudioSession(): Promise<void> {
  await Audio.setAudioModeAsync({
    allowsRecordingIOS: true,
    playsInSilentModeIOS: true,
  });
}

export async function requestMicrophonePermission(): Promise<boolean> {
  const { status } = await Audio.requestPermissionsAsync();
  return status === 'granted';
}

export async function startRecording(): Promise<Audio.Recording> {
  const recording = new Audio.Recording();
  await recording.prepareToRecordAsync({
    android: {
      extension: '.m4a',
      outputFormat: 2, // MPEG_4
      audioEncoder: 3, // AAC
      sampleRate: 44100,
      numberOfChannels: 1,
      bitRate: 128000,
    },
    ios: {
      extension: '.m4a',
      outputFormat: 'aac ' as any,
      audioQuality: 127, // HIGH
      sampleRate: 44100,
      numberOfChannels: 1,
      bitRate: 128000,
      linearPCMBitDepth: 16,
      linearPCMIsBigEndian: false,
      linearPCMIsFloat: false,
    },
    isMeteringEnabled: true,
    web: {
      mimeType: 'audio/webm',
      bitsPerSecond: 128000,
    },
  });
  await recording.startAsync();
  return recording;
}

export async function stopRecording(
  recording: Audio.Recording
): Promise<string | null> {
  await recording.stopAndUnloadAsync();
  return recording.getURI();
}
