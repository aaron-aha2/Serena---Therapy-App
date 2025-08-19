// app/_layout.tsx
import { AuthProvider } from '@/lib/AuthContext';
import { SessionProvider, useSession } from '@/lib/ctx';
import { SplashScreen, Stack } from 'expo-router';

function SplashController() {
  const { isLoading } = useSession();
  if (!isLoading) SplashScreen.hideAsync();
  return null;
}

export default function RootLayout() {
  return (
    <SessionProvider>
      <AuthProvider>
        <SplashController />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="sign-in" />
          <Stack.Screen name="(app)" />
        </Stack>
      </AuthProvider>
    </SessionProvider>
  );
}
