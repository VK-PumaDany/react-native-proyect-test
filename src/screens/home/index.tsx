import { View, Text } from 'react-native';
import { stylesTypography } from '../../styles/typography';

function ScreenHome() {
  return (
    <View>
      <Text style={stylesTypography.title}>Bienvenido !!</Text>
      <Text style={stylesTypography.subTitle}>App de registros :D</Text>
    </View>
  );
}

export default ScreenHome;
