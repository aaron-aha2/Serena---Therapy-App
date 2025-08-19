import { Feather, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Animated, Dimensions, Easing, Modal, Pressable, StyleSheet, Text, Vibration, View } from 'react-native';


export default function PanicButton() {
  const [visible, setVisible] = useState(false);
  const [modalPage, setModalPage] = useState<'main'|'mindfulness'|'breathing'|'undecided'>('main');
  const [breathingPhase, setBreathingPhase] = useState<'inhale'|'exhale'|null>(null);
  const [countdown, setCountdown] = useState<number | null>(null); // Countdown-Zustand
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;
  const panicButtonContainerHeight = screenHeight * 0.13;

  const textStart = " Serena will help you with your anxiety. For that, choose on exercise topic.";
  const textBreatheIn = "Breathe in.";
  const textBreatheOut = "Breathe out.";

  const outerRadius = 150;
  const innerStartRadius = 50;
  const animatedValue = useRef(new Animated.Value(0)).current;
  const minScale = innerStartRadius / outerRadius;

  const inhaleDuration = 5000;
  const exhaleDuration = 7000;

  const [audioEnabled, setAudioEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);


  const speak = () => {
    Speech.speak(textStart, {language: 'en-US'});
  };

  const stopSpeaking = () => {
    Speech.stop();
  };

  const openModal = () => {
    setVisible(true);
    setModalPage('main');
    setBreathingPhase(null);
    if (audioEnabled) speak();
  };

  const closeModal = () => {
    stopSpeaking();
    setVisible(false);
    setModalPage('main');
    setBreathingPhase(null);
  };

  const gotoPage = (page: typeof modalPage) => {
    stopSpeaking();
    setModalPage(page);
    if (page !== 'breathing') {
      setBreathingPhase(null);
    }
  };

  useEffect(() => {
    let isActive = true;

    const startBreathingCycle = () => {
      if (!isActive) return;

      setBreathingPhase('inhale');
      setCountdown(inhaleDuration / 1000); // Countdown starten

      if (audioEnabled) {
        Speech.speak(textBreatheIn, { language: 'en-US' });
      }

      Animated.timing(animatedValue, {
        toValue: 1,
        duration: inhaleDuration,
        useNativeDriver: false,
        easing: Easing.linear,
      }).start(({ finished }) => {
        if (!isActive || !finished) return;

        if (vibrationEnabled) {
          Vibration.vibrate();
        }

        if (!isActive) return;

        setBreathingPhase('exhale');
        setCountdown(exhaleDuration / 1000);

        if (audioEnabled) {
          Speech.speak(textBreatheOut, { language: 'en-US' });
        }

        Animated.timing(animatedValue, {
          toValue: 0,
          duration: exhaleDuration,
          useNativeDriver: false,
          easing: Easing.linear,
        }).start(({ finished: finished2 }) => {
          if (!isActive || !finished2) return;

          if (vibrationEnabled) {
            Vibration.vibrate();
          }

          startBreathingCycle();
        });
      });
    };

    if (visible && modalPage === 'breathing') {
      startBreathingCycle();
    } else {
      Vibration.cancel();
      setBreathingPhase(null);
    }

    return () => {
      isActive = false;
      animatedValue.stopAnimation();
      Vibration.cancel();
      setBreathingPhase(null);
    };
  }, [modalPage, visible, audioEnabled, vibrationEnabled]);


  // Countdown-Timer separat updaten
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown !== null && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => (prev !== null ? prev - 1 : null));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  const scale = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [minScale, 1],
  });

  return (
      <View style={{height: panicButtonContainerHeight}}>
        <View style={[styles.panicButtonWindow, { width: screenWidth - 40, }]}>
          <Pressable onPress={openModal} style={styles.panicButton} />
          <View style={styles.panicButton2} />
        </View>

        <Modal animationType="fade" transparent visible={visible} onRequestClose={closeModal}>
          <View style={styles.modalBackground}>
            <View style={styles.modalBox}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingHorizontal: 20, paddingTop: 20 }}>
                {modalPage !== 'main' && (
                    <Pressable onPress={() => gotoPage('main')}>
                      <Feather name="chevron-left" size={30} />
                    </Pressable>
                )}
                <View style={{ flex: 1 }} />
                <Pressable onPress={closeModal}>
                  <MaterialIcons name="close" size={30} />
                </Pressable>
              </View>


              {modalPage === 'main' && (
                  <>
                    <Text style={{fontSize: 25, lineHeight: 28, color: 'black', fontFamily: 'Jaldi-Regular'}}>
                      Panic Button
                    </Text>
                    <Text style={[styles.text, { paddingTop: 20 }]}>
                      {textStart}
                    </Text>

                    <View style={styles.buttonRow}>
                      <Pressable onPress={() => gotoPage('breathing')}>
                        <View style={styles.choiceButton}><Text style={styles.choiceText}>Breathing</Text></View>
                      </Pressable>
                      <Pressable onPress={() => Alert.alert("Info", "This feature is not yet available")}>
                        <View style={styles.choiceButton}><Text style={styles.choiceText}>Mindfulness</Text></View>
                      </Pressable>
                      <Pressable onPress={() => Alert.alert("Info", "This feature is not yet available")}>
                        <View style={styles.choiceButton}><Text style={styles.choiceText}>I can't decide</Text></View>
                      </Pressable>

                      <View style={{ flexDirection: 'row', marginTop: 50, justifyContent: 'center' }}>
                        {/* Audio Button */}
                        <Pressable onPress={() => {
                          if (audioEnabled) {
                            Speech.stop();
                            setAudioEnabled(false);
                          } else {
                            setAudioEnabled(true);
                            Speech.speak(textStart, { language: 'en-US' });
                          }
                        }} style={{ marginHorizontal: 15 }}>
                          <Feather name={audioEnabled ? "volume-2" : "volume-x"} color='black' size={27} />
                        </Pressable>

                        {/* Vibration Button */}
                        <Pressable onPress={() => setVibrationEnabled((prev) => !prev)} style={{ marginHorizontal: 15 }}>
                          {vibrationEnabled ? (
                              <MaterialIcons name="vibration" color="black" size={27} />
                          ) : (
                              <MaterialCommunityIcons name="vibrate-off" color="black" size={27} />
                          )}
                        </Pressable>
                      </View>
                    </View>
                  </>
              )}

              {modalPage === 'breathing' && (
                  <View style={styles.breathingContainer}>

                    {breathingPhase === 'inhale' && (
                        <Text style={styles.breathingText}>Breathe in</Text>
                    )}
                    {breathingPhase === 'exhale' && (
                        <Text style={styles.breathingText}>Breathe out</Text>
                    )}
                    <View style={{
                      width: outerRadius * 2,
                      height: outerRadius * 2,
                      borderRadius: outerRadius,
                      backgroundColor: 'transparent',
                      borderColor: '#7CAFB1',
                      borderWidth: 4,
                      overflow: 'hidden',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                      <Animated.View style={{
                        position: 'absolute',
                        width: outerRadius * 2,
                        height: outerRadius * 2,
                        borderRadius: outerRadius,
                        backgroundColor: 'transparent',
                        borderWidth: 4,
                        borderColor: '#7CAFB1',
                        transform: [{ scale }],
                      }} />
                      {/* Countdown in der Mitte */}
                      {countdown !== null && (
                          <Text style={{ fontSize: 32, color: '#7D7D7D' }}>{countdown}</Text>
                      )}
                    </View>

                  </View>
              )}

            </View>
          </View>
        </Modal>
      </View>
  );
}

