import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabase';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function SignInScreen() {
  const { user, userType, authReady } = useAuth();

  const [currentType, setCurrentType] = useState<'patient' | 'therapist'>('patient');
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [authCode, setAuthCode] = useState('');
  const [therapistName, setTherapistName] = useState('');
  const [therapistCode, setTherapistCode] = useState('');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [loadedAuthCode, setLoadedAuthCode] = useState('');
  const [showWelcome, setShowWelcome] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    name?: string;
    general?: string;
  }>({});

  useEffect(() => {
    if (authReady && user) {
      if (userType === 'therapist') {
        router.replace('/(app)/(therapist)/TherapistHome');
      } else if (userType === 'patient') {
        router.replace('/(app)/(patient)/myTherapy');
      }
    }
  }, [authReady, user]);

  const generateAuthCode = (type: 'patient' | 'therapist') => {
    const random = () => Math.random().toString(36).substring(2, 6).toUpperCase();
    return type === 'therapist'
      ? `HBA-${random()}-${random()}`
      : `EGK-${random()}-${random()}`;
  };

  const handleAuth = async () => {
    const newErrors: typeof errors = {};
    if (!email.trim()) newErrors.email = 'Email is required.';
    if (!password.trim()) newErrors.password = 'Password is required.';
    if (!name.trim()) newErrors.name = 'Full name is required.';
    else if (name.trim().split(/\s+/).length < 2) newErrors.name = 'Please enter first and last name.';

    if (currentType === 'patient') {
      if (!therapistName.trim() || !therapistCode.trim()) {
        newErrors.general = 'Please provide therapist name and eHBA code.';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    let linkedTherapistId: string | null = null;

    try {
      if (currentType === 'patient') {
        const { data: therapist, error: therapistError } = await supabase
          .from('profiles')
          .select('id')
          .eq('name', therapistName.trim())
          .eq('auth_code', therapistCode.trim())
          .eq('user_type', 'therapist')
          .single();

        if (therapistError || !therapist) {
          setErrors({ general: 'Therapist not found. Please check name and eHBA code.' });
          return;
        }

        linkedTherapistId = therapist.id;
      }

      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
            user_type: currentType,
            auth_code: authCode,
            therapist_id: currentType === 'patient' ? linkedTherapistId : null,
          },
        },
      });

      if (signUpError) {
        setErrors({
          email: signUpError.message.toLowerCase().includes('user already registered')
            ? 'This email is already registered.'
            : 'Sign-up failed. Please try again.',
        });
        return;
      }

      const {
        data: { user },
        error: getUserError,
      } = await supabase.auth.getUser();
      if (getUserError || !user) {
        setErrors({ general: 'Could not retrieve user information after sign-up.' });
        return;
      }

      setShowWelcome(true);
      setTimeout(() => {
        setShowWelcome(false);
        router.replace('/(app)/(patient)/myTherapy');
      }, 2000);
    } catch (err) {
      await supabase.auth.signOut();
      setErrors({ general: 'Unexpected error. Please try again later.' });
    }
  };

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setErrors({
        email: !email.trim() ? 'Email is required.' : undefined,
        password: !password.trim() ? 'Password is required.' : undefined,
      });
      return;
    }

    const { data: authData, error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (loginError) {
      setErrors({
        general: loginError.message.includes('Invalid login credentials')
          ? 'Login failed. Please check your email and password.'
          : 'Login failed. Please try again later.',
      });
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      await supabase.auth.signOut();
      setErrors({ general: 'No user found after login. Please try again.' });
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('user_type')
      .eq('id', user.id)
      .single();

    if (profileError || !profile) {
      await supabase.auth.signOut();
      setErrors({
        general: 'No profile found for this account. Please contact support.',
      });
      return;
    }

    if (profile.user_type !== currentType) {
      await supabase.auth.signOut();
      setErrors({
        general: `This account is registered as a ${profile.user_type}, not as a ${currentType}.`,
      });
      return;
    }

    if (profile.user_type === 'therapist') {
      router.replace('/(app)/(therapist)/TherapistHome');
    } else {
      router.replace('/(app)/(patient)/myTherapy');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Modal transparent visible={showAuthModal} animationType="fade">
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {currentType === 'therapist' ? 'Reading eHBA…' : 'Reading eGK…'}
            </Text>
            {loadedAuthCode ? (
              <Text style={styles.modalCode}>{loadedAuthCode}</Text>
            ) : (
              <ActivityIndicator size="large" color="#0f766e" />
            )}
          </View>
        </View>
      </Modal>

      {showWelcome && (
        <View style={styles.welcomeOverlay}>
          <Text style={styles.welcomeText}>Welcome to Serena – your therapy helping app!</Text>
        </View>
      )}


      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>SERENA</Text>
      </View>

      <View style={styles.authBox}>
        <View style={styles.toggleGroup}>
          <Pressable
            style={[styles.toggleButton, currentType === 'patient' && styles.activeButton]}
            onPress={() => setCurrentType('patient')}
          >
            <Text style={styles.toggleText}>Patient</Text>
          </Pressable>
          <Pressable
            style={[styles.toggleButton, currentType === 'therapist' && styles.activeButton]}
            onPress={() => setCurrentType('therapist')}
          >
            <Text style={styles.toggleText}>Therapist</Text>
          </Pressable>
        </View>

        <Text style={styles.header}>
          {mode === 'login' ? 'Log In' : 'Sign Up'} as {currentType}
        </Text>

        {mode === 'signup' && (
          <>
            <TextInput
              placeholder="Full name (first and last name)"
              style={styles.input}
              value={name}
              onChangeText={setName}
              onBlur={() => {
                const parts = name.trim().split(/\s+/);
                const valid = parts.length >= 2;
                setAuthCode(valid ? generateAuthCode(currentType) : '');
              }}
            />
            {currentType === 'patient' && (
              <>
                <TextInput
                  placeholder="Therapist full name"
                  style={styles.input}
                  value={therapistName}
                  onChangeText={setTherapistName}
                />
                <TextInput
                  placeholder="Therapist eHBA code"
                  style={styles.input}
                  value={therapistCode}
                  onChangeText={setTherapistCode}
                />
              </>
            )}
          </>
        )}

        <TextInput
          placeholder="Email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          placeholder="Password"
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {mode === 'signup' && (
          <TextInput
            placeholder={currentType === 'therapist' ? 'eHBA is being verified…' : 'eGK is being verified…'}
            style={[styles.input, { backgroundColor: '#f0f0f0', color: '#333' }]}
            value={authCode}
            editable={false}
          />
        )}

        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
        {errors.general && <Text style={styles.errorText}>{errors.general}</Text>}

        <Pressable
          style={styles.submitButton}
          onPress={mode === 'login' ? handleLogin : handleAuth}
        >
          <Text style={styles.submitText}>
            {mode === 'login' ? 'Log In' : 'Sign Up'}
          </Text>
        </Pressable>

        <Pressable onPress={() => setMode(mode === 'login' ? 'signup' : 'login')}>
          <Text style={styles.switchMode}>
            {mode === 'login' ? "Don't have an account? Register" : 'Already registered? Log in'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerContainer: { paddingTop: 30, alignItems: 'center' },
  headerTitle: {
    color: 'black',
    fontSize: 40,
    fontFamily: 'Merriweather-Italic',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f9f9f9',
    justifyContent: 'center',
  },
  authBox: {
    width: '85%',
    maxWidth: 420,
    alignSelf: 'center',
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
    marginBottom: 40,
  },
  toggleGroup: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
  },
  toggleButton: {
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 10,
    backgroundColor: '#EDE6DB',
    marginHorizontal: 8,
  },
  activeButton: {
    backgroundColor: '#7BAEB1',
  },
  toggleText: {
    color: '#374151',
    fontWeight: '600',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0f766e',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderColor: '#ccc',
    borderWidth: 1,
  },
  errorText: {
    color: '#b91c1c',
    backgroundColor: '#fddede',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    marginBottom: 8,
    fontSize: 13,
  },
  submitButton: {
    backgroundColor: '#0f766e',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  submitText: {
    color: 'white',
    fontWeight: '600',
  },
  switchMode: {
    color: '#0f766e',
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: '#00000099',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 12,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#0f766e',
  },
  modalCode: {
    fontSize: 16,
    fontFamily: 'monospace',
    color: '#333',
  },
  welcomeOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  welcomeText: {
    fontSize: 20,
    textAlign: 'center',
    color: '#0f766e',
    fontWeight: '600',
    paddingHorizontal: 20,
  },
});
