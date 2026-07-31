import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing } from '@/theme';

interface FoundationCardProps {
  readonly title: string;
  readonly description: string;
  readonly status?: 'ready' | 'planned';
}

export function FoundationCard({ title, description, status = 'ready' }: FoundationCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <Text style={styles.title}>{title}</Text>
        <View style={[styles.badge, status === 'planned' && styles.badgePlanned]}>
          <Text style={styles.badgeText}>{status === 'ready' ? 'PRONTO' : 'M02+'}</Text>
        </View>
      </View>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.navy800,
    borderColor: '#213B54',
    borderRadius: radius.md,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.md,
  },
  heading: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    color: palette.white,
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
  },
  description: {
    color: palette.slate400,
    fontSize: 14,
    lineHeight: 20,
  },
  badge: {
    backgroundColor: '#125542',
    borderRadius: radius.sm,
    marginLeft: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  badgePlanned: {
    backgroundColor: '#5A4216',
  },
  badgeText: {
    color: palette.white,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
});
