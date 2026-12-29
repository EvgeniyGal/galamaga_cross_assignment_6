import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {colors} from '../theme/colors';
import {typography} from '../theme/typography';

type Props = {
  title: string;
};

/** Кастомний заголовок для headerTitle у Stack / Drawer. */
export function CustomHeader({title}: Props) {
  return <Text style={styles.title}>{title}</Text>;
}

const styles = StyleSheet.create({
  title: {
    ...typography.h2,
    color: colors.text,
  },
});
