import React, { useState, useRef } from 'react';
import {
    StyleSheet,
    Text,
    View,
    Pressable,
    Modal,
    ScrollView,
    SafeAreaView,
    Linking,
} from 'react-native';
import Menu from '@/components/Menu';

/*  ------------------------------  */
/*  Breathing & relaxation helpers  */
/*  ------------------------------  */

/*   4-7-8 Breathing   */
function Breathing478({ onClose }) {
    const PHASES = [
        { label: 'Inhale', duration: 4, color: '#7CAFB1' },
        { label: 'Hold', duration: 7, color: '#EDE6DB' },
        { label: 'Exhale', duration: 8, color: '#D8CFEA' },
    ];

    const [started, setStarted] = useState(false);
    const [phase, setPhase] = useState(0);
    const [seconds, setSeconds] = useState(PHASES[0].duration);
    const timerRef = useRef();

    React.useEffect(() => {
        if (!started) return;
        if (seconds === 0) {
            if (phase < PHASES.length - 1) {
                setPhase(phase + 1);
                setSeconds(PHASES[phase + 1].duration);
            } else {
                setStarted(false);
            }
            return;
        }
        timerRef.current = setTimeout(() => setSeconds((s) => s - 1), 1000);
        return () => clearTimeout(timerRef.current);
    }, [started, seconds, phase]);

    const startExercise = () => {
        setPhase(0);
        setSeconds(PHASES[0].duration);
        setStarted(true);
    };

    const reset = () => {
        setStarted(false);
        setPhase(0);
        setSeconds(PHASES[0].duration);
    };

    return (
        <View style={styles.modalContent}>
            <Text style={styles.title}>4-7-8 Breathing</Text>
            <Text style={styles.desc}>Inhale 4 s, hold 7 s, exhale 8 s</Text>

            <View
                style={[
                    styles.timerCircle,
                    { backgroundColor: PHASES[phase].color },
                ]}
            >
                <Text style={styles.phaseLabel}>{PHASES[phase].label}</Text>
                <Text style={styles.timeText}>{seconds}s</Text>
            </View>

            {!started ? (
                <Pressable style={styles.startBtn} onPress={startExercise}>
                    <Text style={styles.startBtnText}>Start</Text>
                </Pressable>
            ) : (
                <Pressable style={styles.resetBtn} onPress={reset}>
                    <Text style={styles.resetBtnText}>Reset</Text>
                </Pressable>
            )}

            <Pressable style={styles.closeBtn} onPress={onClose}>
                <Text style={styles.closeBtnText}>Close</Text>
            </Pressable>
        </View>
    );
}

/*   Box Breathing   */
function BoxBreathing({ onClose }) {
    const PHASES = [
        { label: 'Inhale', duration: 4, color: '#7CAFB1' },
        { label: 'Hold', duration: 4, color: '#EDE6DB' },
        { label: 'Exhale', duration: 4, color: '#D8CFEA' },
        { label: 'Hold', duration: 4, color: '#EDE6DB' },
    ];

    const [started, setStarted] = useState(false);
    const [phase, setPhase] = useState(0);
    const [seconds, setSeconds] = useState(PHASES[0].duration);
    const timerRef = useRef();

    React.useEffect(() => {
        if (!started) return;
        if (seconds === 0) {
            if (phase < PHASES.length - 1) {
                setPhase(phase + 1);
                setSeconds(PHASES[phase + 1].duration);
            } else {
                setStarted(false);
            }
            return;
        }
        timerRef.current = setTimeout(() => setSeconds((s) => s - 1), 1000);
        return () => clearTimeout(timerRef.current);
    }, [started, seconds, phase]);

    const startExercise = () => {
        setPhase(0);
        setSeconds(PHASES[0].duration);
        setStarted(true);
    };

    const reset = () => {
        setStarted(false);
        setPhase(0);
        setSeconds(PHASES[0].duration);
    };

    return (
        <View style={styles.modalContent}>
            <Text style={styles.title}>Box Breathing</Text>
            <Text style={styles.desc}>Inhale 4 s, hold 4 s, exhale 4 s, hold 4 s</Text>

            <View
                style={[
                    styles.timerCircle,
                    { backgroundColor: PHASES[phase].color },
                ]}
            >
                <Text style={styles.phaseLabel}>{PHASES[phase].label}</Text>
                <Text style={styles.timeText}>{seconds}s</Text>
            </View>

            {!started ? (
                <Pressable style={styles.startBtn} onPress={startExercise}>
                    <Text style={styles.startBtnText}>Start</Text>
                </Pressable>
            ) : (
                <Pressable style={styles.resetBtn} onPress={reset}>
                    <Text style={styles.resetBtnText}>Reset</Text>
                </Pressable>
            )}

            <Pressable style={styles.closeBtn} onPress={onClose}>
                <Text style={styles.closeBtnText}>Close</Text>
            </Pressable>
        </View>
    );
}

