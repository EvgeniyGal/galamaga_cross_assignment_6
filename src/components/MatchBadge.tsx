import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  label: string;
  tone?: 'success' | 'warning';
};

export function MatchBadge({label, tone = 'success'}: Props) {
  const success = tone === 'success';
  return (
    <View style={[styles.badge, success ? styles.success : styles.warning]}>
      <Text style={[styles.label, success ? styles.successText : styles.warningText]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  success: {backgroundColor: colors.successSoft},
  warning: {backgroundColor: colors.honeySoft},
  label: {...typography.caption},
  successText: {color: colors.success},
  warningText: {color: colors.honey},
});
