import React from 'react';
import {Modal, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Option = {id: string; title: string; subtitle: string};

type Props = {
  visible: boolean;
  recipeTitle: string;
  onClose: () => void;
};

const OPTIONS: Option[] = [
  {
    id: 'link',
    title: 'Копіювати посилання',
    subtitle: 'Надіслати будь-яким способом',
  },
  {
    id: 'telegram',
    title: 'Telegram',
    subtitle: 'Надіслати друзям у месенджер',
  },
  {
    id: 'pdf',
    title: 'Картка з калоріями PDF',
    subtitle: 'Зберегти або надіслати файл',
  },
];

export function ShareSheet({visible, recipeTitle, onClose}: Props) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <View style={styles.sheet}>
          <Text style={styles.title}>Поділитися рецептом</Text>
          <Text style={styles.subtitle}>{recipeTitle}</Text>
          {OPTIONS.map(option => (
            <TouchableOpacity key={option.id} style={styles.option} onPress={onClose}>
              <View style={styles.optionText}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    padding: spacing.xl,
    gap: spacing.md,
  },
  title: {...typography.h2, color: colors.text},
  subtitle: {...typography.caption, color: colors.textMuted},
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.md,
  },
  optionText: {flex: 1, gap: spacing.xs},
  optionTitle: {...typography.bodyMedium, color: colors.text},
  optionSubtitle: {...typography.caption, color: colors.textMuted},
  chevron: {fontSize: 22, color: colors.textMuted},
});