/*   5-4-3-2-1 Grounding   */
function FiveFourThreeTwoOne({ onClose }) {
    const steps = [
        {
            label: 'See',
            instruction: 'Name five things you can see.',
            example: 'Window, chair, plant…',
        },
        {
            label: 'Feel',
            instruction: 'Name four things you can feel.',
            example: 'Clothes, floor, air on skin…',
        },
        {
            label: 'Hear',
            instruction: 'Name three things you can hear.',
            example: 'Birds, cars, voices…',
        },
        {
            label: 'Smell',
            instruction: 'Name two things you can smell.',
            example: 'Coffee, perfume…',
        },
        {
            label: 'Taste',
            instruction: 'Name one thing you can taste.',
            example: 'Toothpaste, gum…',
        },
    ];

    const [step, setStep] = useState(0);
    const handleNext = () => setStep((prev) => prev + 1);
    const handleRestart = () => setStep(0);

    return (
        <View style={styles.modalContent}>
            <Text style={styles.title}>5-4-3-2-1 Method</Text>

            {step >= steps.length ? (
                <>
                    <Text style={styles.desc}>
                        Great job! Take a moment to feel grounded in the present.
                    </Text>

                    <Pressable style={styles.startBtn} onPress={onClose}>
                        <Text style={styles.startBtnText}>Done</Text>
                    </Pressable>

                    <Pressable style={styles.resetBtn} onPress={handleRestart}>
                        <Text style={styles.resetBtnText}>Again</Text>
                    </Pressable>
                </>
            ) : (
                <>
                    <Text style={styles.phaseLabel}>{steps[step].label}</Text>
                    <Text style={styles.desc}>{steps[step].instruction}</Text>
                    <Text
                        style={{
                            color: '#a8a29e',
                            fontSize: 13,
                            marginVertical: 8,
                        }}
                    >
                        {steps[step].example}
                    </Text>

                    <Pressable style={styles.startBtn} onPress={handleNext}>
                        <Text style={styles.startBtnText}>Next</Text>
                    </Pressable>
                </>
            )}

            <Pressable style={styles.closeBtn} onPress={onClose}>
                <Text style={styles.closeBtnText}>Close</Text>
            </Pressable>
        </View>
    );
}

