import React, {useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {fetchRecipes} from '../api';
import {CategoryList} from '../components/CategoryList';
import {IngredientChip} from '../components/IngredientChip';
import {RecipeCard} from '../components/RecipeCard';
import {Screen} from '../components/Screen';
import {SearchField} from '../components/SearchField';
import {SCREENS} from '../constants/screens';
import {fridgeIngredients, searchFilters} from '../data/mock';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {Recipe} from '../types/models';
import {SearchStackParamList} from '../types/navigation';
import {mapApiRecipe, rememberRecipes} from '../utils/recipes';

type SearchNav = StackNavigationProp<SearchStackParamList, typeof SCREENS.SEARCH>;

export function SearchScreen() {
  const navigation = useNavigation<SearchNav>();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('kcal');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Той самий список рецептів з API, далі фільтруємо вже на клієнті.
  useEffect(() => {
    let isMounted = true;

    fetchRecipes()
      .then(result => {
        if (!isMounted) {
          return;
        }
        const mapped = result.map(mapApiRecipe);
        rememberRecipes(mapped);
        setRecipes(mapped);
      })
      .catch(err => {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Не вдалося завантажити рецепти. Перевірте мережу.',
          );
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const results = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(query.toLowerCase()),
  );

  if (loading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.statusText}>Завантаження рецептів...</Text>
        </View>
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen>
        <View style={styles.center}>
          <Text style={styles.errorTitle}>Немає з'єднання</Text>
          <Text style={styles.statusText}>{error}</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        data={results}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.padded}>
              <SearchField
                value={query}
                onChangeText={setQuery}
                placeholder="Додати інгредієнт..."
                hint="Наприклад: яйця, авокадо, курка"
              />
              <View style={styles.sectionHead}>
                <Text style={styles.sectionTitle}>Мої інгредієнти</Text>
                <Text style={styles.link}>Очистити</Text>
              </View>
              <View style={styles.chips}>
                {fridgeIngredients.map(item => (
                  <IngredientChip key={item.id} label={item.label} onRemove={() => undefined} />
                ))}
                <IngredientChip label="+ Додати" add />
              </View>
              <CategoryList items={searchFilters} activeId={filter} onChange={setFilter} />
              <View style={styles.aiBox}>
                <Text style={styles.aiTitle}>
                  Знайдено {results.length} рецептів з API
                </Text>
                <Text style={styles.aiText}>
                  Пошук працює за назвою страви з DummyJSON.
                </Text>
              </View>
              <Text style={styles.sectionTitle}>Результати</Text>
            </View>
          </View>
        }
        renderItem={({item}) => (
          <View style={styles.cardWrap}>
            <RecipeCard
              recipe={item}
              showMatch
              onPress={() =>
                navigation.navigate(SCREENS.RECIPE_DETAILS, {recipeId: item.id})
              }
            />
          </View>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {paddingBottom: spacing.xxl},
  header: {gap: spacing.md, paddingTop: spacing.md},
  padded: {paddingHorizontal: spacing.screen, gap: spacing.md},
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {...typography.title, color: colors.text},
  link: {...typography.caption, color: colors.primary},
  chips: {flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm},
  aiBox: {
    backgroundColor: colors.honeySoft,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.xs,
  },
  aiTitle: {...typography.bodyMedium, color: colors.text},
  aiText: {...typography.caption, color: colors.textMuted},
  cardWrap: {paddingHorizontal: spacing.screen, marginTop: spacing.md},
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.screen,
    gap: spacing.md,
  },
  errorTitle: {
    ...typography.title,
    color: colors.text,
  },
  statusText: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
