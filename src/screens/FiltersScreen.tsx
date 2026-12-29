import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {CategoryList} from '../components/CategoryList';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {homeCategories} from '../data/mock';
import {navigateToHomeWithFilters} from '../navigation/navigate';
import {colors} from '../theme/colors';
import {spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

const CALORIE_FILTERS = [
  {id: '0', label: 'Без ліміту'},
  {id: '400', label: 'До 400 ккал'},
  {id: '500', label: 'До 500 ккал'},
] as const;

export function FiltersScreen() {
  const navigation = useNavigation();
  const [category, setCategory] = useState('all');
  const [calories, setCalories] = useState('0');

  return (
    <Screen>
      <View style={styles.wrap}>
        <Text style={styles.lead}>
          Оберіть категорію та ліміт калорій — параметри передадуться на головний екран.
        </Text>
        <Text style={styles.section}>Категорія</Text>
        <CategoryList items={homeCategories} activeId={category} onChange={setCategory} />
        <Text style={styles.section}>Калорійність</Text>
        <CategoryList
          items={CALORIE_FILTERS}
          activeId={calories}
          onChange={setCalories}
        />
        <PrimaryButton
          title="Застосувати фільтри"
          onPress={() =>
            navigateToHomeWithFilters(navigation, {
              category,
              maxCalories: calories === '0' ? undefined : Number(calories),
            })
          }
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: {
    padding: spacing.screen,
    gap: spacing.lg,
  },
  lead: {
    ...typography.body,
    color: colors.textMuted,
  },
  section: {
    ...typography.title,
    color: colors.text,
  },
});
