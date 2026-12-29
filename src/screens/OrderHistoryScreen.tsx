import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {fetchRecipes} from '../api';
import {Screen} from '../components/Screen';
import {SCREENS} from '../constants/screens';
import {orderHistory} from '../data/mock';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {ProfileStackParamList} from '../types/navigation';
import {getRecipeById, mapApiRecipe, rememberRecipes} from '../utils/recipes';

type ProfileNav = StackNavigationProp<ProfileStackParamList>;

export function OrderHistoryScreen() {
  const navigation = useNavigation<ProfileNav>();
  const [titlesReady, setTitlesReady] = useState(false);

  // Підвантажуємо каталог, щоб в історії показати актуальні назви з API.
  useEffect(() => {
    fetchRecipes()
      .then(result => {
        rememberRecipes(result.map(mapApiRecipe));
        setTitlesReady(true);
      })
      .catch(() => {
        setTitlesReady(true);
      });
  }, []);

  return (
    <Screen>
      <FlatList
        data={orderHistory}
        extraData={titlesReady}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({item}) => {
          const recipe = getRecipeById(item.recipeId);
          return (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation
                  .getParent()
                  ?.navigate(SCREENS.RECIPE_DETAILS, {recipeId: item.recipeId})
              }>
              <View style={styles.row}>
                <Text style={styles.title}>{recipe?.title ?? 'Рецепт'}</Text>
                <Text style={styles.total}>{item.total} ₴</Text>
              </View>
              <Text style={styles.meta}>
                {item.date} · {item.status}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    padding: spacing.screen,
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  title: {
    ...typography.bodyMedium,
    color: colors.text,
    flex: 1,
  },
  total: {
    ...typography.bodyMedium,
    color: colors.primary,
  },
  meta: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
