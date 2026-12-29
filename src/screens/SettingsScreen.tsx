import React, {useState} from 'react';
import {StyleSheet, Switch, Text, View} from 'react-native';
import {Screen} from '../components/Screen';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

export function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [lowCalorie, setLowCalorie] = useState(false);

  return (
    <Screen>
      <View style={styles.wrap}>
        <View style={styles.row}>
          <View style={styles.copy}>
            <Text style={styles.title}>Сповіщення</Text>
            <Text style={styles.meta}>Нагадування про збережені рецепти</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{true: colors.primarySoft, false: colors.border}}
            thumbColor={notifications ? colors.primary : colors.surface}
          />
        </View>
        <View style={styles.row}>
          <View style={styles.copy}>
            <Text style={styles.title}>Ціль до 400 ккал</Text>
            <Text style={styles.meta}>Показувати легші рецепти першими</Text>
          </View>
          <Switch
            value={lowCalorie}
            onValueChange={setLowCalorie}
            trackColor={{true: colors.primarySoft, false: colors.border}}
            thumbColor={lowCalorie ? colors.primary : colors.surface}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: {
    padding: spacing.screen,
    gap: spacing.md,
  },
  row: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  copy: {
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
});
