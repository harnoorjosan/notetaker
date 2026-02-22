import { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { useRecording } from '../src/hooks/useRecording';
import RecordingWaveform from '../src/components/RecordingWaveform';
import RecordingTimer from '../src/components/RecordingTimer';
import StopButton from '../src/components/StopButton';
import LoadingOverlay from '../src/components/LoadingOverlay';
import { colors } from '../src/constants/colors';

export default function RecordingScreen() {
  const { state, processingState, start, stop } = useRecording();

  useEffect(() => {
    start();
  }, []);

  const handleStop = async () => {
    const savedNote = await stop();
    if (savedNote) {
      router.replace(`/note/${savedNote.id}`);
    } else {
      Alert.alert('Error', 'Could not process the recording. Please try again.', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    }
  };

  const isProcessing =
    processingState !== 'idle' && processingState !== 'done' && processingState !== 'error';

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.cancelButton}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        <Text style={styles.statusText}>
          {state.isRecording ? 'Listening...' : 'Starting...'}
        </Text>

        <RecordingWaveform
          metering={state.metering}
          isRecording={state.isRecording}
        />

        <RecordingTimer seconds={state.duration} />

        <StopButton onPress={handleStop} disabled={isProcessing || !state.isRecording} />
        <Text style={styles.hint}>Tap to stop and generate notes</Text>
      </View>

      {isProcessing && <LoadingOverlay stage={processingState} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  cancelButton: {
    padding: 4,
  },
  cancelText: {
    fontSize: 17,
    color: colors.textSecondary,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 60,
  },
  statusText: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 40,
  },
  hint: {
    marginTop: 16,
    fontSize: 14,
    color: colors.textTertiary,
  },
});
