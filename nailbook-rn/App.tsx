import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Image, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList } from './src/navigation';
import { AppointmentCreateScreen } from './src/screens/AppointmentCreateScreen';
import { AppointmentDetailScreen } from './src/screens/AppointmentDetailScreen';
import { AppointmentEditScreen } from './src/screens/AppointmentEditScreen';
import { AppointmentListScreen } from './src/screens/AppointmentListScreen';
import { colors } from './src/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Transparent screens so the background image shows through
const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: 'transparent' },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <View style={styles.root}>
        {/* Background image, drawn first so everything else is on top of it */}
        <Image
          source={require('./assets/background.jpg')}
          resizeMode="cover"
          style={styles.background}
        />
        <SafeAreaView style={styles.flex} edges={['top', 'bottom']}>
          <NavigationContainer theme={navTheme}>
            {/* Each CRUD operation has its own screen */}
            <Stack.Navigator
              initialRouteName="AppointmentList"
              screenOptions={{ headerShown: false, contentStyle: { backgroundColor: 'transparent' } }}
            >
              <Stack.Screen name="AppointmentList" component={AppointmentListScreen} />
              <Stack.Screen name="AppointmentDetail" component={AppointmentDetailScreen} />
              <Stack.Screen name="AppointmentCreate" component={AppointmentCreateScreen} />
              <Stack.Screen name="AppointmentEdit" component={AppointmentEditScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        </SafeAreaView>
        <StatusBar style="dark" />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.pinkPaper },
  flex: { flex: 1 },
  background: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.4 },
});
