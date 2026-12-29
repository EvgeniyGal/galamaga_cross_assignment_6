import {DefaultTheme, Theme} from '@react-navigation/native';
import {colors} from '../theme/colors';
import {typography} from '../theme/typography';

/** Тема NavigationContainer у кольорах дизайну СмакAI. */
export const navigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    notification: colors.honey,
  },
};

/** Спільні стилі заголовків Stack / Drawer, щоб навігація збігалася з макетом. */
export const stackScreenOptions = {
  headerStyle: {
    backgroundColor: colors.background,
  },
  headerTintColor: colors.primary,
  headerTitleStyle: {
    ...typography.h2,
    color: colors.text,
  },
  headerShadowVisible: false,
  headerBackTitle: 'Назад',
  cardStyle: {
    backgroundColor: colors.background,
  },
};