const styles = StyleSheet.create({

  panicButtonWindow: {
    position: 'absolute', bottom: 20, left: 20,
    height: 70,
    backgroundColor: '#EDE6DB',
    borderRadius: 20,
    alignItems: 'center', justifyContent: 'center',
  },
  panicButton: {
    position: 'absolute',
    width: 42, height: 38, borderRadius: 20,
    backgroundColor: '#FF6565', zIndex: 1
  },
  panicButton2: {
    width: 50, height: 38, borderRadius: 20,
    backgroundColor: '#D9D9D9', top: 7, zIndex: 0
  },
  modalBackground: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center', alignItems: 'center',
  },
  modalBox: {
    width: '80%', maxWidth: 330, height: '60%', maxHeight: 500,
    padding: 20, borderRadius: 20,
    backgroundColor: '#F5F1E6',
    alignItems: 'center',
  },
  close: {
    position: 'absolute', top: 15, right: 10,
    width: 35, height: 35, borderRadius: 17.5,
    backgroundColor: 'white',
    alignItems: 'center', justifyContent: 'center',
  },
  text: {
    fontSize: 16, lineHeight: 28, color: '#7D7D7D',
    textAlign: 'center',
    fontFamily: 'Jaldi-Regular'
  },
  buttonRow: {
    marginTop: 25,
    width: '100%',
    alignItems: 'center',
  },
  choiceButton: {
    width: 130, height: 40,
    borderRadius: 20,
    backgroundColor: '#7CAFB1',
    alignItems: 'center', justifyContent: 'center',
    marginVertical: 8,
  },
  choiceText: { color: 'white' },
  breathingContainer: {
    flex: 1, width: '100%',
    alignItems: 'center', justifyContent: 'center',
  },
  breathingText: {
    fontSize: 18,
    color: '#7D7D7D',
    marginBottom: 20,
  },
});
