import React from 'react';
import { StyleSheet, View, Pressable, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather, MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

import HeaderHome from '@/components/HeaderHome';
import PanicButton from '@/components/PanicButton';

export default function HomeScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <HeaderHome />

            <View>
                <Text style={styles.sectionTitle}>My Diary</Text>
                <View style={styles.centered}>
                    <Pressable onPress={() => router.push('/Diary')}>
                        <View style={styles.diaryCard}>
                            <Text style={styles.diaryText}>How are you today?</Text>
                        </View>
                    </Pressable>
                </View>

                <Text style={styles.sectionTitle}>Exercises</Text>
                <View style={styles.exerciseContainer}>
                    <Pressable style={styles.exerciseCard} onPress={() => router.push('/Exercises')}>
                        <Text style={styles.exerciseText}>Breathing</Text>
                        <Feather name="wind" size={40} color="black" />
                    </Pressable>
                    <Pressable style={styles.exerciseCard} onPress={() => router.push('/Exercises')}>
                        <Text style={styles.exerciseText}>Mindfulness</Text>
                        <MaterialCommunityIcons name="brain" size={40} color="black" />
                    </Pressable>
                    <Pressable style={styles.exerciseCard} onPress={() => router.push('/Exercises')}>
                        <Text style={styles.exerciseText}>Meditation</Text>
                        <MaterialCommunityIcons name="meditation" size={40} color="black" />
                    </Pressable>
                    <Pressable style={styles.exerciseCard} onPress={() => router.push('/Exercises')}>
                        <Text style={styles.exerciseText}>PMR</Text>
                        <Ionicons name="body-outline" size={40} color="black" />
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
        paddingTop: 25,
    },
    centered: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 15,
    },
    diaryCard: {
        width: 330,
        height: 100,
        backgroundColor: '#D8CFEA',
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    diaryText: {
        fontFamily: 'Jaldi-Regular',
        color: 'white',
        fontSize: 20,
    },
    exerciseContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        padding: 20,
    },
    exerciseCard: {
        width: '48%',
        height: 100,
        backgroundColor: '#D8CFEA',
        borderRadius: 10,
        marginBottom: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    exerciseText: {
        fontFamily: 'Jaldi-Regular',
        color: 'white',
        fontSize: 16,
        marginBottom: 10,
    },
});