/*   Body-scan   */
function BodyScan({ onClose }) {
    const steps = [
        {
            label: 'Head & Face',
            instruction: 'Relax forehead, eyes, jaw and tongue.',
        },
        {
            label: 'Neck & Shoulders',
            instruction: 'Release tension with every exhale.',
        },
        {
            label: 'Arms & Hands',
            instruction: 'Notice sensations in arms, elbows and fingers.',
        },
        {
            label: 'Chest & Back',
            instruction: 'Feel the rise and fall of your chest while breathing.',
        },
        {
            label: 'Abdomen',
            instruction: 'Observe sensations and breath in your belly.',
        },
        {
            label: 'Pelvis & Hips',
            instruction: 'Let hips and lower back feel heavy for a moment.',
        },
        {
            label: 'Legs & Feet',
            instruction: 'Notice thighs, knees, calves and feet on the ground.',
        },
    ];

    const [step, setStep] = useState(0);
    const handleNext = () => setStep((prev) => prev + 1);
    const handleRestart = () => setStep(0);

    return (
        <View style={styles.modalContent}>
            <Text style={styles.title}>Body Scan</Text>

            {step >= steps.length ? (
                <>
                    <Text style={styles.desc}>
                        You scanned your whole body! Enjoy the calm and mindfulness.
                    </Text>

                    <Pressable style={styles.startBtn} onPress={onClose}>
                        <Text style={styles.startBtnText}>Done</Text>
                    </Pressable>

                    <Pressable style={styles.resetBtn} onPress={handleRestart}>
                        <Text style={styles.resetBtnText}>Again</Text>
                    </Pressable>
                </>
            ) : (
                <>
                    <Text style={styles.phaseLabel}>{steps[step].label}</Text>
                    <Text style={styles.desc}>{steps[step].instruction}</Text>

                    <Pressable style={styles.startBtn} onPress={handleNext}>
                        <Text style={styles.startBtnText}>Next</Text>
                    </Pressable>
                </>
            )}

            <Pressable style={styles.closeBtn} onPress={onClose}>
                <Text style={styles.closeBtnText}>Close</Text>
            </Pressable>
        </View>
    );
}

/*   Shoulders-tense & release   */
function ShouldersTense({ onClose }) {
    const [phase, setPhase] = useState(0); // 0=Tense, 1=Relax, 2=Done
    const [seconds, setSeconds] = useState(5);
    const timerRef = useRef();

    React.useEffect(() => {
        if (phase === 0 && seconds > 0) {
            timerRef.current = setTimeout(() => setSeconds((s) => s - 1), 1000);
        } else if (phase === 0 && seconds === 0) {
            setPhase(1);
        }
        return () => clearTimeout(timerRef.current);
    }, [phase, seconds]);

    const handleStart = () => {
        setPhase(0);
        setSeconds(5);
    };
    const handleNext = () => setPhase((p) => p + 1);
    const handleRestart = () => handleStart();

    return (
        <View style={styles.modalContent}>
            <Text style={styles.title}>Shoulders Tense</Text>

            {phase === 0 && (
                <>
                    <Text style={styles.desc}>
                        Lift your shoulders toward your ears and hold.
                    </Text>

                    <View
                        style={[styles.timerCircle, { backgroundColor: '#7CAFB1' }]}
                    >
                        <Text style={styles.phaseLabel}>Tense</Text>
                        <Text style={styles.timeText}>{seconds}s</Text>
                    </View>
                </>
            )}

            {phase === 1 && (
                <>
                    <Text style={styles.desc}>
                        Release the shoulders and relax consciously.
                    </Text>

                    <View
                        style={[styles.timerCircle, { backgroundColor: '#D8CFEA' }]}
                    >
                        <Text style={styles.phaseLabel}>Relax</Text>
                        <Text style={styles.timeText}>😌</Text>
                    </View>

                    <Pressable style={styles.startBtn} onPress={handleNext}>
                        <Text style={styles.startBtnText}>Done</Text>
                    </Pressable>
                </>
            )}

            {phase === 2 && (
                <>
                    <Text style={styles.desc}>
                        Exercise finished! Feel the difference between tension and
                        relaxation.
                    </Text>

                    <Pressable style={styles.startBtn} onPress={onClose}>
                        <Text style={styles.startBtnText}>Close</Text>
                    </Pressable>

                    <Pressable style={styles.resetBtn} onPress={handleRestart}>
                        <Text style={styles.resetBtnText}>Again</Text>
                    </Pressable>
                </>
            )}

            <Pressable style={styles.closeBtn} onPress={onClose}>
                <Text style={styles.closeBtnText}>Close</Text>
            </Pressable>
        </View>
    );
}

