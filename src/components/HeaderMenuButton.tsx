import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {DrawerActions, useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import {colors} from '../theme/colors';
import {sizes} from '../theme/spacing';

/** Кнопка «бургер», що відкриває Drawer з вкладених Stack / Tab екранів. */
export function HeaderMenuButton() {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel="Відкрити меню"
      onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      style={styles.button}>
      <Icon name="menu" size={24} color={colors.text} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: sizes.minTap,
    height: sizes.minTap,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
