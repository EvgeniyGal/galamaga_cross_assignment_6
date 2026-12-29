import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {PrimaryButton} from './PrimaryButton';

type Props = {
  text: string;
  actionLabel?: string;
  onApply?: () => void;
};

export function AiHintCard({text, actionLabel = 'Застосувати', onApply}: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>AI-підказка</Text>
        <PrimaryButton title={actionLabel} variant="honey" onPress={onApply} />
      </View>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.honeySoft,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    ...typography.bodyMedium,
    color: colors.text,
    flex: 1,
  },
  text: {
    ...typography.caption,
    color: colors.text,
  },
});