/*   Hands-to-fists   */
function HandsToFists({ onClose }) {
    const [phase, setPhase] = useState(0); // 0=Clench, 1=Hold, 2=Release, 3=Done
    const [seconds, setSeconds] = useState(3);
    const timerRef = useRef();

    React.useEffect(() => {
        if ((phase === 0 || phase === 1) && seconds > 0) {
            timerRef.current = setTimeout(() => setSeconds((s) => s - 1), 1000);
        } else if (phase === 0 && seconds === 0) {
            setPhase(1);
            setSeconds(3);
        } else if (phase === 1 && seconds === 0) {
            setPhase(2);
        }
        return () => clearTimeout(timerRef.current);
    }, [phase, seconds]);

    const handleStart = () => {
        setPhase(0);
        setSeconds(3);
    };
    const handleNext = () => setPhase((p) => p + 1);
    const handleRestart = () => handleStart();

    const phaseData = [
        {
            label: 'Clench',
            desc: 'Clench your hands tightly into fists.',
            color: '#FDE68A',
        },
        {
            label: 'Hold',
            desc: 'Hold the tension and notice the muscles.',
            color: '#FDBA74',
        },
        {
            label: 'Release',
            desc: 'Slowly release the fists. Relax hands and fingers.',
            emoji: '🫱',
            color: '#A7F3D0',
        },
    ];

    return (
        <View style={styles.modalContent}>
            <Text style={styles.title}>Hands to Fists</Text>

            {phase < 3 && (
                <>
                    <Text style={styles.desc}>{phaseData[phase].desc}</Text>

                    <View
                        style={[
                            styles.timerCircle,
                            { backgroundColor: phaseData[phase].color },
                        ]}
                    >
                        <Text style={[styles.phaseLabel, { marginVertical: 8 }]}>
                            {phaseData[phase].label}
                        </Text>

                        {phase === 2 ? (
                            <Text style={styles.timeText}>{phaseData[phase].emoji}</Text>
                        ) : (
                            <Text style={styles.timeText}>{seconds}s</Text>
                        )}
                    </View>

                    {phase === 2 && (
                        <Pressable style={styles.startBtn} onPress={handleNext}>
                            <Text style={styles.startBtnText}>Done</Text>
                        </Pressable>
                    )}
                </>
            )}

            {phase === 3 && (
                <>
                    <Text style={styles.desc}>
                        Exercise finished! Feel how loose your hands are now.
                    </Text>

                    <Pressable style={styles.startBtn} onPress={onClose}>
                        <Text style={styles.startBtnText}>Close</Text>
                    </Pressable>

                    <Pressable style={styles.resetBtn} onPress={handleRestart}>
                        <Text style={styles.resetBtnText}>Again</Text>
                    </Pressable>
                </>
            )}

            <Pressable style={styles.closeBtn} onPress={onClose}>
                <Text style={styles.closeBtnText}>Close</Text>
            </Pressable>
        </View>
    );
}

