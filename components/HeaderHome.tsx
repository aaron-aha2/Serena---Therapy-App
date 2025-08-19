// app/(app)/(patient)/HomeScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { useRouter, usePathname } from 'expo-router';

import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabase';
import Menu from '@/components/Menu'

export default function HomeScreen() {
    /* navigation helpers */
    const router     = useRouter();
    const pathname   = usePathname();
    const navigation = useNavigation();

    /* user + fetched name */
    const { user } = useAuth();
    const [fullName, setFullName] = useState<string | null>(null);

    useEffect(() => {
        let alive = true;
        (async () => {
            if (!user?.id) return;
            const { data, error } = await supabase
                .from('profiles')
                .select('name')
                .eq('id', user.id)
                .single();
            if (!error && alive) setFullName(data?.name ?? null);
        })();
        return () => { alive = false; };
    }, [user]);

    return (
        <View style={styles.container}>
            {/* Header with title and burger icon */}
            <View style={styles.headerRow}>
                <Text style={[styles.headerTitle, {marginTop: 30}]}>SERENA</Text>

                <Pressable
                    onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
                    hitSlop={10}
                >

                    <Menu/>
                </Pressable>
            </View>

            {/* Greeting */}
            <View style={styles.textWelcomeContainer}>
                <Text style={styles.greeting}>
                    {fullName ? `Welcome back,\n${fullName}!` : 'Welcome back!'}
                </Text>
            </View>

            {/* Sections */}
            <View style={styles.rowContainer}>
                <View style={styles.myTherapyContainer}>
                    <Pressable onPress={() => router.push('/myTherapy')}>
                        <Text
                            style={
                                pathname.includes('myTherapy')
                                    ? styles.sectionActiveText
                                    : styles.sectionText
                            }
                        >
                            My Therapy
                        </Text>
                    </Pressable>
                </View>

                <View style={styles.myPersonalContainer}>
                    <Pressable onPress={() => router.push('/myPersonal')}>
                        <Text
                            style={
                                pathname.includes('myPersonal')
                                    ? styles.sectionActiveText
                                    : styles.sectionText
                            }
                        >
                            My Personal
                        </Text>
                    </Pressable>
                </View>
            </View>

            {/* Divider */}
            <View style={styles.horizontalLine} />
        </View>
    );
}

/* ---------------- styles ---------------- */
const styles = StyleSheet.create({
    container: { paddingTop: 30,paddingBottom: 10 },

    /* header row */
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 30,
    },
    headerTitle: {
        fontSize: 30,
        fontFamily: 'Merriweather-Italic',
        fontWeight: 'bold',
        color: 'black',
    },

    /* greeting */
    textWelcomeContainer: { paddingLeft: 30, paddingTop: 20 },
    greeting: {
        fontSize: 25,
        lineHeight: 30,
        fontFamily: 'Jaldi-Regular',
        color: 'black',
    },

    /* sections */
    rowContainer: { flexDirection: 'row', paddingTop: 20 },
    myTherapyContainer: { flex: 1, paddingLeft: 30 },
    myPersonalContainer: { flex: 1, alignItems: 'flex-end', paddingRight: 30 },
    sectionText: {
        fontSize: 20,
        fontFamily: 'Jaldi-Regular',
        color: '#7D7D7D',
        lineHeight: 30,
    },
    sectionActiveText: {
        fontSize: 20,
        fontFamily: 'Jaldi-Regular',
        fontWeight: 'bold',
        color: 'black',
        lineHeight: 30,
    },

    /* burger */
    menuContainer: { paddingVertical: 8 },
    menuLines: {
        width: 32,
        height: 1.5,
        backgroundColor: 'black',
        marginVertical: 3,
    },

    /* divider */
    horizontalLine: {
        alignSelf: 'center',
        width: '87%',
        height: 1,
        backgroundColor: 'black',
        marginTop: 20,
    },
});
