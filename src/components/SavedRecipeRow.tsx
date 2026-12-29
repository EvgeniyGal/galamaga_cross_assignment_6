import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Recipe} from '../types/models';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  recipe: Recipe;
  onPress?: () => void;
  onSharePress?: () => void;
};

export function SavedRecipeRow({recipe, onPress, onSharePress}: Props) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.9}>
      <Image source={recipe.image} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.title}>{recipe.title}</Text>
        <Text style={styles.meta}>
          {recipe.minutes} хв · {recipe.calories} ккал
        </Text>
      </View>
      <TouchableOpacity onPress={onSharePress} style={styles.share}>
        <Text style={styles.shareLabel}>Поділитися</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: radii.md,
  },
  body: {flex: 1, gap: spacing.xs},
  title: {...typography.bodyMedium, color: colors.text},
  meta: {...typography.caption, color: colors.textMuted},
  share: {padding: spacing.sm},
  shareLabel: {...typography.caption, color: colors.primary},
});
