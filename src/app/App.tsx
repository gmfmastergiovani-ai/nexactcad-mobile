import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useAppStore } from '@/features/app/store/app.store';
import { useAppBootstrap } from '@/hooks/use-app-bootstrap';
import { RootNavigator } from '@/navigation/RootNavigator';
import { AppProviders } from '@/providers/AppProviders';
import { palette, spacing } from '@/theme';

function AppContent() {
  useAppBootstrap();
  const status = useAppStore((state) => state.status);
  const error = useAppStore((state) => state.error);

  if (status !== 'ready') {
    return (
      <View style={styles.center}>
        {status === 'starting' ? (
          <ActivityIndicator color={palette.cyan500} size="large" />
        ) : (
          <Text style={styles.error}>{error}</Text>
        )}
      </View>
    );
  }

  return <RootNavigator />;
}

export function App() {
  return (
    <AppProviders>
      <StatusBar style="light" />
      <AppContent />
    </AppProviders>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    backgroundColor: palette.navy950,
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  error: {
    color: palette.warning,
    textAlign: 'center',
  },
});
