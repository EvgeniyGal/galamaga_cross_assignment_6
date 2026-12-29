import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/Ionicons';
import {DrawerContent} from '../components/DrawerContent';
import {SCREENS} from '../constants/screens';
import {ContactsScreen} from '../screens/ContactsScreen';
import {FiltersScreen} from '../screens/FiltersScreen';
import {HelpScreen} from '../screens/HelpScreen';
import {colors} from '../theme/colors';
import {DrawerParamList} from '../types/navigation';
import {
  ContactsHeaderTitle,
  FiltersHeaderTitle,
  HeaderLeftMenu,
  HelpHeaderTitle,
} from './headers';
import {stackScreenOptions} from './navigationTheme';
import {ProfileStackNavigator} from './StackNavigator';
import {TabNavigator} from './TabNavigator';

const Drawer = createDrawerNavigator<DrawerParamList>();

function renderDrawerContent(props: React.ComponentProps<typeof DrawerContent>) {
  return <DrawerContent {...props} />;
}

function HomeDrawerIcon({color, size}: {color: string; size: number}) {
  return <Icon name="home-outline" size={size} color={color} />;
}

function ProfileDrawerIcon({color, size}: {color: string; size: number}) {
  return <Icon name="person-outline" size={size} color={color} />;
}

function FiltersDrawerIcon({color, size}: {color: string; size: number}) {
  return <Icon name="options-outline" size={size} color={color} />;
}

function HelpDrawerIcon({color, size}: {color: string; size: number}) {
  return <Icon name="help-circle-outline" size={size} color={color} />;
}

function ContactsDrawerIcon({color, size}: {color: string; size: number}) {
  return <Icon name="mail-outline" size={size} color={color} />;
}

/**
 * Кореневе меню застосунку.
 * Свайп з лівого краю відкриває Drawer; додаткові екрани не дублюють вкладки.
 */
export function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={renderDrawerContent}
      screenOptions={{
        ...stackScreenOptions,
        headerTintColor: colors.text,
        drawerActiveTintColor: colors.primary,
        drawerInactiveTintColor: colors.textMuted,
        drawerActiveBackgroundColor: colors.primarySoft,
        drawerStyle: {
          backgroundColor: colors.background,
          width: 300,
        },
        overlayColor: colors.overlay,
        swipeEnabled: true,
        swipeEdgeWidth: 64,
        drawerType: 'front',
      }}>
      <Drawer.Screen
        name={SCREENS.MAIN}
        component={TabNavigator}
        options={{
          headerShown: false,
          title: 'Головна',
          drawerIcon: HomeDrawerIcon,
        }}
      />
      <Drawer.Screen
        name={SCREENS.PROFILE}
        component={ProfileStackNavigator}
        options={{
          headerShown: false,
          title: 'Профіль',
          drawerIcon: ProfileDrawerIcon,
        }}
      />
      <Drawer.Screen
        name={SCREENS.FILTERS}
        component={FiltersScreen}
        options={{
          headerTitle: FiltersHeaderTitle,
          headerLeft: HeaderLeftMenu,
          title: 'Фільтри',
          drawerIcon: FiltersDrawerIcon,
        }}
      />
      <Drawer.Screen
        name={SCREENS.HELP}
        component={HelpScreen}
        options={{
          headerTitle: HelpHeaderTitle,
          headerLeft: HeaderLeftMenu,
          title: 'Допомога',
          drawerIcon: HelpDrawerIcon,
        }}
      />
      <Drawer.Screen
        name={SCREENS.CONTACTS}
        component={ContactsScreen}
        options={{
          headerTitle: ContactsHeaderTitle,
          headerLeft: HeaderLeftMenu,
          title: 'Контакти',
          drawerIcon: ContactsDrawerIcon,
        }}
      />
    </Drawer.Navigator>
  );
}
