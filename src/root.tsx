import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ScreenHome from './screens/home';
import ScreenStudentsCreate from './screens/students/created';
import Layout from './layout';

const RootStack = createNativeStackNavigator({
  screens: {
    Home: {
      screen: ScreenHome,
      options: { title: 'Home' },
    },
    Students: {
      screen: ScreenStudentsCreate,
      options: { title: 'Students' },
    },
  },
  screenLayout: Layout,
});

const Navigation = createStaticNavigation(RootStack);

export default Navigation;