/*   5-minute mindful-breathing timer   */
function BreathingMeditation({ onClose }) {
    const DURATION = 300; // total seconds (5 min)
    const [seconds, setSeconds] = useState(DURATION);
    const [running, setRunning] = useState(false);
    const timerRef = useRef();

    React.useEffect(() => {
        if (running && seconds > 0) {
            timerRef.current = setTimeout(() => setSeconds((s) => s - 1), 1000);
        }
        return () => clearTimeout(timerRef.current);
    }, [running, seconds]);

    const handleStart = () => setRunning(true);
    const handlePause = () => setRunning(false);
    const handleRestart = () => {
        setSeconds(DURATION);
        setRunning(false);
    };

    const formatTime = (s: number) => {
        const m = Math.floor(s / 60);
        const sec = s % 60;
        return `${m}:${sec < 10 ? '0' : ''}${sec}`;
    };

    return (
        <View style={styles.modalContent}>
            <Text style={styles.title}>Breathing Meditation</Text>
            <Text style={styles.desc}>Breathe mindfully for 5 minutes</Text>

            <View
                style={[styles.timerCircle, { backgroundColor: '#B9E5E8' }]}
            >
                <Text style={styles.phaseLabel}>Meditation</Text>
                <Text style={styles.timeText}>{formatTime(seconds)}</Text>
            </View>

            {seconds === 0 ? (
                <>
                    <Text style={styles.desc}>
                        Great job! You breathed mindfully for 5 minutes.
                    </Text>

                    <Pressable style={styles.startBtn} onPress={onClose}>
                        <Text style={styles.startBtnText}>Close</Text>
                    </Pressable>

                    <Pressable style={styles.resetBtn} onPress={handleRestart}>
                        <Text style={styles.resetBtnText}>Again</Text>
                    </Pressable>
                </>
            ) : (
                <>
                    {!running ? (
                        <Pressable style={styles.startBtn} onPress={handleStart}>
                            <Text style={styles.startBtnText}>
                                {seconds === DURATION ? 'Start' : 'Resume'}
                            </Text>
                        </Pressable>
                    ) : (
                        <Pressable style={styles.resetBtn} onPress={handlePause}>
                            <Text style={styles.resetBtnText}>Pause</Text>
                        </Pressable>
                    )}

                    <Pressable style={styles.resetBtn} onPress={handleRestart}>
                        <Text style={styles.resetBtnText}>Reset</Text>
                    </Pressable>
                </>
            )}

            <Pressable style={styles.closeBtn} onPress={onClose}>
                <Text style={styles.closeBtnText}>Close</Text>
            </Pressable>
        </View>
    );
}

/*   Guided meditation (external link)   */
function GuidedMeditation({ onClose }) {
    return (
        <View style={styles.modalContent}>
            <Text style={styles.title}>Guided Meditation</Text>

            <Text style={styles.desc}>
                Find a comfortable seat and listen to a guided meditation.{'\n\n'}
                You can explore many free options at:
            </Text>

            <Pressable
                style={[styles.startBtn, { marginBottom: 12 }]}
                onPress={() =>
                    Linking.openURL(
                        'https://www.youtube.com/results?search_query=guided+meditation',
                    )
                }
            >
                <Text style={styles.startBtnText}>Open YouTube</Text>
            </Pressable>

            <Text style={styles.descSmall}>
                Or choose your favourite app (Headspace, Calm, …)
            </Text>

            <Pressable style={styles.closeBtn} onPress={onClose}>
                <Text style={styles.closeBtnText}>Close</Text>
            </Pressable>
        </View>
    );
}

/*  ------------  */
/*  Card helper   */
/*  ------------  */
function Exercise({ title, desc, onPress, color }) {
    return (
        <Pressable
            style={[styles.exerciseCard, { backgroundColor: color }]}
            onPress={() => onPress(title, desc)}
        >
            <Text style={styles.exerciseTitle}>{title}</Text>
            <Text style={styles.exerciseText}>{desc}</Text>
        </Pressable>
    );
}

