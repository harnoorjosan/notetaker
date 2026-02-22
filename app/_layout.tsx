import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { configureAudioSession } from '../src/services/audio';
import { colors } from '../src/constants/colors';

export default function RootLayout() {
  useEffect(() => {
    configureAudioSession().catch(console.error);
  }, []);

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerShadowVisible: false,
          headerTitleStyle: { fontWeight: '700', fontSize: 17 },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen
          name="index"
          options={{ title: 'Notes', headerLargeTitle: true }}
        />
        <Stack.Screen
          name="recording"
          options={{
            title: '',
            presentation: 'modal',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="note/[id]"
          options={{ title: '' }}
        />
      </Stack>
    </>
  );
}
