import { useAuth } from '@/lib/AuthContext';
import { Redirect } from 'expo-router';

export default function IndexRedirect() {
  const { authReady, userType } = useAuth();
  if (!authReady) return null;

  if (userType === 'patient') return <Redirect href="/(app)/(patient)/myTherapy" />;
  if (userType === 'therapist') return <Redirect href="/(app)/(therapist)/TherapistHome" />;
  return <Redirect href="/sign-in" />;
}
