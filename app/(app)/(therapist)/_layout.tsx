import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function TherapistLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerShown: false,
          drawerPosition: 'right',
          drawerType: 'front',
          swipeEdgeWidth: 0,
        }}
      >
        <Drawer.Screen name="TherapistHome" options={{ title: 'Home' }} />
        <Drawer.Screen name="ThAppointments" options={{ title: 'Appointments' }} />
        <Drawer.Screen name="ThPatients" options={{ drawerItemStyle: { display: 'none' } }} />
        <Drawer.Screen name="Sessions" options={{ title: 'Sessions' }} />
        <Drawer.Screen name="Settings" options={{ title: 'Settings' }} />
      </Drawer>
    </GestureHandlerRootView>
  );
}

export const unstable_settings = {
  drawer: {
    initialRouteName: 'TherapistHome',
  },
};
