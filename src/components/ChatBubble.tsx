import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  author?: string;
  text: string;
  mine?: boolean;
};

export function ChatBubble({author, text, mine = false}: Props) {
  const {colors} = useTheme();

  return (
    <View
      style={[
        styles.bubble,
        mine
          ? {alignSelf: 'flex-end', backgroundColor: colors.primary}
          : {
              alignSelf: 'flex-start',
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.border,
            },
      ]}>
      {author ? (
        <Text style={[styles.author, {color: colors.honey}]}>{author}</Text>
      ) : null}
      <Text style={[styles.text, {color: mine ? colors.white : colors.text}]}>
        {text}
      </Text>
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
  author: {
    ...typography.caption,
  },
  text: {
    ...typography.body,
  },
});
