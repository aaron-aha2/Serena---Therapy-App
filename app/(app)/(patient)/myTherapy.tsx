import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import HeaderHome from '@/components/HeaderHome';
import PanicButton from '@/components/PanicButton';

export default function HomeScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <HeaderHome />
            <View>
                <Text style={styles.sectionTitle}>Next Appointment</Text>
                <Pressable onPress={() => router.push('/Appointsments')}>
                    <View style={styles.appointmentRow}>
                        <Text style={styles.appointmentDate}>Thursday, 08 August 2025</Text>
                        <MaterialCommunityIcons name="timetable" size={30} color="black" />
                    </View>
                </Pressable>

                <Text style={styles.sectionTitle}>Current Session</Text>
                <View style={styles.centered}>
                    <Pressable onPress={() => router.push('/Sessions')}>
                        <View style={styles.sessionCard}>
                            <Text style={styles.sessionText}>Session 1</Text>
                            <Text style={styles.sessionText}>About Anxiety</Text>
                        </View>
                    </Pressable>
                </View>

                <Text style={styles.sectionTitle}>Therapy Notes</Text>
                <View style={styles.centered}>
                    <Pressable onPress={() => router.push('/Notizen')}>
                        <View style={styles.notesCard}>
                            <Text style={styles.sessionText}>What did you learn?</Text>
                        </View>
                    </Pressable>
                </View>
            </View>
            <PanicButton />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 30,
        justifyContent: 'space-between',
    },
    sectionTitle: {
        fontFamily: 'Jaldi-Regular',
        color: '#7D7D7D',
        fontSize: 16,
        paddingLeft: 30,
        paddingTop: 15,
    },
    appointmentRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 30,
        paddingTop: 15,
    },
    appointmentDate: {
        fontFamily: 'Jaldi-Regular',
        color: 'black',
        fontSize: 23,
    },
    centered: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 15,
    },
    sessionCard: {
        width: 300,
        height: 150,
        backgroundColor: '#7CAFB1',
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    notesCard: {
        width: 330,
        height: 100,
        backgroundColor: '#7CAFB1',
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    sessionText: {
        fontFamily: 'Jaldi-Regular',
        color: 'white',
        fontSize: 16,
    },
});
