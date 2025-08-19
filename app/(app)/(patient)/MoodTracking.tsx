import Menu from '@/components/Menu';
import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabase';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  Dimensions,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

interface MoodEntry {
  id?: number;
  user_id?: string;
  date: string;
  timestamp?: string;
  value: number;
  activities?: string[];
  tags?: string[];
}

export default function MoodTracking() {
  const { user } = useAuth();
  const [mood, setMood] = useState('');
  const [activities, setActivities] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const today = format(new Date(), 'yyyy-MM-dd');

  const fetchMoodEntries = async () => {
    const { data, error } = await supabase
      .from('mood_entries')
      .select('*')
      .eq('user_id', user?.id)
      .order('date', { ascending: true });

    if (!error && data) setMoodEntries(data);
    else console.error('Error fetching data:', error);
  };

  const handleSaveMood = async () => {
    const moodValue = parseInt(mood);
    if (isNaN(moodValue) || moodValue < 1 || moodValue > 10) {
      Alert.alert('Error', 'Please enter a mood between 1 and 10.');
      return;
    }

    const payload = {
      user_id: user?.id,
      date: today,
      value: moodValue,
      activities: activities.split(',').map((a) => a.trim()).filter(Boolean),
      tags: tags,
    };

    let error;
    if (editingId) {
      ({ error } = await supabase
        .from('mood_entries')
        .update(payload)
        .eq('id', editingId)
        .eq('user_id', user?.id)
        .eq('date', today));
    } else {
      ({ error } = await supabase.from('mood_entries').insert(payload));
    }

    if (error) {
      console.error(error);
      Alert.alert('Error saving entry', error.message);
    } else {
      Alert.alert(editingId ? 'Entry updated' : 'Mood saved');
      setMood('');
      setActivities('');
      setTags([]);
      setEditingId(null);
      fetchMoodEntries();
    }
  };

  const handleEdit = (entry: MoodEntry) => {
    if (entry.date !== today) {
      Alert.alert('Only today’s entries can be edited.');
      return;
    }
    setMood(entry.value.toString());
    setActivities(entry.activities?.join(', ') || '');
    setTags(entry.tags || []);
    setEditingId(entry.id || null);
  };

  const handleDelete = async (id: number, date: string) => {
    if (date !== today) {
      Alert.alert('Only today’s entries can be deleted.');
      return;
    }

    const { error } = await supabase
      .from('mood_entries')
      .delete()
      .eq('id', id)
      .eq('user_id', user?.id)
      .eq('date', today);

    if (error) {
      console.error(error);
      Alert.alert('Error deleting entry', error.message);
    } else {
      Alert.alert('Entry deleted');
      fetchMoodEntries();
    }
  };

  useEffect(() => {
    if (user?.id) fetchMoodEntries();
  }, [user?.id]);

  const getAveragePerDay = () => {
    const daily: Record<string, number[]> = {};
    moodEntries.forEach((entry) => {
      if (!daily[entry.date]) daily[entry.date] = [];
      daily[entry.date].push(entry.value);
    });

    const labels = Object.keys(daily).slice(-7);
    const data = labels.map((d) => {
      const sum = daily[d].reduce((a, b) => a + b, 0);
      return Math.round((sum / daily[d].length) * 10) / 10;
    });

    return { labels, data };
  };

  const chart = getAveragePerDay();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerBox}>
        <ScrollView>
          {/* Menu + title */}
          <View style={{ flex: 1, paddingTop: 0, paddingHorizontal: 16, backgroundColor: 'white' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingBottom: 30 }}>
                                    <Text style={{ color: 'black', fontSize: 25, fontFamily: 'Jaldi-Regular', marginTop: 24, marginLeft: 0 }}>
                                        Mood Tracking
                                    </Text>
                                    <Menu />
                                </View>
          </View>

          <Text style={styles.label}>How is your mood now?</Text>
          <TextInput
            placeholder="1–10"
            keyboardType="numeric"
            style={styles.input}
            value={mood}
            onChangeText={setMood}
            placeholderTextColor="#6b7280"
          />

          <Text style={styles.label}>What did you do?</Text>
          <TextInput
            placeholder="e.g. Sports, walking, reading"
            style={styles.input}
            value={activities}
            onChangeText={setActivities}
            placeholderTextColor="#6b7280"
          />

          <Text style={styles.label}>How did it feel?</Text>
          <View style={styles.emojiContainer}>
            {['😄', '🙂', '😐', '😟', '😢'].map((emoji) => (
              <Text
                key={emoji}
                style={[
                  styles.emoji,
                  tags.includes(emoji) && styles.emojiSelected,
                ]}
                onPress={() => {
                  if (tags.includes(emoji)) {
                    setTags([]);
                  } else {
                    setTags([emoji]);
                  }
                }}
              >
                {emoji}
              </Text>
            ))}
          </View>

          <Button
            title={editingId ? 'Update' : 'Save'}
            onPress={handleSaveMood}
            color="#0f766e"
          />

          <Text style={styles.subheading}>Mood trend (Ø per day)</Text>

          {chart.labels.length > 0 ? (
            <LineChart
              data={{
                labels: chart.labels,
                datasets: [
                  {
                    data: chart.data,
                    color: () => '#000000',
                    strokeWidth: 3,
                  },
                ],
              }}
              width={screenWidth - 40}
              height={220}
              chartConfig={{
                backgroundColor: '#0f766e',
                backgroundGradientFrom: '#f3eee4',
                backgroundGradientTo: '#ffffff',
                decimalPlaces: 1,
                color: () => '#0f766e',
                labelColor: () => '#0f766e',
                propsForDots: {
                  r: '5',
                  strokeWidth: '3',
                  stroke: '#0f766e',
                },
              }}
              bezier
              style={{
                marginVertical: 16,
                borderRadius: 8,
              }}
            />
          ) : (
            <Text style={styles.empty}>No mood entries available yet.</Text>
          )}

          {moodEntries
            .filter((entry) => entry.date === today)
            .map((entry) => (
              <View key={entry.id} style={styles.entryBox}>
                <Text>
                  {entry.date} – Mood: {entry.value}{' '}
                  {entry.tags?.join(' ') || ''}
                </Text>
                <Button
                  title="Edit"
                  onPress={() => handleEdit(entry)}
                  color="#0f766e"
                />
                <Button
                  title="Delete"
                  onPress={() => handleDelete(entry.id!, entry.date)}
                  color="#dc2626"
                />
              </View>
            ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  innerBox: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginTop: 12,
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingTop: 8,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f766e',
  },
  subheading: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f766e',
    marginTop: 32,
    marginBottom: 8,
    textAlign: 'center',
  },
  input: {
    borderColor: '#e5e7eb',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
    fontSize: 16,
    color: '#374151',
  },
  label: {
    marginTop: 12,
    fontWeight: '500',
    color: '#374151',
  },
  emojiContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    marginTop: 8,
  },
  emoji: {
    fontSize: 32,
    padding: 6,
    borderRadius: 8,
    overflow: 'hidden',
  },
  emojiSelected: {
    backgroundColor: '#d1fae5',
  },
  empty: {
    fontStyle: 'italic',
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 12,
  },
  entryBox: {
    padding: 10,
    borderColor: '#d1d5db',
    borderWidth: 1,
    borderRadius: 8,
    marginVertical: 6,
  },
});