/*  ==================  */
/*  Main component App  */
/*  ==================  */
export default function App() {
    const [modalVisible, setModalVisible] = useState(false);
    const [modalContent, setModalContent] = useState({
        title: '',
        content: '',
    });

    const FEELING_TO_EXERCISE = {
        Stressed: {
            title: 'Box Breathing',
            desc: 'Equal breathing and holding in 4 steps',
        },
        Anxious: {
            title: '4-7-8 Breathing',
            desc: 'Inhale 4 s, hold 7 s, exhale 8 s',
        },
        Restless: {
            title: '5-4-3-2-1 Method',
            desc: 'Use your senses to ground yourself',
        },
        Tired: {
            title: 'Breathing Meditation',
            desc: 'Mindful breathing for 5 minutes',
        },
        Unfocused: {
            title: 'Body Scan',
            desc: 'Mentally wander through your body',
        },
    };

    const openModal = (title: string, content: string) => {
        setModalContent({ title, content });
        setModalVisible(true);
    };

    const closeModal = () => {
        setModalVisible(false);
        setModalContent({ title: '', content: '' });
    };

    return (
        <View style={{ flex: 1 }}>
            {/* ------------- Header row ------------- */}
            <View style={styles.row}>
                <Text style={styles.screenTitle}>Exercises</Text>
                <Menu />
            </View>

            {/* ------------- Content ------------- */}
            <SafeAreaView style={styles.container}>
                <ScrollView contentContainerStyle={styles.scrollView}>
                    {/* Welcome card */}
                    <View style={styles.card}>
                        <Text style={styles.heading}>Welcome back</Text>

                        <Text style={styles.subheading}>
                            How are you feeling today? Pick a feeling – we will suggest an
                            exercise.
                        </Text>

                        <View style={styles.buttonGroup}>
                            {Object.keys(FEELING_TO_EXERCISE).map((feeling) => (
                                <Pressable
                                    key={feeling}
                                    style={styles.chip}
                                    onPress={() =>
                                        openModal(
                                            FEELING_TO_EXERCISE[feeling].title,
                                            FEELING_TO_EXERCISE[feeling].desc,
                                        )
                                    }
                                >
                                    <Text style={styles.chipText}>{feeling}</Text>
                                </Pressable>
                            ))}
                        </View>
                    </View>

                    {/* Breathing section */}
                    <View style={styles.section}>
                        <Text style={styles.categoryTitle}>Breathing Exercises</Text>

                        <Exercise
                            title="4-7-8 Breathing"
                            desc="Inhale 4 s, hold 7 s, exhale 8 s"
                            onPress={openModal}
                            color="#ecfeff"
                        />
                        <Exercise
                            title="Box Breathing"
                            desc="Equal breathing and holding in 4 steps"
                            onPress={openModal}
                            color="#ecfeff"
                        />
                    </View>

                    {/* Mindfulness */}
                    <View style={styles.section}>
                        <Text style={styles.categoryTitle}>Mindfulness</Text>

                        <Exercise
                            title="5-4-3-2-1 Method"
                            desc="Use your senses to ground yourself"
                            onPress={openModal}
                            color="#EEE9DF"
                        />
                        <Exercise
                            title="Body Scan"
                            desc="Mentally wander through your body"
                            onPress={openModal}
                            color="#EEE9DF"
                        />
                    </View>

                    {/* Progressive Muscle Relaxation */}
                    <View style={styles.section}>
                        <Text style={styles.categoryTitle}>
                            PMR – Progressive Muscle Relaxation
                        </Text>

                        <Exercise
                            title="Shoulders Tense"
                            desc="Tense for 5 s, then relax"
                            onPress={openModal}
                            color="#DCD4EB"
                        />
                        <Exercise
                            title="Hands to Fists"
                            desc="Clench, hold, release"
                            onPress={openModal}
                            color="#DCD4EB"
                        />
                    </View>

                    {/* Meditation */}
                    <View style={styles.section}>
                        <Text style={styles.categoryTitle}>Meditation</Text>

                        <Exercise
                            title="Breathing Meditation"
                            desc="Mindful breathing for 5 minutes"
                            onPress={openModal}
                            color="#7BAEB1"
                        />
                        <Exercise
                            title="Guided Meditation"
                            desc="Use an audio recording"
                            onPress={openModal}
                            color="#7BAEB1"
                        />
                    </View>
                </ScrollView>

                {/* ---------------- Modal ---------------- */}
                <Modal visible={modalVisible} transparent animationType="slide">
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalView}>
                            {modalContent.title === '4-7-8 Breathing' ? (
                                <Breathing478 onClose={closeModal} />
                            ) : modalContent.title === 'Box Breathing' ? (
                                <BoxBreathing onClose={closeModal} />
                            ) : modalContent.title === '5-4-3-2-1 Method' ? (
                                <FiveFourThreeTwoOne onClose={closeModal} />
                            ) : modalContent.title === 'Body Scan' ? (
                                <BodyScan onClose={closeModal} />
                            ) : modalContent.title === 'Shoulders Tense' ? (
                                <ShouldersTense onClose={closeModal} />
                            ) : modalContent.title === 'Hands to Fists' ? (
                                <HandsToFists onClose={closeModal} />
                            ) : modalContent.title === 'Breathing Meditation' ? (
                                <BreathingMeditation onClose={closeModal} />
                            ) : modalContent.title === 'Guided Meditation' ? (
                                <GuidedMeditation onClose={closeModal} />
                            ) : (
                                <>
                                    <Text style={styles.modalTitle}>{modalContent.title}</Text>
                                    <Text style={styles.modalText}>{modalContent.content}</Text>

                                    <Pressable style={styles.closeButton} onPress={closeModal}>
                                        <Text style={styles.closeButtonText}>Close</Text>
                                    </Pressable>
                                </>
                            )}
                        </View>
                    </View>
                </Modal>
            </SafeAreaView>
        </View>
    );
}

