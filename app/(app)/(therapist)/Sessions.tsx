import Menu from '@/components/Menu';
import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabase';
import React, { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function ThSessionsScreen() {
  const { user } = useAuth();
  const [patients, setPatients] = useState<any[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [showModal, setShowModal] = useState(true);

  const [availableSessions, setAvailableSessions] = useState<any[]>([]);
  const [unlockedSessions, setUnlockedSessions] = useState<any[]>([]);

  useEffect(() => {
    if (user?.id) {
      supabase
        .from('profiles')
        .select('id, name, auth_code')
        .eq('user_type', 'patient')
        .eq('therapist_id', user.id)
        .then(({ data, error }) => {
          if (!error && data) setPatients(data);
        });
    }
  }, [user]);

  useEffect(() => {
    if (selectedPatient) {
      fetchUnlockedSessions();
      fetchAvailableSessions();
    }
  }, [selectedPatient]);

  const fetchUnlockedSessions = async () => {
    const { data, error } = await supabase
      .from('patient_sessions')
      .select('session_id, session:sessions(title, completed, total_steps, steps_completed, id)')
      .eq('patient_id', selectedPatient.id)
      .eq('unlocked', true);

    if (!error && data) {
      setUnlockedSessions(data.map(d => d.session));
    }
  };

  const fetchAvailableSessions = async () => {
    const { data, error } = await supabase
      .from('sessions')
      .select('*');

    if (!error && data) {
      setAvailableSessions(data);
    }
  };

  const handleUnlockSession = async (sessionId: number) => {
    if (!selectedPatient?.id) return;

    const { error } = await supabase
      .from('patient_sessions')
      .upsert(
        {
          patient_id: selectedPatient.id,
          session_id: sessionId,
          unlocked: true,
        },
        { onConflict: 'patient_id,session_id' }
      );

    if (!error) {
      fetchUnlockedSessions();
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.headerText}>Sessions</Text>
        <Menu />
      </View>

      <Text style={styles.section}>Unlocked Sessions:</Text>
      {unlockedSessions.length === 0 ? (
        <Text style={styles.infoText}>No sessions unlocked yet.</Text>
      ) : (
        unlockedSessions.map((s) => (
          <View key={s.id} style={styles.sessionCard}>
            <Text style={styles.sessionTitle}>{s.title}</Text>
            <Text style={styles.sessionSub}>Status: {s.completed ? 'Completed' : 'In Progress'}</Text>
            <Text style={styles.sessionSub}>Progress: {s.steps_completed || 0} / {s.total_steps}</Text>
          </View>
        ))
      )}

      <Text style={styles.section}>Unlock New Session:</Text>
      {availableSessions
        .filter(s => !unlockedSessions.find(us => us.id === s.id))
        .map((s) => (
          <Pressable
            key={s.id}
            style={styles.unlockBtn}
            onPress={() => handleUnlockSession(s.id)}
          >
            <Text style={styles.unlockBtnText}>🔓 {s.title}</Text>
          </Pressable>
        ))}

      <Modal visible={showModal} animationType="slide">
        <ScrollView style={styles.container}>
          <Text style={styles.section}>Select a Patient</Text>
          {patients.map((p) => (
            <Pressable
              key={p.id}
              style={styles.patientOption}
              onPress={() => {
                setSelectedPatient(p);
                setShowModal(false);
              }}
            >
              <Text style={styles.patientName}>{p.name}</Text>
              <Text style={styles.patientCode}>EGK: {p.auth_code}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 30,
  },
  headerText: {
    color: 'black',
    fontSize: 25,
    fontFamily: 'Jaldi-Regular',
    marginTop: 24,
    marginLeft: 15,
  },
  section: {
    fontSize: 18,
    fontFamily: 'Jaldi-Regular',
    color: '#0F766E',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 16,
    fontFamily: 'Jaldi-Regular',
    color: '#555',
    marginBottom: 15,
  },
  sessionCard: {
    backgroundColor: '#f1f5f9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
  },
  sessionTitle: {
    fontSize: 18,
    fontFamily: 'Jaldi-Regular',
    marginBottom: 6,
    color: '#000',
  },
  sessionSub: {
    fontSize: 14,
    fontFamily: 'Jaldi-Regular',
    color: '#333',
  },
  unlockBtn: {
    backgroundColor: '#0F766E',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  unlockBtnText: {
    color: 'white',
    fontSize: 16,
    fontFamily: 'Jaldi-Regular',
  },
  patientOption: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  patientName: {
    fontSize: 16,
    fontFamily: 'Jaldi-Regular',
    color: '#000',
  },
  patientCode: {
    fontSize: 12,
    fontFamily: 'Jaldi-Regular',
    color: '#555',
    marginTop: 2,
  },
});
