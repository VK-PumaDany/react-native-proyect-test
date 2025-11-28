import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const stylesTypography = StyleSheet.create({
  title: {
    fontSize: 28,
    color: colors.titleGreenDark,
    fontWeight: 700,
  },
  subTitle: {
    fontSize: 20,
    color: colors.sutibleGreen,
    fontWeight: 600,
  },
  text: {
    color: colors.textCoal,
    fontSize: 14,
  },
});
