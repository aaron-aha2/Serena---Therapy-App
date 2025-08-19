import { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/AuthContext';
import { FontAwesome } from '@expo/vector-icons';
import Menu from '@/components/Menu';

export const ssr = false;

const sessionTitles = {
    1: 'About Anxiety',
    2: 'How to regulate emotions',
};

export default function SessionCheckerList() {
    const { user } = useAuth();
    const router = useRouter();

    const [accessMap, setAccessMap] = useState<Record<number, boolean>>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAccess = async () => {
            if (!user?.id) return;

            setLoading(true);

            const { data, error } = await supabase
                .from('patient_sessions')
                .select('session_id')
                .eq('patient_id', user.id);

            if (error) {
                console.error('Fehler beim Laden:', error);
                Alert.alert('Fehler', 'Zugriffsprüfung fehlgeschlagen.');
                setLoading(false);
                return;
            }

            const allowedSessionIds = data?.map(entry => entry.session_id) || [];
            const map: Record<number, boolean> = {};


            Object.keys(sessionTitles).forEach(key => {
                const sessionId = Number(key);
                map[sessionId] = allowedSessionIds.includes(sessionId);
            });

            setAccessMap(map);
            setLoading(false);
        };

        fetchAccess();
    }, [user]);

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#7CAFB1" />
            </View>
        );
    }

    return (
        <View style={{ flex: 1, paddingTop: 80, paddingHorizontal: 20, backgroundColor: 'white' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingBottom: 30 }}>
                <Text style={{ color: 'black', fontSize: 25, fontFamily: 'Jaldi-Regular', marginTop: 24, marginLeft: 15 }}>
                    Sessions
                </Text>
                <Menu />
            </View>
            <>

                {Object.keys(sessionTitles).map((key) => {
                    const sessionId = Number(key);
                    const isUnlocked = accessMap[sessionId];
                    return (
                        <TouchableOpacity
                            key={sessionId}
                            onPress={() => {
                                if (isUnlocked) {
                                    router.push(`/sessions/${sessionId}`);
                                } else {
                                    Alert.alert('Not available', 'This session is not unlocked yet.');
                                }
                            }}
                            style={{
                                backgroundColor: isUnlocked ? '#7CAFB1' : '#C0D4D5',
                                padding: 20,
                                borderRadius: 12,
                                marginBottom: 15,
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                            }}
                            activeOpacity={isUnlocked ? 0.7 : 1}
                        >
                            <Text style={{ color: 'white', fontSize: 18, fontFamily: 'Jaldi-Regular' }}>
                                {sessionTitles[sessionId]}
                            </Text>
                            {(!isUnlocked ? <FontAwesome name="lock" size={24} color="white" /> : null) as React.ReactNode}
                        </TouchableOpacity>
                    );
                })}
            </>

        </View>
    );
}