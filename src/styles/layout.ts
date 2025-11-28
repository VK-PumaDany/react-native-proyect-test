import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const stylesLayout = StyleSheet.create({
  content: {
    padding: 10,
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  tab: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tabActive: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    backgroundColor: colors.bgGreenPastel,
  },
});
