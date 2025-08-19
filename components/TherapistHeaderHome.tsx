import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabase';
import { useNavigation } from '@react-navigation/native';
import { usePathname, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';


export default function HomeScreen() {

  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const navigation = useNavigation();
  const [fullName, setFullName] = useState('Therapist');

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;

      // Load therapist name
      const { data: nameData, error: nameError } = await supabase
        .from('profiles')
        .select('name')
        .eq('id', user.id)
        .single();

      if (nameError) {
  console.error('Error fetching therapist name:', nameError);
} else if (nameData?.name) {
  setFullName(nameData.name);
}

    };

    fetchData();
  }, []);

  return (
      <View style={styles.container}>
        {/* Header*/}
        <View style={styles.headerContainer}>
          <Text style= {styles.headerTitle}>SERENA</Text>
        </View>

        <View style={styles.rowContainer}>
          <View style={styles.textWelcomeContainer}>
            <Text style={styles.textWelcome}>Welcome back{'\n'}{fullName}!</Text>
          </View>        
        </View>

        {/* Sections My Therapy My Personal*/}
        <View style = {styles.rowContainer}>
          <View style = {styles.myTherapyContainer}>
            <Pressable onPress = {() => router.push('/TherapistHome')}>
                <Text style = {[pathname.includes('TherapistHome') ? styles.sectionActiveText : styles.sectionText]}>
                  Appointments
                </Text>
            </Pressable>
          </View>
          <View style={styles.myPersonalContainer}>
            <Pressable onPress = {() => router.push('/ThPatients')}>
                <Text style = {[pathname.includes('ThPatients') ? styles.sectionActiveText : styles.sectionText]}>
                    Patients
                </Text>
            </Pressable>
          </View>
        </View>

        {/*Trennlinie*/}
        <View style={{ alignItems: 'center', marginTop: 10 }}>
          <View style={styles.horizontalLine}></View>
        </View>

    </View>
  );
}


const styles = StyleSheet.create ( {
  container: {
    flex: 1,
    paddingTop: 30
  },

  spacesContainer: {
    paddingTop: 50,
    paddingBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerContainer : {
  paddingTop: 5,
  paddingLeft: 30, // neu: Abstand zum linken Rand
  alignItems: 'flex-start', // statt 'center'
  justifyContent: 'center',
},


  headerTitle: {
    color: 'black',
    fontSize: 30,
    fontFamily: 'Merriweather-Italic',
    fontWeight: 'bold',
    marginBottom: 10,
    alignItems: 'flex-start',
  },

  horizontalLine: {
    backgroundColor: 'black',
    width: '87%',
    height: 1
  },

  rowContainer: {
    flexDirection: 'row',
    paddingTop: 5,
  },

  myTherapyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingLeft: 30,
    paddingTop: 20,
    paddingBottom: 5
  },

  myPersonalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 30,
    paddingTop: 20,
    paddingBottom: 5
  },

  textWelcomeContainer: {
    flex:1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingLeft: 30,
    paddingTop: 20,
  },

  sectionText: {
    color:'#7D7D7D',
    fontSize: 20,
    lineHeight: 30
  },

  sectionActiveText: {
    color:'black',
    fontSize: 20,
    fontWeight: 'bold',
    lineHeight: 30
  },

  textWelcome: {
    color:'black',
    fontSize: 25,
    lineHeight: 30
  },

  menuContainer: {
    flex:1,
    alignItems: 'flex-end',
    paddingTop: 24,
    paddingRight: 25,
  },

  menuLines: {
    backgroundColor: 'black',
    width: 32,
    height: 1.5,
    marginVertical:3
  }
});