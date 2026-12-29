import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {SCREENS} from '../constants/screens';
import {AiChefScreen} from '../screens/AiChefScreen';
import {CartScreen} from '../screens/CartScreen';
import {HomeScreen} from '../screens/HomeScreen';
import {RecipeDetailsScreen} from '../screens/RecipeDetailsScreen';
import {SavedScreen} from '../screens/SavedScreen';
import {SearchScreen} from '../screens/SearchScreen';
import {
  AiStackParamList,
  CartStackParamList,
  HomeStackParamList,
  ProfileStackParamList,
  SavedStackParamList,
  SearchStackParamList,
} from '../types/navigation';
import {
  AiHeaderTitle,
  CartHeaderTitle,
  HeaderLeftMenu,
  HomeHeaderTitle,
  ProfileHeaderTitle,
  recipeDetailsOptions,
  SavedHeaderTitle,
  SearchHeaderTitle,
} from './headers';
import {stackScreenOptions} from './navigationTheme';
import {ProfileTabNavigator} from './ProfileTabNavigator';

const HomeStack = createStackNavigator<HomeStackParamList>();
const SearchStack = createStackNavigator<SearchStackParamList>();
const AiStack = createStackNavigator<AiStackParamList>();
const SavedStack = createStackNavigator<SavedStackParamList>();
const CartStack = createStackNavigator<CartStackParamList>();
const ProfileStack = createStackNavigator<ProfileStackParamList>();

/** Лінійний стек головної: список рецептів → деталі з recipeId. */
export function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={stackScreenOptions}>
      <HomeStack.Screen
        name={SCREENS.HOME}
        component={HomeScreen}
        options={{
          headerTitle: HomeHeaderTitle,
          headerLeft: HeaderLeftMenu,
        }}
      />
      <HomeStack.Screen
        name={SCREENS.RECIPE_DETAILS}
        component={RecipeDetailsScreen}
        options={recipeDetailsOptions}
      />
    </HomeStack.Navigator>
  );
}

export function SearchStackNavigator() {
  return (
    <SearchStack.Navigator screenOptions={stackScreenOptions}>
      <SearchStack.Screen
        name={SCREENS.SEARCH}
        component={SearchScreen}
        options={{
          headerTitle: SearchHeaderTitle,
          headerLeft: HeaderLeftMenu,
        }}
      />
      <SearchStack.Screen
        name={SCREENS.RECIPE_DETAILS}
        component={RecipeDetailsScreen}
        options={recipeDetailsOptions}
      />
    </SearchStack.Navigator>
  );
}

export function AiStackNavigator() {
  return (
    <AiStack.Navigator screenOptions={stackScreenOptions}>
      <AiStack.Screen
        name={SCREENS.AI}
        component={AiChefScreen}
        options={{
          headerTitle: AiHeaderTitle,
          headerLeft: HeaderLeftMenu,
        }}
      />
      <AiStack.Screen
        name={SCREENS.RECIPE_DETAILS}
        component={RecipeDetailsScreen}
        options={recipeDetailsOptions}
      />
    </AiStack.Navigator>
  );
}

export function SavedStackNavigator() {
  return (
    <SavedStack.Navigator screenOptions={stackScreenOptions}>
      <SavedStack.Screen
        name={SCREENS.SAVED}
        component={SavedScreen}
        options={{
          headerTitle: SavedHeaderTitle,
          headerLeft: HeaderLeftMenu,
        }}
      />
      <SavedStack.Screen
        name={SCREENS.RECIPE_DETAILS}
        component={RecipeDetailsScreen}
        options={recipeDetailsOptions}
      />
    </SavedStack.Navigator>
  );
}

export function CartStackNavigator() {
  return (
    <CartStack.Navigator screenOptions={stackScreenOptions}>
      <CartStack.Screen
        name={SCREENS.CART}
        component={CartScreen}
        options={{
          headerTitle: CartHeaderTitle,
          headerLeft: HeaderLeftMenu,
        }}
      />
    </CartStack.Navigator>
  );
}

/** Стек профілю: вкладки історії/налаштувань і перехід до деталей замовлення. */
export function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator screenOptions={stackScreenOptions}>
      <ProfileStack.Screen
        name={SCREENS.PROFILE_TABS}
        component={ProfileTabNavigator}
        options={{
          headerTitle: ProfileHeaderTitle,
          headerLeft: HeaderLeftMenu,
        }}
      />
      <ProfileStack.Screen
        name={SCREENS.RECIPE_DETAILS}
        component={RecipeDetailsScreen}
        options={recipeDetailsOptions}
      />
    </ProfileStack.Navigator>
  );
}
