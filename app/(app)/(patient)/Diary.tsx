import Menu from '@/components/Menu';
import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabase';
import { AntDesign } from '@expo/vector-icons';
import { addDays, format, parse, subDays } from 'date-fns';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Keyboard,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

export default function Diary() {
  const { user } = useAuth();
  const [currentDate, setCurrentDate] = useState(new Date());
  const currentKey = format(currentDate, 'yyyy-MM-dd');
  const [text, setText] = useState('');
  const [tags, setTags] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showResultList, setShowResultList] = useState(false);
  const [noResultMessage, setNoResultMessage] = useState(false);

  useEffect(() => {
    loadEntry(currentDate);
  }, [currentDate]);

  const handleSave = async () => {
    if (!user) return;
    const tagList = tags.split(',').map(t => t.trim()).filter(Boolean);

    const { data: existing } = await supabase
      .from('diary_entries')
      .select('id')
      .eq('user_id', user.id)
      .eq('date', currentKey)
      .single();

    if (existing) {
      await supabase
        .from('diary_entries')
        .update({ text, tags: tagList })
        .eq('id', existing.id);
    } else {
      await supabase
        .from('diary_entries')
        .insert([{ user_id: user.id, date: currentKey, text, tags: tagList }]);
    }

    Alert.alert('Saved');
  };

  const loadEntry = async (date: Date) => {
    if (!user) return;
    const key = format(date, 'yyyy-MM-dd');
    setCurrentDate(date);
    const { data, error } = await supabase
      .from('diary_entries')
      .select('*')
      .eq('user_id', user.id)
      .eq('date', key)
      .single();

    if (!error && data) {
      setText(data.text || '');
      setTags((data.tags || []).join(', '));
    } else {
      setText('');
      setTags('');
    }
    setShowResultList(false);
    setNoResultMessage(false);
  };

  const handlePrev = () => loadEntry(subDays(currentDate, 1));
  const handleNext = () => loadEntry(addDays(currentDate, 1));
  const formattedTitle = format(currentDate, 'EEEE, d MMMM yyyy');

  const handleKeywordSearch = async (keyword: string) => {
    if (!user) return;
    const lower = keyword.toLowerCase();
    const { data } = await supabase
      .from('diary_entries')
      .select('*')
      .eq('user_id', user.id);

    const results = data?.filter(entry =>
      (entry.text || '').toLowerCase().includes(lower) ||
      (entry.tags || []).some((tag: string) => tag.toLowerCase().includes(lower))
    ) || [];

    setSearchResults(results);
    setShowResultList(true);
    setNoResultMessage(results.length === 0);
  };

  const handleDateSearch = (dateStr: string) => {
    try {
      const parsed = parse(dateStr, 'dd.MM.yyyy', new Date());
      loadEntry(parsed);
    } catch {
      alert('Invalid date. Format: DD.MM.YYYY');
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.container}>
        <View style={styles.innerBox}>
                  <View style={{ flex: 1, paddingTop: 0, paddingHorizontal: 17, backgroundColor: 'white' }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingBottom: 30 }}>
                          <Text style={{ color: 'black', fontSize: 25, fontFamily: 'Jaldi-Regular', marginTop: 24, marginLeft: 0 }}>
                              Diary
                          </Text>
                          <Menu />
                      </View>
                  </View>

                  

          <View style={styles.header}>
            <Pressable onPress={handlePrev}>
              <AntDesign name="left" size={24} color="#0f766e" />
            </Pressable>
            <Text style={styles.title}>{formattedTitle}</Text>
            <Pressable onPress={handleNext}>
              <AntDesign name="right" size={24} color="#0f766e" />
            </Pressable>
          </View>

          <View style={styles.card}>
            <TextInput
              multiline
              placeholder="How was your day?"
              placeholderTextColor="#6b7280"
              value={text}
              onChangeText={val => setText(val)}
              style={[styles.textArea, { minHeight: 320 }]}
            />
            <TextInput
              placeholder="Tags (e.g. school, family)"
              placeholderTextColor="#6b7280"
              value={tags}
              onChangeText={val => setTags(val)}
              style={styles.textArea}
            />
            <Pressable style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Save</Text>
            </Pressable>
          </View>

          <View style={styles.searchContainer}>
            <Text style={styles.searchTitle}>Find an entry</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Keyword search (e.g. sad, school...)"
              placeholderTextColor="#6b7280"
              onSubmitEditing={(e) => handleKeywordSearch(e.nativeEvent.text)}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Jump to date (e.g. 02.02.2025)"
              placeholderTextColor="#6b7280"
              onSubmitEditing={(e) => handleDateSearch(e.nativeEvent.text.trim())}
            />

            {showResultList && (
              <ScrollView>
                {noResultMessage ? (
                  <Text style={styles.resultItem}>🔍 No matching entry found.</Text>
                ) : (
                  searchResults.map((entry) => (
                    <Pressable
                      key={entry.id}
                      onPress={() => loadEntry(new Date(entry.date))}
                    >
                      <Text style={styles.resultItem}>
                        📅 {format(new Date(entry.date), 'dd.MM.yyyy')} – {entry.text.slice(0, 30)}...
                      </Text>
                    </Pressable>
                  ))
                )}
              </ScrollView>
            )}
          </View>
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  innerBox: {
    backgroundColor: '#Fff',
    borderRadius: 20,
    padding: 20,
    marginTop: 12,
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f766e',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f766e',
    textAlign: 'center',
    flex: 1,
    marginHorizontal: 10,
  },
  card: {
    backgroundColor: '##F3EEE4',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 20,
  },
  textArea: {
    textAlignVertical: 'top',
    fontSize: 16,
    color: '#374151',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
    marginBottom: 10,
    padding: 10,
    backgroundColor: '#F3EEE4',
    borderRadius: 10,
  },
  saveButton: {
    marginTop: 8,
    backgroundColor: '#0f766e',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  searchContainer: {
    marginTop: 10,
  },
  searchTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#065f46',
  },
  searchInput: {
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 8,
    fontSize: 14,
    color: '#374151',
  },
  resultItem: {
    paddingVertical: 6,
    fontSize: 14,
    color: '#6b7280',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});