import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {PrimaryButton} from './PrimaryButton';

type Props = {
  title: string;
  description: string;
  actionLabel: string;
  onPress?: () => void;
};

export function AiBanner({title, description, actionLabel, onPress}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.kicker}>AI</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      <PrimaryButton
        title={actionLabel}
        variant="honey"
        onPress={onPress}
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.honeySoft,
    borderRadius: radii.xl,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  kicker: {
    ...typography.caption,
    color: colors.honey,
  },
  title: {
    ...typography.title,
    color: colors.text,
  },
  description: {
    ...typography.caption,
    color: colors.textMuted,
  },
  button: {
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
});
