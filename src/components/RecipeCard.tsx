import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import {Recipe} from '../types/models';
import {colors} from '../theme/colors';
import {radii, sizes, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {MatchBadge} from './MatchBadge';

type Props = {
  recipe: Recipe;
  onPress?: () => void;
  onSavePress?: () => void;
  compact?: boolean;
  showMatch?: boolean;
};

export function RecipeCard({
  recipe,
  onPress,
  onSavePress,
  compact = false,
  showMatch = false,
}: Props) {
  const {width} = useWindowDimensions();
  const thumb = Math.max(sizes.recipeThumb, Math.round(width * 0.22));

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.card, compact && styles.compact]}>
      <Image
        source={recipe.image}
        style={[styles.image, {width: thumb}, compact ? styles.imageCompact : styles.imageRegular]}
      />
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {recipe.title}
        </Text>
        {showMatch ? <MatchBadge label={recipe.matchLabel} /> : null}
        <Text style={styles.meta}>
          {recipe.minutes} хв · {recipe.calories} ккал
        </Text>
      </View>
      <TouchableOpacity
        onPress={onSavePress}
        style={styles.save}
        accessibilityRole="button"
        accessibilityLabel="Зберегти рецепт">
        <Text style={styles.saveIcon}>♡</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  compact: {
    padding: spacing.sm,
  },
  image: {
    borderRadius: radii.md,
  },
  imageRegular: {
    height: 84,
  },
  imageCompact: {
    height: 72,
  },
  body: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    ...typography.bodyMedium,
    color: colors.text,
  },
  meta: {
    ...typography.caption,
    color: colors.textMuted,
  },
  save: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveIcon: {
    fontSize: 20,
    color: colors.primary,
  },
});
