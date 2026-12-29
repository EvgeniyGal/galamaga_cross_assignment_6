import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {DrawerNavigator} from './DrawerNavigator';
import {navigationTheme} from './navigationTheme';

/** Кореневий контейнер навігації застосунку. */
export function RootNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <DrawerNavigator />
    </NavigationContainer>
  );
}
