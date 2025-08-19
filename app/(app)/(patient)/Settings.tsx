import Menu from '@/components/Menu';
import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabase';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export const unstable_settings = { drawer: null };

export default function SettingsScreen() {
  const [name, setName]       = useState('');
  const [email, setEmail]     = useState('');
  const [authCode, setAuthCode] = useState('');
  const [errors, setErrors]   = useState<{ name?: string; email?: string; general?: string }>({});
  const [loading, setLoading] = useState(true);
  const { signOut }           = useAuth();

  /* ----------------- fetch profile on mount ----------------- */
  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
          .from('profiles')
          .select('name, email, auth_code')
          .eq('id', user.id)
          .single();

      if (!error && data) {
        setName(data.name || '');
        setEmail(data.email || '');
        setAuthCode(data.auth_code || '');
      } else {
        setErrors({ general: 'Failed to load profile. Please try again.' });
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);

  /* ----------------- save profile ----------------- */
  const saveProfile = async () => {
    const newErrors: typeof errors = {};
    if (!name.trim()) newErrors.name   = 'Name is required.';
    if (!email.trim()) newErrors.email = 'Email is required.';

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
        .from('profiles')
        .update({ name, email })
        .eq('id', user.id);

    error
        ? setErrors({ general: 'Failed to save profile. Please try again.' })
        : setErrors({});
  };

  /* ----------------- auth helpers ----------------- */
  const handleLogout = async () => {
    await signOut();
    router.replace('/sign-in');
  };

  const handleDelete = async () => {
    Alert.alert(
        'Delete Account',
        'Are you sure you want to delete your account? This cannot be undone.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: async () => {
              const { data: { user } } = await supabase.auth.getUser();
              if (!user) return;

              await supabase.from('profiles').delete().eq('id', user.id);
              await signOut();
              router.replace('/sign-in');
            },
          },
        ],
    );
  };

  /* ----------------- render ----------------- */
  return (
      <View style={{ flex: 1 }}>
        {/* Top-left header + menu */}
        <View style={styles.row}>
          <Text style={styles.screenTitle}>Settings</Text>
          <Menu />
        </View>

        <SafeAreaView style={styles.container}>
          {/* -------- Profile section -------- */}
          <View style={styles.section}>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Full name"
            />
            {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

            <TextInput
                style={styles.input}
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="Email"
                keyboardType="email-address"
                autoCapitalize="none"
            />
            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

            <TextInput
                style={[styles.input, { backgroundColor: '#f0f0f0', color: '#333' }]}
                value={authCode}
                editable={false}
                placeholder="Auth Code"
            />

            {errors.general && <Text style={styles.errorText}>{errors.general}</Text>}

            <Pressable style={styles.saveButton} onPress={saveProfile}>
              <Text style={styles.saveText}>Save Changes</Text>
            </Pressable>
          </View>

          {/* -------- Auth buttons -------- */}
          <View style={styles.section}>
            <Pressable style={styles.logoutButton} onPress={handleLogout}>
              <Text style={styles.logoutText}>Logout</Text>
            </Pressable>
            <Pressable style={styles.deleteButton} onPress={handleDelete}>
              <Text style={styles.deleteText}>Delete Account</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </View>
  );
}

/* ==================== styles ==================== */
const styles = StyleSheet.create({
  /* layout */
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f9f9f9',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 30,
  },

  /* top-left title (matches Mood Tracking & Exercises) */
  screenTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#0f766e',
    fontFamily: 'Jaldi-Regular',
  },

  /* cards / sections */
  section: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },

  /* form elements */
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderColor: '#ccc',
    borderWidth: 1,
    color: '#222',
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

  /* buttons */
  saveButton: {
    backgroundColor: '#7cafb1',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  saveText: { color: 'white', fontWeight: '600' },

  logoutButton: {
    backgroundColor: '#EDE6DB',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  logoutText: { color: '#7cafb1', fontWeight: '600' },

  deleteButton: {
    backgroundColor: '#F9D6D6',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteText: { color: '#C0392B', fontWeight: 'bold' },
});
