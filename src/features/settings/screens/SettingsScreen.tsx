import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { useSettingsStore } from '@/features/settings/store/settings.store';
import { palette, radius, spacing } from '@/theme';
import type { MeasurementUnit } from '@/types/settings';

const units: readonly MeasurementUnit[] = ['millimeter', 'centimeter', 'meter', 'inch'];

export function SettingsScreen() {
  const unit = useSettingsStore((state) => state.unit);
  const setUnit = useSettingsStore((state) => state.setUnit);
  const precision = useSettingsStore((state) => state.precision);
  const setPrecision = useSettingsStore((state) => state.setPrecision);

  return (
    <Screen>
      <View>
        <Text style={styles.title}>Preferências</Text>
        <Text style={styles.subtitle}>Configurações locais, persistidas neste dispositivo.</Text>
      </View>

      <View style={styles.group}>
        <Text style={styles.label}>Unidade padrão</Text>
        <View style={styles.options}>
          {units.map((option) => (
            <Pressable
              key={option}
              accessibilityRole="button"
              onPress={() => setUnit(option)}
              style={[styles.option, unit === option && styles.optionSelected]}
            >
              <Text style={[styles.optionText, unit === option && styles.optionTextSelected]}>
                {option}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.group}>
        <Text style={styles.label}>Precisão decimal</Text>
        <View style={styles.stepper}>
          <Pressable onPress={() => setPrecision(precision - 1)} style={styles.stepButton}>
            <Text style={styles.stepText}>−</Text>
          </Pressable>
          <Text style={styles.precision}>{precision}</Text>
          <Pressable onPress={() => setPrecision(precision + 1)} style={styles.stepButton}>
            <Text style={styles.stepText}>+</Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.note}>
        Tokens e credenciais nunca são armazenados aqui; dados sensíveis usam armazenamento
        criptografado do sistema.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: palette.white,
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    color: palette.slate400,
    fontSize: 15,
    marginTop: spacing.xs,
  },
  group: {
    backgroundColor: palette.navy800,
    borderRadius: radius.md,
    gap: spacing.md,
    padding: spacing.md,
  },
  label: {
    color: palette.slate100,
    fontSize: 15,
    fontWeight: '700',
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  option: {
    borderColor: '#34516B',
    borderRadius: radius.sm,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  optionSelected: {
    backgroundColor: palette.cyan500,
    borderColor: palette.cyan500,
  },
  optionText: {
    color: palette.slate100,
    textTransform: 'capitalize',
  },
  optionTextSelected: {
    color: palette.navy950,
    fontWeight: '800',
  },
  stepper: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
  },
  stepButton: {
    alignItems: 'center',
    backgroundColor: palette.navy900,
    borderRadius: radius.sm,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  stepText: {
    color: palette.cyan300,
    fontSize: 24,
  },
  precision: {
    color: palette.white,
    fontSize: 20,
    fontWeight: '800',
    minWidth: 30,
    textAlign: 'center',
  },
  note: {
    color: palette.slate400,
    fontSize: 13,
    lineHeight: 20,
  },
});
