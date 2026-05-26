import { StatusBar } from 'react-native';
import Veiculos from './src/Telas/Veiculos';
import Revisao from './src/Telas/Revisao';
import Perfil from './src/Telas/Perfil';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

function App() {
  const Tab = createBottomTabNavigator();
  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: { backgroundColor: '#16213e' },
          tabBarActiveBackgroundColor: '#0f3460',
          tabBarActiveTintColor: '#e94560',
          tabBarInactiveTintColor: '#aaa',
          tabBarLabelPosition: 'below-icon',
          tabBarLabelStyle: { fontSize: 12 },
        }}>
        <Tab.Screen name='Veículos' component={Veiculos}
          options={{
            headerShown: false,
            tabBarIcon: ({ color }) => (
              <MaterialIcons name='directions-car' size={24} color={color} />
            ),
          }} />
        <Tab.Screen name='Revisão' component={Revisao}
          options={{
            headerShown: false,
            tabBarIcon: ({ color }) => (
              <MaterialIcons name='build' size={24} color={color} />
            ),
          }} />
        <Tab.Screen name='Perfil' component={Perfil}
          options={{
            headerShown: false,
            tabBarIcon: ({ color }) => (
              <MaterialIcons name='person' size={24} color={color} />
            ),
          }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default App;
