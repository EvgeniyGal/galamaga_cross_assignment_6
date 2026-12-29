import React, {useCallback, useMemo, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {RouteProp, useFocusEffect, useRoute} from '@react-navigation/native';
import {fetchRecipeById} from '../api';
import {DeliveryToggle} from '../components/DeliveryToggle';
import {PriceSummary} from '../components/PriceSummary';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {ShoppingItem} from '../components/ShoppingItem';
import {SCREENS} from '../constants/screens';
import {useTheme} from '../context/ThemeContext';
import {deliveryFee, shoppingItems} from '../data/mock';
import {spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {CartStackParamList} from '../types/navigation';
import {getRecipeById, mapApiRecipe, rememberRecipes} from '../utils/recipes';

type CartRoute = RouteProp<CartStackParamList, typeof SCREENS.CART>;

const DEFAULT_PORTIONS = 2;

export function CartScreen() {
  const route = useRoute<CartRoute>();
  const {colors} = useTheme();
  const [mode, setMode] = useState<'delivery' | 'pickup'>('delivery');
  const [subtitle, setSubtitle] = useState('Для: рецепт з каталогу · 2 порції');
  const recipeId = route.params?.recipeId;
  const portions = route.params?.portions ?? DEFAULT_PORTIONS;
  const itemsTotal = useMemo(
    () => shoppingItems.reduce((sum, item) => sum + item.price, 0),
    [],
  );
  const fee = mode === 'delivery' ? deliveryFee : 0;

  // Підтягуємо назву рецепта з кешу або повторним GET, якщо користувач прийшов з деталей.
  useFocusEffect(
    useCallback(() => {
      const cached = getRecipeById(recipeId);
      if (cached) {
        setSubtitle(`Для: ${cached.title} · ${portions} порції`);
        return;
      }

      if (!recipeId) {
        return;
      }

      fetchRecipeById(recipeId)
        .then(result => {
          const mapped = mapApiRecipe(result);
          rememberRecipes([mapped]);
          setSubtitle(`Для: ${mapped.title} · ${portions} порції`);
        })
        .catch(() => {
          setSubtitle(`Для: рецепт ${recipeId} · ${portions} порції`);
        });
    }, [portions, recipeId]),
  );

  return (
    <Screen>
      <View style={styles.root}>
        <Text style={[styles.subtitle, {color: colors.textMuted}]}>{subtitle}</Text>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={[styles.section, {color: colors.text}]}>
            Відсутні продукти · {shoppingItems.length}
          </Text>
          {shoppingItems.map(item => (
            <ShoppingItem key={item.id} item={item} />
          ))}
          <Text style={[styles.section, {color: colors.text}]}>Спосіб отримання</Text>
          <DeliveryToggle value={mode} onChange={setMode} />
          <PriceSummary
            itemsCount={shoppingItems.length}
            itemsTotal={itemsTotal}
            deliveryFee={fee}
          />
          <PrimaryButton title="Оформити замовлення" />
          <PrimaryButton title="Поділитися списком" variant="secondary" />
        </ScrollView>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1},
  subtitle: {
    ...typography.caption,
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.md,
  },
  content: {
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.xxl,
    paddingTop: spacing.md,
    gap: spacing.md,
  },
  section: {...typography.title},
});
