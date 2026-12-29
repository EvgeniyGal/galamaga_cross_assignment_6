import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {SCREENS} from '../constants/screens';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {DrawerParamList} from '../types/navigation';

const FAQ = [
  {
    id: 'nav',
    title: 'Як відкрити деталі рецепта?',
    text: 'Натисніть картку на головній, у пошуку або в збережених. У стек передається recipeId.',
  },
  {
    id: 'drawer',
    title: 'Як відкрити меню?',
    text: 'Натисніть іконку меню в заголовку або зробіть свайп від лівого краю екрана.',
  },
  {
    id: 'cart',
    title: 'Як оформити список покупок?',
    text: 'На екрані деталей натисніть «Оформити список покупок» — відкриється вкладка кошика з параметрами рецепта.',
  },
];

export function HelpScreen() {
  const navigation = useNavigation<NavigationProp<DrawerParamList>>();

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.lead}>Короткі відповіді щодо навігації в СмакAI.</Text>
        {FAQ.map(item => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        ))}
        <PrimaryButton
          title="Перевірити екран без recipeId"
          variant="secondary"
          onPress={() =>
            navigation.navigate(SCREENS.MAIN, {
              screen: SCREENS.HOME_STACK,
              params: {
                screen: SCREENS.RECIPE_DETAILS,
              },
            })
          }
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.screen,
    gap: spacing.md,
  },
  lead: {
    ...typography.body,
    color: colors.textMuted,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    ...typography.bodyMedium,
    color: colors.text,
  },
  text: {
    ...typography.body,
    color: colors.textMuted,
  },
});