/*  =======================  */
/*  Shared StyleSheet magic  */
/*  =======================  */
const styles = StyleSheet.create({
    /* layout */
    container: { flex: 1, backgroundColor: '#F5F1E6' },
    scrollView: { padding: 16 },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingHorizontal: 30,
    },


    screenTitle: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#0f766e',
        fontFamily: 'Jaldi-Regular',
    },

    /* welcome card */
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold', // match Mood-Tracking
        color: '#0f766e',
        marginBottom: 8,
    },
    subheading: { color: '#4b5563', marginBottom: 12 },

    /* feeling chips */
    buttonGroup: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: {
        backgroundColor: '#ccfbf1',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        margin: 4,
    },
    chipText: { color: '#0f766e', fontSize: 14 },

    /* section titles */
    section: { marginTop: 20 },
    categoryTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#0f766e',
        marginBottom: 10,
    },

    /* exercise cards */
    exerciseCard: { padding: 16, borderRadius: 12, marginBottom: 10 },
    exerciseTitle: { fontWeight: '600', fontSize: 16, marginBottom: 4 },
    exerciseText: { color: '#374151' },

    /* generic modal shell */
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalView: {
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 24,
        width: '85%',
        alignItems: 'center',
    },

    /* fallback simple-modal */
    modalTitle: { fontSize: 22, fontWeight: 'bold', color: '#0f766e', marginBottom: 12 },
    modalText: { color: '#374151', marginBottom: 20, textAlign: 'center' },
    closeButton: { backgroundColor: '#0f766e', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 10 },
    closeButtonText: { color: 'white', fontWeight: '600' },

    /* full-screen exercise modals */
    modalContent: { alignItems: 'center', padding: 20 },
    title: { fontSize: 22, fontWeight: 'bold', color: '#0f766e', marginBottom: 8 },
    desc: { fontSize: 15, color: '#374151', marginBottom: 18, textAlign: 'center' },

    timerCircle: {
        width: 140,
        height: 140,
        borderRadius: 70,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
        borderWidth: 4,
        borderColor: '#0f766e',
    },
    phaseLabel: { fontSize: 20, color: '#0f766e', marginBottom: 4 },
    timeText: { fontSize: 36, fontWeight: 'bold', color: '#374151' },

    /* button styles */
    startBtn: {
        backgroundColor: '#0f766e',
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 14,
        marginBottom: 8,
    },
    startBtnText: { color: 'white', fontWeight: '600', fontSize: 18 },

    resetBtn: {
        backgroundColor: '#fde68a',
        paddingVertical: 10,
        paddingHorizontal: 36,
        borderRadius: 14,
        marginBottom: 8,
    },
    resetBtnText: { color: '#b45309', fontWeight: '600', fontSize: 16 },

    closeBtn: {
        marginTop: 10,
        backgroundColor: '#ccc',
        borderRadius: 10,
        paddingHorizontal: 26,
        paddingVertical: 8,
    },
    closeBtnText: { color: '#0f766e', fontWeight: '600', fontSize: 16 },

    descSmall: { fontSize: 14, color: '#888', textAlign: 'center', marginBottom: 12 },
});
