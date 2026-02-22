export interface Note {
  id: string;
  title: string;
  content: string;
  transcript: string;
  duration: number;
  createdAt: string;
  audioUri?: string;
}

export interface RecordingState {
  isRecording: boolean;
  duration: number;
  metering: number;
  uri: string | null;
}

export type ProcessingState =
  | 'idle'
  | 'transcribing'
  | 'generating'
  | 'saving'
  | 'done'
  | 'error';
