import React, {ReactNode} from 'react';
import {StyleSheet, View, useWindowDimensions} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {colors} from '../theme/colors';
import {contentMaxWidth} from '../utils/layout';

type Props = {
  children: ReactNode;
  /** Увімкнути, якщо екран без навігаційного заголовка. */
  safeTop?: boolean;
};

export function Screen({children, safeTop = false}: Props) {
  const insets = useSafeAreaInsets();
  const {width} = useWindowDimensions();

  return (
    <View style={[styles.root, safeTop ? {paddingTop: insets.top} : null]}>
      <View style={[styles.inner, {maxWidth: contentMaxWidth(width)}]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
  },
  inner: {
    flex: 1,
    width: '100%',
  },
});
