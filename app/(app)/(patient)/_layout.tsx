
import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function PatientLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Drawer
                screenOptions={{
                    headerShown: false,
                    drawerPosition: 'right',
                    swipeEdgeWidth: 0,
                    drawerType: 'front',
                }}
            >
                <Drawer.Screen name="myTherapy" options={{ title: 'Home' }} />
                <Drawer.Screen name="Diary" options={{ title: 'Diary' }} />
                <Drawer.Screen name="Notizen" options={{ title: 'Notes' }} />
                <Drawer.Screen name="Sessions" options={{ title: 'Sessions' }} />
                <Drawer.Screen name="Exercises" options={{ title: 'Exercises' }} />
                <Drawer.Screen name="MoodTracking" options={{ title: 'Moodtracking' }} />
                <Drawer.Screen name="Appointsments" options={{ title: 'Appointments' }} />
                <Drawer.Screen name="Settings" options={{ title: 'Settings' }} />
                <Drawer.Screen
                    name="myPersonal"
                    options={{
                        drawerItemStyle: { display: 'none' },
                    }}
                />
                <Drawer.Screen
                    name="sessions/1"
                    options={{
                        drawerItemStyle: { display: 'none' },
                    }}
                />
                <Drawer.Screen
                    name="sessions/2"
                    options={{
                        drawerItemStyle: { display: 'none' },
                    }}
                />
                <Drawer.Screen
                    name="sessions/3"
                    options={{
                        drawerItemStyle: { display: 'none' },
                    }}
                />

            </Drawer>

        </GestureHandlerRootView>
    );
}
