import Menu from '@/components/Menu';
import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabase';
import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useEffect, useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Calendar } from 'react-native-calendars';

export default function ThAppointmentsScreen() {
  const { user } = useAuth();

  const [appointments, setAppointments] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState('');

  const [patients, setPatients] = useState<any[]>([]);
  const [patientId, setPatientId] = useState<string | null>(null);
  const [patientName, setPatientName] = useState('');
  const [patientEGK, setPatientEGK] = useState('');

  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('');
  const [time, setTime] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [rescheduleApptId, setRescheduleApptId] = useState<string | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState(new Date());
  const [showReschedulePicker, setShowReschedulePicker] = useState(false);

  const scrollRef = useRef<ScrollView>(null);
  const rescheduleRef = useRef<View>(null);

  useEffect(() => {
    fetchAppointments();
  }, [selectedDate]);

  const fetchAppointments = async () => {
    const query = supabase
      .from('appointments')
      .select(`
        id,
        title,
        duration_minutes,
        date,
        time,
        patient:patient_id(name, auth_code),
        proposed_new_date,
        proposed_new_time,
        reschedule_status,
        reschedule_requested_by
      `)
      .eq('therapist_id', user?.id);

    if (selectedDate) query.eq('date', selectedDate);

    const { data, error } = await query;
    if (!error && data) {
      setAppointments(data);
    }
  };

  useEffect(() => {
    const fetchPatients = async () => {
      if (!user?.id) return;

      const { data, error } = await supabase
        .from('profiles')
        .select('id, name, auth_code')
        .eq('user_type', 'patient')
        .eq('therapist_id', user.id);

      if (!error && data) {
        setPatients(data);
      }
    };

    fetchPatients();
  }, [user]);

  const handleAdd = async () => {
    if (!title || !duration || !patientId || !selectedDate) return;
    const timeStr = time.toTimeString().slice(0, 8);

    await supabase.from('appointments').insert({
      title,
      duration_minutes: Number(duration),
      date: selectedDate,
      time: timeStr,
      therapist_id: user?.id,
      patient_id: patientId,
    });

    setTitle('');
    setDuration('');
    setPatientId(null);
    setPatientName('');
    setPatientEGK('');
    setShowModal(false);
    fetchAppointments();
  };

  const handleRescheduleInit = (id: string) => {
    const appt = appointments.find(a => a.id === id);
    if (!appt) return;
    setRescheduleApptId(id);
    setNewDate(appt.date);
    setNewTime(appt.time ? new Date(`2000-01-01T${appt.time}`) : new Date());
    setShowReschedulePicker(true);

    setTimeout(() => {
          scrollRef.current?.scrollTo({ y: 1000, animated: true });

    }, 100);
  };

  const handleRescheduleSubmit = async () => {
    const proposedTime = newTime.toTimeString().slice(0, 8);

    await supabase
      .from('appointments')
      .update({
        proposed_new_date: newDate,
        proposed_new_time: proposedTime,
        reschedule_status: 'proposed',
        reschedule_requested_by: 'therapist',
      })
      .eq('id', rescheduleApptId);

    setRescheduleApptId(null);
    setShowReschedulePicker(false);
    setNewDate('');
    fetchAppointments();
  };

  const handleAccept = async (id: string) => {
    const appt = appointments.find(a => a.id === id);
    if (!appt || !appt.proposed_new_date || !appt.proposed_new_time) return;

    await supabase
      .from('appointments')
      .update({
        date: appt.proposed_new_date.slice(0, 10),
        time: appt.proposed_new_time.slice(0, 8),
        proposed_new_date: null,
        proposed_new_time: null,
        reschedule_status: 'accepted',
        reschedule_requested_by: null,
      })
      .eq('id', id);

    fetchAppointments();
  };

  const handleDecline = async (id: string) => {
    await supabase
      .from('appointments')
      .update({
        proposed_new_date: null,
        proposed_new_time: null,
        reschedule_status: 'declined',
        reschedule_requested_by: null,
      })
      .eq('id', id);

    fetchAppointments();
  };

  return (
    <ScrollView style={styles.container} ref={scrollRef}>
      <View style={styles.headerRow}>
                  <Text style={styles.headerText}>Appointments</Text>
                  <Menu />
              </View>
      
      <Calendar
        onDayPress={(day) => setSelectedDate(day.dateString)}
        markedDates={selectedDate ? { [selectedDate]: { selected: true } } : {}}
        theme={{
          selectedDayBackgroundColor: '#0F766E',
          selectedDayTextColor: '#ffffff',
          arrowColor: '#0F766E',
          todayTextColor: '#0F766E',
        }}
      />

      <Text style={styles.section}>Appointments on {selectedDate || '...'}</Text>

      {appointments.length === 0 ? (
        <Text>No appointments found.</Text>
      ) : (
        appointments.map((appt) => (
          <View key={appt.id} style={styles.appointmentItem}>
            <Text>{appt.title} – {appt.duration_minutes} min</Text>
            <Text>Date: {appt.date}</Text>
            <Text>Time: {appt.time?.slice(0, 5)}</Text>
            <Text>Patient: {appt.patient?.name || 'Unknown'}</Text>
            <Text>EGK: {appt.patient?.auth_code || '-'}</Text>

            {appt.reschedule_status === 'proposed' &&
              appt.reschedule_requested_by === 'patient' && (
                <View style={styles.proposedBox}>
                  <Text>Reschedule requested by patient:</Text>
                  <Text>From: {appt.date} at {appt.time?.slice(0, 5)}</Text>
                  <Text>To: {appt.proposed_new_date} at {appt.proposed_new_time?.slice(0, 5)}</Text>
                  <View style={styles.btnRow}>
                    <Pressable style={styles.acceptBtn} onPress={() => handleAccept(appt.id)}>
                      <Text style={{ color: 'white' }}>Accept</Text>
                    </Pressable>
                    <Pressable style={styles.declineBtn} onPress={() => handleDecline(appt.id)}>
                      <Text style={{ color: 'white' }}>Decline</Text>
                    </Pressable>
                  </View>
                </View>
              )}

            <Pressable style={styles.rescheduleButton} onPress={() => handleRescheduleInit(appt.id)}>
              <Text style={{ color: '#0F766E' }}>Request Reschedule</Text>
            </Pressable>
          </View>
        ))
      )}

      {showReschedulePicker && (
        <View ref={rescheduleRef}>
          <Text style={styles.section}>New Date</Text>
          <Calendar
            onDayPress={(day) => setNewDate(day.dateString)}
            markedDates={newDate ? { [newDate]: { selected: true } } : {}}
          />
          <Text style={styles.section}>New Time</Text>
          <DateTimePicker
            mode="time"
            value={newTime}
            is24Hour
            display="default"
            onChange={(_, sel) => sel && setNewTime(sel)}
          />
          <Pressable style={styles.button} onPress={handleRescheduleSubmit}>
            <Text style={styles.addBtnText}>Send Request</Text>
          </Pressable>
        </View>
      )}

      <Pressable style={styles.addBtn} onPress={() => setShowModal(true)}>
        <Text style={styles.addBtnText}>New Appointment</Text>
      </Pressable>

      <Modal visible={showModal} animationType="slide">
        <ScrollView style={styles.container}>
          <Text style={styles.section}>Create New Appointment</Text>
          <TextInput
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
          />
          <Pressable style={styles.input} onPress={() => setShowTimePicker(true)}>
            <Text>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
          </Pressable>
          {showTimePicker && (
            <DateTimePicker
              value={time}
              mode="time"
              display="default"
              is24Hour
              onChange={(_, sel) => sel && setTime(sel)}
            />
          )}
          <TextInput
            placeholder="Duration (min)"
            value={duration}
            onChangeText={setDuration}
            keyboardType="numeric"
            style={styles.input}
          />

          <Text style={{ marginTop: 10, fontWeight: '600' }}>Select Patient:</Text>
          {patients.map((p) => (
            <Pressable
              key={p.id}
              style={[
                styles.patientOption,
                patientId === p.id && styles.patientOptionSelected,
              ]}
              onPress={() => {
                setPatientId(p.id);
                setPatientName(p.name);
                setPatientEGK(p.auth_code);
              }}
            >
              <Text>{p.name}</Text>
              <Text style={{ fontSize: 12 }}>EGK: {p.auth_code}</Text>
            </Pressable>
          ))}

          <Pressable style={styles.button} onPress={handleAdd}>
            <Text style={styles.addBtnText}>Add</Text>
          </Pressable>

          <Pressable style={[styles.button, { backgroundColor: '#aaa' }]} onPress={() => setShowModal(false)}>
            <Text style={styles.addBtnText}>Cancel</Text>
          </Pressable>
        </ScrollView>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
   headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 30,
    marginTop: 50,
  },
  headerText: {
    color: 'black',
    fontSize: 25,
    fontFamily: 'Jaldi-Regular',
    marginTop: 24,
    marginLeft: 15,
  },
  section: { fontSize: 16, fontWeight: '600', marginVertical: 12, color: '#0F766E' },
  appointmentItem: {
    padding: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 6,
    marginBottom: 6,
  },
  proposedBox: {
    backgroundColor: '#fef9c3',
    padding: 8,
    marginTop: 6,
    borderRadius: 6,
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 6,
  },
  acceptBtn: {
    backgroundColor: '#22c55e',
    padding: 6,
    borderRadius: 6,
  },
  declineBtn: {
    backgroundColor: '#ef4444',
    padding: 6,
    borderRadius: 6,
  },
  rescheduleButton: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#0f766e',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 6,
  },
  addBtn: {
    backgroundColor: '#0f766e',
    borderWidth: 1,
    borderColor: '#0f766e',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 20,
  },
  addBtnText: {
    color: '#ffffff', 
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
    marginVertical: 8,
  },
  button: {
    backgroundColor: '#0f766e',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 12,
  },
  buttonText: { color: '#0F766E', fontWeight: '600' },
  patientOption: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    marginTop: 8,
  },
  patientOptionSelected: {
    backgroundColor: '#E0F7FA',
    borderColor: '#0F766E',
  },
});
