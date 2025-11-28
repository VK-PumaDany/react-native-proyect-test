import { View, Text } from 'react-native';
import { stylesLayout } from './styles/layout';
import { PressableUi } from './components/ui/PressableUi';
import { stylesTypography } from './styles/typography';
import { ParamListBase, ScreenLayoutArgs } from '@react-navigation/native';
import {
  NativeStackNavigationOptions,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

type Props = ScreenLayoutArgs<
  ParamListBase,
  string,
  NativeStackNavigationOptions,
  NativeStackNavigationProp<ParamListBase, string, undefined>
>;

type RoutesScreens = {
  key: string | number;
  name: string;
  label: string;
};

function Layout({ children, ...props }: Props) {
  const screenName = props.route.name;
  const navigate = props.navigation;

  const routes: RoutesScreens[] = [
    { key: 'home-one', name: 'Home', label: 'Home' },
    { key: 'students-one', name: 'Students', label: 'Estudiantes' },
  ];

  return (
    <View style={stylesLayout.content}>
      <View style={stylesLayout.tab}>
        {routes.map(route => {
          const isTab = route.name === screenName;
          const handleChangeTab = (screen: string) => {
            navigate.replace(screen);
          };

          return (
            <PressableUi
              key={route.key}
              isTab={isTab}
              onPress={() => handleChangeTab(route.name)}
            >
              <Text style={stylesTypography.text}>{route.label}</Text>
            </PressableUi>
          );
        })}
      </View>
      {children}
    </View>
  );
}

export default Layout;
