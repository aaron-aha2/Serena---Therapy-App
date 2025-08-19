import TherapistHeaderHome from '@/components/TherapistHeaderHome';
import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabase';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export const unstable_settings = {
  drawer: null,
};

export default function TherapistHomeScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const navigation = useNavigation();

  const [appointments, setAppointments] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;

      const { data: apptData } = await supabase
        .from('appointments')
        .select(`id, title, date, time, patient:patient_id(name)`)
        .eq('therapist_id', user.id)
        .order('date', { ascending: true })
        .order('time', { ascending: true })
        .limit(3);

      if (apptData) setAppointments(apptData);

      const { data: patientData } = await supabase
        .from('profiles')
        .select('id, name, auth_code')
        .eq('user_type', 'patient')
        .eq('therapist_id', user.id);

      if (patientData) setPatients(patientData);
    };

    fetchData();
  }, [user]);

  return (
    <ScrollView style={styles.container}>
      <TherapistHeaderHome />

     
<View style={styles.centeredBox}>
  <Text style={styles.sectionTitle}>Overview of your next appointments</Text>
  <View style={styles.cardWrapper}>
    {appointments.length === 0 ? (
      <Text style={{ textAlign: 'center' }}>No appointments found.</Text>
    ) : (
      appointments.map((appt, index) => (
        <View key={appt.id} style={styles.appointmentEntry}>
          <Text style={styles.appointmentTitle}>{appt.title}</Text>
          <Text>
            {appt.date
              ? new Date(appt.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                }) +
                (appt.time ? ` at ${appt.time.slice(0, 5)}` : '')
              : 'Date not available'}
          </Text>
          <Text>Patient: {appt.patient?.name || '-'}</Text>
          {index !== appointments.length - 1 && (
            <View style={styles.divider} />
          )}
        </View>
      ))
    )}
  </View>
  <Pressable onPress={() => router.push('/ThAppointments')}>
    <Text style={styles.viewAllLink}>→ View all</Text>
  </Pressable>
</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 30, paddingHorizontal: 20 },
  menuContainer: {
    alignItems: 'flex-end',
    paddingTop: 16,
    paddingRight: 10,
  },
  menuLines: {
    backgroundColor: 'black',
    width: 32,
    height: 1.5,
    marginVertical: 3,
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  column: {
    flex: 1,
    marginRight: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#0F766E', 
  },
  appointmentCard: {
    backgroundColor: '#f3f4f6',
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
  },
  appointmentTitle: {
    fontWeight: 'bold',
  },
  patientCard: {
    backgroundColor: '#e0f7fa',
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
  },
  patientName: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  egk: {
    fontSize: 14,
    color: '#555',
  },
  linkText: {
    marginTop: 4,
    color: '#2563eb',
    fontWeight: '500',
  },
  centeredBox: {
  alignItems: 'center',
  width: '100%',
  marginTop: 30,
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
appointmentEntry: {
  paddingVertical: 10,
},
divider: {
  height: 1,
  backgroundColor: '#d1d5db',
  marginTop: 10,
  marginBottom: 6,
},
viewAllLink: {
  marginTop: 10,
  color: '#0F766E', 
  fontWeight: '500',
  fontSize: 15,
},

});
