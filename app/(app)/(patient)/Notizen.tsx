import Menu from '@/components/Menu';
import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabase';
import { format, parse, parseISO } from 'date-fns';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Note = {
  id: number;
  user_id: string;
  date: string;
  text: string;
  tags: string[];
  type: 'general' | 'therapy';
};

export default function Notes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchDate, setSearchDate] = useState('');
  const [searchTag, setSearchTag] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newText, setNewText] = useState('');
  const [newTags, setNewTags] = useState('');
  const [noteType, setNoteType] = useState<'general' | 'therapy'>('general');

  useEffect(() => {
    if (user) fetchNotes();
  }, [user, noteType]);

  const fetchNotes = async () => {
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .eq('user_id', user?.id)
      .eq('type', noteType)
      .order('date', { ascending: false });

    if (error) {
      console.error(error);
      Alert.alert('Error loading notes');
    } else {
      setNotes(data as Note[]);
    }
  };

  const addNote = async () => {
    if (!newDate || !newText) return;

    let isoDate = '';
    try {
      isoDate = format(parse(newDate, 'dd.MM.yyyy', new Date()), 'yyyy-MM-dd');
    } catch {
      Alert.alert('Invalid date', 'Use format DD.MM.YYYY');
      return;
    }

    const { error } = await supabase.from('notes').insert({
      user_id: user?.id,
      date: isoDate,
      text: newText,
      tags: newTags.split(',').map(t => t.trim()),
      type: noteType,
    });

    if (error) {
      console.error(error);
      Alert.alert('Error saving note', error.message);
    } else {
      setNewDate('');
      setNewText('');
      setNewTags('');
      fetchNotes();
    }
  };

  const filteredNotes = notes.filter(note =>
    format(parseISO(note.date), 'dd.MM.yyyy').includes(searchDate) &&
    note.tags.join(',').toLowerCase().includes(searchTag.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView keyboardShouldPersistTaps="handled">
                  <View style={{ flex: 1, paddingTop: 30, paddingHorizontal: 20, backgroundColor: 'white' }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingBottom: 30 }}>
                          <Text style={{ color: 'black', fontSize: 25, fontFamily: 'Jaldi-Regular', marginTop: 24, marginLeft: 15 }}>
                              Notes
                          </Text>
                          <Menu />
                      </View>

          

            <Text style={styles.infoText}>
              You can jot down general thoughts or content from therapy sessions here.
            </Text>

            <Text style={styles.sectionTitle}>New note</Text>

            <View style={styles.toggleGroup}>
              <Pressable
                style={[styles.toggleButton, noteType === 'general' && styles.activeButton]}
                onPress={() => setNoteType('general')}
              >
                <Text style={styles.toggleText}>General</Text>
              </Pressable>
              <Pressable
                style={[styles.toggleButton, noteType === 'therapy' && styles.activeButton]}
                onPress={() => setNoteType('therapy')}
              >
                <Text style={styles.toggleText}>Therapy</Text>
              </Pressable>
            </View>

            <TextInput
              style={styles.input}
              placeholder="Date (e.g. 02.02.2025)"
              placeholderTextColor="#6b7280"
              value={newDate}
              onChangeText={setNewDate}
            />
            <TextInput
              style={[styles.input, styles.noteTextInput]}
              placeholder="Note"
              placeholderTextColor="#6b7280"
              value={newText}
              onChangeText={setNewText}
              multiline
            />
            <TextInput
              style={styles.input}
              placeholder="Tags (comma-separated)"
              placeholderTextColor="#6b7280"
              value={newTags}
              onChangeText={setNewTags}
            />
            <Pressable style={styles.addButton} onPress={addNote}>
              <Text style={styles.addButtonText}>Save</Text>
            </Pressable>

            <Text style={styles.sectionTitle}>Filter</Text>
            <TextInput
              style={styles.input}
              placeholder="Search by date (DD.MM.YYYY)"
              placeholderTextColor="#6b7280"
              value={searchDate}
              onChangeText={setSearchDate}
            />
            <TextInput
              style={styles.input}
              placeholder="Search by tag"
              placeholderTextColor="#6b7280"
              value={searchTag}
              onChangeText={setSearchTag}
            />

            <View style={{ marginBottom: 100 }}>
              {filteredNotes.map(note => (
                <View key={note.id} style={styles.noteCard}>
                  <Text style={styles.noteLabel}>
                    {note.type === 'therapy' ? '🩺 Therapy session' : '📝 General'}
                  </Text>
                  <Text style={styles.noteDate}>{format(parseISO(note.date), 'dd.MM.yyyy')}</Text>
                  <Text style={styles.noteText}>{note.text}</Text>
                  <Text style={styles.noteTags}>#{note.tags.join('  #')}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#Fff' },
  wrapper: { padding: 20 },
  heading: {
    fontSize: 30,
    fontFamily: 'Jaldi-Regular',
    color: 'black',
    paddingLeft: 10,
  },
  infoText: {
    color: '#6b7280',
    fontSize: 14,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 8,
    color: '#4b5563',
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    borderColor: '#bbb',
    borderWidth: 1,
    color: '#1f2937',
    fontSize: 15,
    marginBottom: 10,
  },
  noteTextInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  toggleGroup: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 12,
  },
  toggleButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    backgroundColor: '#EDE6DB',
    borderRadius: 12,
    marginHorizontal: 6,
  },
  activeButton: {
    backgroundColor: '#7BAEB1',
  },
  toggleText: {
    color: '#374151',
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#0f766e',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  addButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  noteCard: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
  noteLabel: {
    fontSize: 13,
    color: '#0f766e',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  noteDate: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  noteText: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 6,
  },
  noteTags: {
    fontSize: 13,
    color: '#0f766e',
  },
});