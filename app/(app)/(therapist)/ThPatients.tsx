import Menu from '@/components/Menu';
import TherapistHeaderHome from '@/components/TherapistHeaderHome';
import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabase';
import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export const unstable_settings = {
  drawer: null,
};
export default function ThPatientsScreen() {
  const { user } = useAuth();
  const [patients, setPatients] = useState<any[]>([]);

  useEffect(() => {
    const fetchPatients = async () => {
      if (!user?.id) return;

      const { data, error } = await supabase
        .from('profiles')
        .select('id, name, auth_code, email, created_at')
        .eq('user_type', 'patient')
        .eq('therapist_id', user.id);

      if (!error && data) {
        setPatients(data);
      }
    };

    fetchPatients();
  }, [user]);

  return (
    <ScrollView style={styles.container}>
      <Menu />
      <TherapistHeaderHome />

      <View style={styles.centeredBox}>
        <Text style={styles.title}>Your Patients</Text>
        

        {patients.length === 0 ? (
          <Text style={styles.empty}>No patients assigned yet.</Text>
        ) : (
          <View style={styles.cardWrapper}>
            {patients.map((p) => (
  <View key={p.id} style={styles.card}>
    <Text style={styles.name}>{p.name}</Text>
    <Text style={styles.info}>EGK: {p.auth_code || '–'}</Text>
    <Text style={styles.info}>Email: {p.email || 'N/A'}</Text>
    <Text style={styles.info}>Created: {new Date(p.created_at).toLocaleDateString()}</Text>

    <View style={styles.buttonRow}>
      <Pressable style={styles.button} onPress={() => console.log('Contact', p.email)}>
        <Text style={styles.buttonText}>Contact</Text>
      </Pressable>

      <Pressable style={styles.buttonFilled} onPress={() => console.log('View record of', p.name)}>
        <Text style={styles.buttonTextFilled}>View Record</Text>
      </Pressable>
    </View>
  </View>
))}

          </View>
        )}
      </View>
    </ScrollView>
  );
}const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    paddingHorizontal: 20, 
    backgroundColor: '#F2F2F2',
  },
  centeredBox: {
    alignItems: 'center',
    width: '100%',
    marginTop: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#0F766E',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
    textAlign: 'center',
  },
  empty: {
    fontSize: 16,
    color: '#7D7D7D',
    marginTop: 10,
  },
  cardWrapper: {
    width: '95%', 
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  card: {
    borderBottomWidth: 1,
    borderBottomColor: '#0F766E',
    paddingVertical: 12,
  },
  name: {
    fontWeight: 'bold',
    color: '#000000',
    fontSize: 17,
    marginBottom: 2,
  },
  info: {
    fontSize: 14,
    color: '#333', 
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 12,
  },
  button: {
    backgroundColor: '#ffffff',
    borderColor: '#0F766E',
    borderWidth: 1.5,
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  buttonFilled: {
    backgroundColor: '#0F766E',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  buttonText: {
    color: '#0F766E',
    fontWeight: '600',
    fontSize: 14,
  },
  buttonTextFilled: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
});
