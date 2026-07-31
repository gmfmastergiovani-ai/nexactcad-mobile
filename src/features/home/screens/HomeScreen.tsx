import { Pressable, StyleSheet, Text, View } from 'react-native';

import { FoundationCard } from '@/components/FoundationCard';
import { Screen } from '@/components/Screen';
import { runtimeConfig } from '@/config';
import { APP_NAME, APP_VERSION } from '@/constants/app';
import type { RootScreenProps } from '@/navigation/navigation.types';
import { palette, radius, spacing } from '@/theme';

export function HomeScreen({ navigation }: RootScreenProps<'Home'>) {
  return (
    <Screen>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>NEXACT ECOSYSTEM • {runtimeConfig.name.toUpperCase()}</Text>
        <Text style={styles.title}>{APP_NAME}</Text>
        <Text style={styles.subtitle}>
          Fundação multiplataforma pronta para evoluir com o Desktop e a Web.
        </Text>
        <View style={styles.versionPill}>
          <View style={styles.statusDot} />
          <Text style={styles.version}>M01 · v{APP_VERSION}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Fundação técnica</Text>
      <View style={styles.grid}>
        <FoundationCard
          title="Arquitetura modular"
          description="Camadas desacopladas para interface, regras, serviços e integrações compartilhadas."
        />
        <FoundationCard
          title="Estado e persistência"
          description="Zustand, AsyncStorage e Secure Store com responsabilidades claramente separadas."
        />
        <FoundationCard
          title="NEXACT Core"
          description="Contratos preparados para NGE, DNX, Cloud, licenciamento e demais módulos."
          status="planned"
        />
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.navigate('Settings')}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <Text style={styles.buttonText}>Abrir configurações</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: palette.navy900,
    borderRadius: radius.lg,
    gap: spacing.sm,
    padding: spacing.xl,
  },
  eyebrow: {
    color: palette.cyan300,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  title: {
    color: palette.white,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -1,
  },
  subtitle: {
    color: palette.slate100,
    fontSize: 16,
    lineHeight: 24,
    maxWidth: 560,
  },
  versionPill: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  statusDot: {
    backgroundColor: palette.success,
    borderRadius: 5,
    height: 10,
    width: 10,
  },
  version: {
    color: palette.slate400,
    fontSize: 12,
    fontWeight: '700',
  },
  sectionTitle: {
    color: palette.white,
    fontSize: 20,
    fontWeight: '700',
  },
  grid: {
    gap: spacing.md,
  },
  button: {
    alignItems: 'center',
    backgroundColor: palette.cyan500,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: palette.navy950,
    fontSize: 15,
    fontWeight: '800',
  },
});
