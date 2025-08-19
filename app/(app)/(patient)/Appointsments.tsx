import Menu from '@/components/Menu';
import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabase';
import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';

export default function PtAppointmentsScreen() {
  const { user } = useAuth();

  const [appointments, setAppointments] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [rescheduleApptId, setRescheduleApptId] = useState<string | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState(new Date());
  const [showReschedulePicker, setShowReschedulePicker] = useState(false);

  const scrollRef = useRef<ScrollView>(null);
  const rescheduleRef = useRef<View>(null);

  useEffect(() => {
    fetchAppointments();
  }, [user]);

  const fetchAppointments = async () => {
    if (!user?.id) return;

    const { data, error } = await supabase
      .from('appointments')
      .select(`
        id,
        title,
        duration_minutes,
        date,
        time,
        therapist:therapist_id(name),
        proposed_new_date,
        proposed_new_time,
        reschedule_status,
        reschedule_requested_by
      `)
      .eq('patient_id', user.id);

    if (error) {
      console.error('Fetch appointments error:', error);
    } else {
      setAppointments(data);
    }
  };

  const handleRescheduleInit = (id: string) => {
    const appt = appointments.find((a) => a.id === id);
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
    if (!rescheduleApptId || !newDate) return;

    const proposedTime = newTime.toTimeString().slice(0, 8);
    const { error } = await supabase
      .from('appointments')
      .update({
        proposed_new_date: newDate,
        proposed_new_time: proposedTime,
        reschedule_status: 'proposed',
        reschedule_requested_by: 'patient',
      })
      .eq('id', rescheduleApptId);

    if (error) {
      console.error('Reschedule failed:', error);
    } else {
      setRescheduleApptId(null);
      setShowReschedulePicker(false);
      setNewDate('');
      fetchAppointments();
    }
  };

  const handleAccept = async (id: string) => {
    const appt = appointments.find((a) => a.id === id);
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
  
  const proposals = appointments.filter(
    a => a.reschedule_status === 'proposed' && a.reschedule_requested_by === 'therapist'
  );

  const normalAppointments = appointments.filter(
    a => {
      const apptDate = new Date(a.date).toISOString().slice(0, 10);
      return !selectedDate || apptDate === selectedDate;
    }
  );

  return (
    <ScrollView ref={scrollRef} style={{ backgroundColor: 'white', flex: 1 }}>
      {/* Header */}
      <View style={{ flex: 1, paddingTop: 80, paddingHorizontal: 35, backgroundColor: 'white' }}>
  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingBottom: 30 }}>
    <Text style={{ color: 'black', fontSize: 25, fontFamily: 'Jaldi-Regular', marginTop: 24, marginLeft: 0 }}>
      Your Appointments
    </Text>
    <Menu />
  </View>
</View>

      {/* Kalender */}
      <View style={{ paddingHorizontal: 20, paddingTop: 10 }}>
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
      </View>

      {/* Reschedule-Proposals */}
      {proposals.length > 0 && (
        <>
          <Text style={styles.section}>Reschedule Requests</Text>
          {proposals.map((appt) => (
            <View key={appt.id} style={styles.appointmentItem}>
              <Text>{appt.title} – {appt.duration_minutes} min</Text>
              <Text>Date: {appt.date.slice(0, 10)}</Text>
              <Text>Time: {appt.time?.slice(0, 5)}</Text>
              <Text>Therapist: {appt.therapist?.name || 'Unknown'}</Text>

              <View style={styles.proposedBox}>
                <Text>Reschedule proposed:</Text>
                <Text>From: {appt.date.slice(0, 10)} at {appt.time?.slice(0, 5)}</Text>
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
            </View>
          ))}
        </>
      )}

      {/* Termine */}
      <Text style={styles.section}>Appointments on {selectedDate || '(Pick a date)'}</Text>
      {normalAppointments.map((appt) => (
        <View key={appt.id} style={styles.appointmentItem}>
          <Text>{appt.title} – {appt.duration_minutes} min</Text>
          <Text>Date: {appt.date.slice(0, 10)}</Text>
          <Text>Time: {appt.time?.slice(0, 5)}</Text>
          <Text>Therapist: {appt.therapist?.name || 'Unknown'}</Text>

          <Pressable style={styles.rescheduleButton} onPress={() => handleRescheduleInit(appt.id)}>
            <Text style={{ color: '#0F766E' }}>Request Reschedule</Text>
          </Pressable>
        </View>
      ))}

      <View ref={rescheduleRef} />

      {showReschedulePicker && (
        <>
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
            <Text style={styles.buttonText}>Send Request</Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    paddingTop: 40, 
    paddingHorizontal: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#D1D5DB',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 16, 
  },
  headerText: {
    color: 'black',
    fontSize: 25,
    fontFamily: 'Jaldi-Regular',
    marginTop: 12, 
  },
  section: {
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 12,
    marginHorizontal: 20,
    color: '#0F766E',
  },
  appointmentItem: {
    padding: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 6,
    marginHorizontal: 20,
    marginBottom: 6,
  },
  proposedBox: {
    backgroundColor: '#FFF9DC',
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
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#0f766e',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 6,
  },
  button: {
    backgroundColor: '#0f766e',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
    marginHorizontal: 20,
  },
  buttonText: { color: 'white', fontWeight: '600' },
});