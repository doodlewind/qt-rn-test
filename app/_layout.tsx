import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import * as QT from 'react-native-quicktracking-analytics-module';
import { useColorScheme } from '@/hooks/use-color-scheme';
import {
  QUICKTRACKING_APP_KEY,
  QUICKTRACKING_CHANNEL,
  QUICKTRACKING_MAIN_DOMAIN,
  QUICKTRACKING_SUB_DOMAIN,
} from '@/constants/qt';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  // Initialize QuickTracking once on app start
  useEffect(() => {
    try {
      // Set domains before init
      QT.setTrackDomain(QUICKTRACKING_MAIN_DOMAIN, QUICKTRACKING_SUB_DOMAIN);
      // Optional: enable SDK log for debugging
      QT.enableLog?.(true);

      if (Platform.OS === 'android') {
        QT.preInit?.(QUICKTRACKING_APP_KEY, QUICKTRACKING_CHANNEL);
        QT.init(QUICKTRACKING_APP_KEY, QUICKTRACKING_CHANNEL);
      } else {
        // iOS path (kept for parity; not required per task)
        QT.init(QUICKTRACKING_APP_KEY, 'App Store');
      }

      // Fetch and log deviceId
      (async () => {
        try {
          const deviceId = await QT.getDeviceId();
          console.log('QT getDeviceId success:', JSON.stringify(deviceId));
        } catch (e) {
          console.warn('QT getDeviceId failed:', e);
        }
      })();
    } catch (err) {
      console.warn('QT init error:', err);
    }
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
