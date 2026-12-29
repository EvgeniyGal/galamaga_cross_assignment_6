import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  author?: string;
  text: string;
  mine?: boolean;
};

export function ChatBubble({author, text, mine = false}: Props) {
  return (
    <View style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
      {author ? <Text style={styles.author}>{author}</Text> : null}
      <Text style={[styles.text, mine && styles.mineText]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '86%',
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: spacing.xs,
  },
  mine: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
  },
  theirs: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  author: {
    ...typography.caption,
    color: colors.honey,
  },
  text: {
    ...typography.body,
    color: colors.text,
  },
  mineText: {
    color: colors.white,
  },
});
