import { FC } from 'react';
import { Pressable, PressableProps, StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';

type PressableUiProps = PressableProps & {
  isTab?: boolean;
};
export const PressableUi: FC<PressableUiProps> = ({ isTab, ...rest }) => {
  return (
    <Pressable
      {...rest}
      style={({ pressed }) => [
        {
          backgroundColor:
            pressed || isTab ? colors.bgGreenPastel : colors.white,
          ...rest.style,
        },
        styles.wrapperCustom,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  wrapperCustom: {
    borderRadius: 4,
    padding: 6,
  },
});
