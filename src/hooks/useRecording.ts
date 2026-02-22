import { useState, useRef, useEffect } from 'react';
import { Audio } from 'expo-av';
import {
  startRecording,
  stopRecording,
  requestMicrophonePermission,
} from '../services/audio';
import { transcribeAudio, generateNote } from '../services/openai';
import { saveNote } from '../services/database';
import { Note, RecordingState, ProcessingState } from '../types';

export function useRecording() {
  const recordingRef = useRef<Audio.Recording | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [state, setState] = useState<RecordingState>({
    isRecording: false,
    duration: 0,
    metering: -160,
    uri: null,
  });

  const [processingState, setProcessingState] =
    useState<ProcessingState>('idle');

  const start = async () => {
    const granted = await requestMicrophonePermission();
    if (!granted) return;

    recordingRef.current = await startRecording();

    timerRef.current = setInterval(async () => {
      if (!recordingRef.current) return;
      const status = await recordingRef.current.getStatusAsync();
      if (status.isRecording) {
        setState((prev) => ({
          ...prev,
          duration: Math.floor(status.durationMillis / 1000),
          metering: status.metering ?? -160,
        }));
      }
    }, 200);

    setState((prev) => ({ ...prev, isRecording: true }));
  };

  const stop = async (): Promise<Note | null> => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (!recordingRef.current) return null;

    const uri = await stopRecording(recordingRef.current);
    const duration = state.duration;
    setState((prev) => ({ ...prev, isRecording: false, uri }));

    if (!uri) return null;

    try {
      setProcessingState('transcribing');
      const transcript = await transcribeAudio(uri);

      setProcessingState('generating');
      const { title, content } = await generateNote(transcript);

      setProcessingState('saving');
      const note = await saveNote({ title, content, transcript, uri, duration });

      setProcessingState('done');
      return note;
    } catch (err) {
      console.error('Recording pipeline error:', err);
      setProcessingState('error');
      return null;
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (recordingRef.current) {
        recordingRef.current.stopAndUnloadAsync().catch(() => {});
      }
    };
  }, []);

  return { state, processingState, start, stop };
}
