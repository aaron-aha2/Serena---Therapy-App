import Menu from '@/components/Menu';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import { Dimensions, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
export const ssr = false;


export default function Sessions() {
    const screenWidth = Dimensions.get('window').width;
    const screenHeight = Dimensions.get('window').height;

    return (
        <View style={{ flex: 1,}}>
            <ScrollView contentContainerStyle={{ alignItems: 'center', paddingBottom: 80, paddingRight: 10, paddingLeft: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%' }}>
                    <View style={{ flex: 1, marginLeft: 15, marginTop: 24 }}>
                        <Text
                            style={{
                                color: 'black',
                                fontSize: 25,
                                fontFamily: 'Jaldi-Regular',
                            }}
                        >
                            How to regulate emotions
                        </Text>
                    </View>
                    <Menu />
                </View>


                <View style={{justifyContent: 'center', alignItems: 'center', marginTop: 10}}>
                    <View style = {{width: screenWidth-50, borderRadius: 13, borderColor: '#D5D5D5', borderWidth:3, padding: 20, marginTop: 20,alignItems:'center'}}>
                        <Text style= {{fontFamily: 'Jaldi-Regular', fontSize: 22, color: '#7D7D7D'}}>Chapter 1: What Are Negative Emotions?</Text>
                        <Image source={require('@/assets/images/emotions.jpg')} style={{ width: 300, height: 200, borderRadius: 10, marginTop: 10 }} resizeMode="cover"/>
                        <Text style = {[styles.paragraph, {marginTop: 15}]}>
                            Emotions are reactions of our body and mind to certain situations or thoughts.
                            They help us understand what is happening inside us. For example, joy shows us that something is good for us.
                            Fear or anger, on the other hand, indicate that we feel threatened or treated unfairly.
                            Emotions are valuable signals — not weaknesses.
                        </Text>
                        <View style={{width: '100%'}}><Text style ={[styles.paragraphHeader, {marginTop: 20}]}>Negative Emotions</Text></View>
                        <Text style= {[styles.paragraph, {marginTop: 10}]}>
                            Negative emotions like fear, anger, shame, or sadness often feel unpleasant.
                            However, they have an important function: they protect us, warn us of dangers, or show us
                            that we need to process something. It only becomes problematic when we ignore, suppress,
                            or carry these feelings with us for too long.
                        </Text>
                        <View style={{ width: '100%' }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                                <EvilIcons name="pencil" size={30} color="black" style={{marginTop: 7}} />
                                <Text style={[styles.exercise, {marginLeft: 10}]}>Exercise</Text>
                            </View>
                            <View style={styles.line}></View>
                            <Text style={styles.paragraphHeader}>What Emotions are you carrying right now?</Text>
                        </View>
                        <View style={{width:'100%'}}>
                            <Text style={styles.paragraph}>Take a few minutes to answer the following questions for yourself — either in writing or in your mind:</Text>
                            <Text style={styles.bullet}>• What three emotions am I feeling right now?</Text>
                            <Text style={styles.bullet}>• When did I first notice these emotions today?</Text>
                            <Text style={styles.bullet}>• What could have triggered them?</Text>
                            <Text style={styles.bullet}>• What is each of these emotions trying to tell me?</Text>
                            <Text style={styles.paragraph}>
                                Important: The goal is not to "get rid" of the emotions, but to honestly acknowledge them.
                            </Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

        </View>
    );
}

const styles = StyleSheet.create({
    paragraph: {
        fontFamily: 'Jaldi-Regular',
        fontSize: 18,
        color: 'black'
    },

    paragraphHeader: {
        fontFamily: 'Jaldi-Regular',
        fontSize: 20,
        color: '#7D7D7D',
    },

    exercise: {
        fontFamily: 'Jaldi-Regular',
        color: 'black',
        fontSize: 20,
        marginTop: 10,
    },

    line: {
        borderColor: '#D5D5D5',
        borderRadius: 5,
        width: '100%',
        borderWidth: 1,
        marginBottom: 10,
        marginTop: 10
    },
    bullet: {
        fontFamily: 'Jaldi-Regular',
        fontSize: 18,
        color: 'black',
        marginTop: 8,

    },
})


