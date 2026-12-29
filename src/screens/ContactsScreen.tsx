import React from 'react';
import {Linking, StyleSheet, Text, View} from 'react-native';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

export function ContactsScreen() {
  return (
    <Screen>
      <View style={styles.wrap}>
        <Text style={styles.lead}>Підтримка СмакAI на зв’язку щодня з 9:00 до 21:00.</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>support@smakai.app</Text>
          <Text style={styles.label}>Телефон</Text>
          <Text style={styles.value}>+380 44 123 45 67</Text>
        </View>
        <PrimaryButton
          title="Написати в підтримку"
          onPress={() => Linking.openURL('mailto:support@smakai.app')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    padding: spacing.screen,
    gap: spacing.lg,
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
  label: {
    ...typography.caption,
    color: colors.textMuted,
  },
  value: {
    ...typography.bodyMedium,
    color: colors.text,
    marginBottom: spacing.sm,
  },
});
