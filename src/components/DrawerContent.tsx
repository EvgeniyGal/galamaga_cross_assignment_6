import React from 'react';
import {Alert, StyleSheet, Text, View} from 'react-native';
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import {colors} from '../theme/colors';
import {spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {PrimaryButton} from './PrimaryButton';

/** Кастомний вміст бокового меню: профіль, пункти навігації та вихід. */
export function DrawerContent(props: DrawerContentComponentProps) {
  const insets = useSafeAreaInsets();

  const onLogout = () => {
    Alert.alert('Вихід', 'Вийти з облікового запису СмакAI?', [
      {text: 'Скасувати', style: 'cancel'},
      {text: 'Вийти', style: 'destructive'},
    ]);
  };

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={[
        styles.content,
        {paddingTop: insets.top + spacing.md, paddingBottom: insets.bottom + spacing.lg},
      ]}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Icon name="person" size={22} color={colors.primary} />
        </View>
        <View>
          <Text style={styles.name}>Євген Галамага</Text>
          <Text style={styles.email}>smakai.user@example.com</Text>
        </View>
      </View>
      <DrawerItemList {...props} />
      <View style={styles.footer}>
        <PrimaryButton title="Вийти" variant="secondary" onPress={onLogout} />
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    marginBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    ...typography.bodyMedium,
    color: colors.text,
  },
  email: {
    ...typography.caption,
    color: colors.textMuted,
  },
  footer: {
    marginTop: 'auto',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
});
