import React, {useEffect, useMemo, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {fetchRecipeById} from '../api';
import {AiHintCard} from '../components/AiHintCard';
import {ErrorState} from '../components/ErrorState';
import {MacroRow} from '../components/MacroRow';
import {PortionStepper} from '../components/PortionStepper';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {navigateToCart} from '../navigation/navigate';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {Recipe} from '../types/models';
import {RecipeDetailsParams} from '../types/navigation';
import {mapApiRecipe, rememberRecipes} from '../utils/recipes';

type DetailsRoute = RouteProp<{RecipeDetails: RecipeDetailsParams | undefined}, 'RecipeDetails'>;

export function RecipeDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute<DetailsRoute>();
  const recipeId = route.params?.recipeId;
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(Boolean(recipeId));
  const [error, setError] = useState<string | null>(null);
  const [portions, setPortions] = useState(route.params?.portions ?? 2);

  // За recipeId з навігації повторно запитуємо деталі рецепта з API.
  useEffect(() => {
    if (!recipeId) {
      return;
    }

    let isMounted = true;

    const loadRecipe = async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchRecipeById(recipeId);
        const mapped = mapApiRecipe(result);

        if (isMounted) {
          rememberRecipes([mapped]);
          setRecipe(mapped);
          setPortions(route.params?.portions ?? mapped.servings ?? 2);
        }
      } catch (err) {
        if (isMounted) {
          const message =
            err instanceof Error
              ? err.message
              : 'Не вдалося завантажити рецепт. Перевірте мережу.';
          setError(message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadRecipe();

    return () => {
      isMounted = false;
    };
  }, [recipeId, route.params?.portions]);

  const calories = useMemo(
    () => (recipe ? recipe.calories * portions : 0),
    [portions, recipe],
  );
  const ingredients = recipe?.ingredients ?? [];
  const instructions = recipe?.instructions ?? [];

  // Валідація: без recipeId показуємо помилку, а не порожній екран.
  if (!recipeId) {
    return (
      <Screen>
        <ErrorState
          title="Рецепт не передано"
          message="Параметр recipeId відсутній. Поверніться до списку й відкрийте картку ще раз."
          onAction={() => navigation.goBack()}
        />
      </Screen>
    );
  }

  if (loading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.statusText}>Завантаження рецепта...</Text>
        </View>
      </Screen>
    );
  }

  if (error || !recipe) {
    return (
      <Screen>
        <View style={styles.center}>
          <Text style={styles.errorTitle}>Рецепт не знайдено</Text>
          <Text style={styles.statusText}>
            {error ?? `Немає рецепта з ідентифікатором «${recipeId}».`}
          </Text>
          <PrimaryButton title="Назад" onPress={() => navigation.goBack()} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.root}>
        <ScrollView contentContainerStyle={styles.content}>
          <Image source={recipe.image} style={styles.hero} />
          <Text style={styles.title}>{recipe.title}</Text>
          <MacroRow
            minutes={recipe.minutes}
            calories={recipe.calories}
            protein={recipe.protein}
            fat={recipe.fat}
            carbs={recipe.carbs}
          />
          <PortionStepper
            portions={portions}
            calories={calories}
            hint={`Рецепт розрахований на ${recipe.servings ?? portions} порції`}
            onChange={setPortions}
          />
          <AiHintCard text="Калорійність узята з API DummyJSON і вказана на одну порцію." />
          <Text style={styles.section}>Інгредієнти</Text>
          {ingredients.map(item => (
            <Text key={item} style={styles.ingredient}>
              • {item}
            </Text>
          ))}
          <Text style={styles.section}>Приготування</Text>
          {instructions.map((step, index) => (
            <View key={`${index}-${step}`} style={styles.step}>
              <View style={styles.stepIndex}>
                <Text style={styles.stepIndexLabel}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </ScrollView>
        <View style={styles.footer}>
          <PrimaryButton
            title="Оформити список покупок"
            onPress={() => navigateToCart(navigation, {recipeId: recipe.id, portions})}
          />
          <PrimaryButton
            title="Назад"
            variant="secondary"
            onPress={() => navigation.goBack()}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: colors.background},
  content: {
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.xxl,
    paddingTop: spacing.md,
    gap: spacing.md,
  },
  hero: {
    width: '100%',
    height: 180,
    borderRadius: radii.xl,
  },
  title: {...typography.h2, color: colors.text},
  section: {...typography.title, color: colors.text, marginTop: spacing.sm},
  ingredient: {...typography.body, color: colors.text},
  step: {flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start'},
  stepIndex: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepIndexLabel: {...typography.caption, color: colors.primary},
  stepText: {...typography.body, color: colors.text, flex: 1},
  footer: {
    padding: spacing.screen,
    gap: spacing.sm,
    backgroundColor: colors.background,
  },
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
