// components/PatientList.tsx
import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabase';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

type Patient = {
  id: string;
  name: string;
  auth_code: string;
};

export default function PatientList({
  onSelect,
}: {
  onSelect: (patient: Patient) => void;
}) {
  const { user } = useAuth();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPatients = async () => {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, name, auth_code, therapist_id, user_type')
    .eq('user_type', 'patient')
    .eq('therapist_id', user?.id);

  if (error) {
    console.error('Fetch patients failed:', error);
  } else {
    console.log('Loaded patients:', data);
    setPatients(data);
  }
  setLoading(false);
};


    fetchPatients();
  }, [user]);

  if (loading) return <ActivityIndicator color="#0f766e" style={{ marginTop: 20 }} />;

  if (patients.length === 0)
    return <Text style={{ marginTop: 20 }}>No patients found.</Text>;

  return (
    <View style={{ marginTop: 20 }}>
      {patients.map((p) => (
        <Pressable
          key={p.id}
          style={styles.item}
          onPress={() => onSelect(p)}
        >
          <Text style={styles.name}>{p.name}</Text>
          <Text style={styles.sub}>EGK: {p.auth_code}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 12,
    backgroundColor: '#e0f2f1',
    marginBottom: 8,
    borderRadius: 8,
  },
  name: {
    fontWeight: '600',
    fontSize: 16,
  },
  sub: {
    fontSize: 13,
    color: '#333',
  },
});
