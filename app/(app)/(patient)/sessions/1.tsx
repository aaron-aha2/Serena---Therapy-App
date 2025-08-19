import Menu from '@/components/Menu';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const screenWidth = Dimensions.get('window').width;
export const ssr = false;

type Section = {
    header: string;
    exercise: boolean;
    content: string[];
};

type Chapter = {
    title: string;
    image: any; // Für require() aus React Native kann man notfalls any nehmen
    sections: Section[];
};



const chapters: Chapter[] = [
    {
        title: 'Chapter 1: Whats is Anxiety?',
        image: require('@/assets/images/anxiety1.jpg'),
        sections: [
            {
                header: 'What is anxiety and why do we have it?',
                exercise: false,
                content: [
                    'Anxiety is a natural emotion that everyone experiences. It serves an important function — it alerts us to potential danger and helps us prepare to respond. Imagine walking in the woods and suddenly hearing a strange noise behind you. Your heart might race, your muscles tense, and your senses become sharper. This is your body’s way of preparing you to either defend yourself or run away from harm. This is often called the “fight-or-flight” response.',
                    'However, anxiety is not only about physical threats. It can also arise in everyday situations like giving a presentation, going to a social event, or making an important decision. These feelings of worry or nervousness can motivate you to prepare and perform better.',
                    'But when anxiety becomes frequent, intense, or lasts for a long time without an obvious threat, it might be a sign of an anxiety disorder. In that case, anxiety can start to interfere with your ability to live a normal life.'
                ]
            },
            {
                header: 'The difference between normal anxiety and an anxiety disorder',
                exercise: false,
                content: [
                    'Normal anxiety is usually temporary and proportionate to the situation. For example, it’s normal to feel nervous before a job interview or an exam. Once the event is over, the anxiety fades.',
                    'An anxiety disorder is different. It involves excessive worry, fear, or nervousness that is difficult to control and lasts for weeks, months, or even years. People with anxiety disorders might find themselves avoiding situations that cause anxiety or experiencing physical symptoms such as a rapid heartbeat, sweating, dizziness, or stomach problems.',
                    'Understanding this difference is important because it helps to know that anxiety disorders are real health conditions and can be treated effectively with therapy and sometimes medication.',
                ]
            },
            {
                header: 'Reflecting on your anxiety experiences',
                exercise: true,
                content: [
                    'Write down three situations from the past week when you felt anxious. For each situation, describe:',
                    '• What happened?',
                    '• How did your body feel?',
                    '• What thoughts went through your mind?',
                    '• How long did the anxiety last?',
                    'Reflect on this journal and bring it to your next therapy session.',
                ]
            }
        ]
    },
    {
        title: 'Chapter 2: How does anxiety develop?',
        image: require('@/assets/images/anxiety2.jpg'),
        sections: [
            {
                header: 'Physical reactions to anxiety',
                exercise: false,
                content: [
                    'When you feel anxious, your body reacts as if you are facing a threat. This happens because your brain signals the release of stress hormones like adrenaline and cortisol. These hormones increase your heart rate and blood pressure, redirect blood flow to your muscles, and prepare your body to take immediate action.',
                    'These physical reactions can feel intense and sometimes frightening, especially if they happen unexpectedly. You might notice your breathing becoming rapid or shallow, feeling sweaty or shaky, or experiencing a tight chest or stomach discomfort. These symptoms are unpleasant but they are your body’s way of trying to keep you safe.',
                    'When anxiety is persistent, this constant state of “high alert” can wear you down and affect your health.'
                ]
            },
            {
                header: 'Thoughts and beliefs that can increase cnxiety',
                exercise: false,
                content: [
                    'Anxiety is not just physical — it is also strongly influenced by how you think about situations. Many people with anxiety disorders develop patterns of thinking that make anxiety worse. This includes:',
                    '• Catastrophic thinking: Imagining the worst possible outcome, even if it’s unlikely. For example, “If I make a mistake, everyone will think I’m a failure.”',
                    '• Overgeneralization: Drawing broad negative conclusions based on a single event.',
                    '• “What if” questions: Constantly worrying about what could go wrong.',
                    '• Perfectionism: Feeling you must do everything perfectly to avoid failure or criticism.',
                    'These thoughts create a feedback loop — the more you worry, the more anxious you feel, which in turn leads to more worry.',
                ]
            },
            {
                header: 'Tracking your anxious thoughts',
                exercise: true,
                content: [
                    'Keep a thought diary for one week. When you feel anxious, write down the exact thought that comes to mind. Try to notice if these thoughts are realistic or if they might be exaggerated. Bring this diary to your therapist to discuss.',

                ]
            }
        ]
    },
    {
        title: 'Chapter 3: Managing anxiety - first steps?',
        image: require('@/assets/images/anxiety3.jpg'),
        sections: [
            {
                header: 'Accepting anxiety instead of fighting it',
                exercise: false,
                content: [
                    'When you feel anxious, your body reacts as if you are facing a threat. This happens because your brain signals the release of stress hormones like adrenaline and cortisol. These hormones increase your heart rate and blood pressure, redirect blood flow to your muscles, and prepare your body to take immediate action.',
                    'These physical reactions can feel intense and sometimes frightening, especially if they happen unexpectedly. You might notice your breathing becoming rapid or shallow, feeling sweaty or shaky, or experiencing a tight chest or stomach discomfort. These symptoms are unpleasant but they are your body’s way of trying to keep you safe.',
                    'When anxiety is persistent, this constant state of “high alert” can wear you down and affect your health.'
                ]
            },
            {
                header: 'Small steps toward change',
                exercise: false,
                content: [
                    'Therapy is a gradual process. You will work with your therapist to identify situations that cause anxiety and develop small steps to face these situations safely. This is sometimes called “exposure.” Starting small helps build confidence and reduces the anxiety associated with the feared situation over time.',
                    'You might also learn relaxation techniques like deep breathing, muscle relaxation, or grounding exercises to manage physical symptoms when anxiety arises.',
                    'Remember, recovery is not about completely eliminating anxiety but learning to live a meaningful life despite it.',
                ]
            },
            {
                header: 'Taking small steps: Facing your fears',
                exercise: true,
                content: [
                    'Pick one small step related to a situation that makes you anxious. For example, if social situations are difficult, you might decide to say hello to one new person this week. Write down:',
                    '• What you will do',
                    '• When and where you will do it',
                    '• What you expect to happen',
                    '• What actually happens',
                    'Afterward, reflect on how you felt and what you learned. Discuss this with your therapist.'
                ]
            }
        ]
    },


];

export default function Sessions() {
    const [chapterIndex, setChapterIndex] = useState(0);
    const chapter = chapters[chapterIndex];

    return (


    <View style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ alignItems: 'center', paddingBottom: 80, paddingRight: 10, paddingLeft: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',width: '100%'}}>
                    <Text style={{ color: 'black', fontSize: 25, fontFamily: 'Jaldi-Regular', marginTop: 24, marginLeft: 15}}>
                        About anxiety
                    </Text>
                    <Menu />
                </View>

                <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 10 }}>
                    <View style={{ width: screenWidth - 20, borderRadius: 13, padding: 20, marginTop: 20, alignItems: 'center', backgroundColor: 'white' }}>
                        <Text style={{ fontFamily: 'Jaldi-Regular', fontSize: 22, color: '#7D7D7D' }}>{chapter.title}</Text>
                        {chapter.image && (
                            <Image source={chapter.image} style={{ width: 300, height: 200, borderRadius: 10, marginTop: 10 }} resizeMode="cover" />
                        )}

                        {chapter.sections.filter(s => !s.exercise).map((section, i) => (
                            <View key={i} style={{ width: '100%', marginTop: 15 }}>
                                <Text style={styles.paragraphHeader}>{section.header}</Text>
                                {section.content.map((text, j) => (
                                    <Text key={j} style={text.startsWith('•') ? styles.bullet : styles.paragraph}>
                                        {text}
                                    </Text>
                                ))}
                            </View>
                        ))}
                    </View>

                    {chapter.sections.filter(section => section.exercise).map((section ,i) => (
                        <View
                            key={`exercise-${i}`}
                            style={{
                                width: screenWidth - 20,
                                borderRadius: 13,
                                padding: 15,
                                marginTop: 20,
                                backgroundColor: 'white'
                            }}
                        >
                            <View
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    marginBottom: 10,
                                }}
                            >
                                <Text style={styles.exercise}>Exercise</Text>
                                <EvilIcons name="pencil" size={30} color="black" />
                            </View>
                            <Text style={styles.paragraphHeader}>{section.header}</Text>
                            {section.content.map((text, j) => (
                                <Text key={j} style={text.startsWith('•') ? styles.bullet : styles.paragraph}>
                                    {text}
                                </Text>
                            ))}
                        </View>
                    ))}
                </View>
            </ScrollView>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 10,}}>
                {chapterIndex > 0 ? (
                    <TouchableOpacity onPress={() => setChapterIndex(prev => prev - 1)} style={{marginLeft: 20, marginBottom: 20}} activeOpacity={0.7}>
                        <Ionicons name="chevron-back" size={24} color="black" />
                    </TouchableOpacity>
                ) : <View style={{ width: 44, height: 44 }} />}

                {chapterIndex < chapters.length - 1 && (
                    <TouchableOpacity onPress={() => setChapterIndex(prev => prev + 1)} style={{marginRight: 20, marginBottom: 20}} activeOpacity={0.7}>
                        <MaterialIcons name="navigate-next" size={32} color="black" />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    paragraph: {
        fontFamily: 'Jaldi-Regular',
        fontSize: 18,
        color: 'black',
        marginTop: 10,
    },
    paragraphHeader: {
        fontFamily: 'Jaldi-Regular',
        fontSize: 20,
        color: '#7D7D7D',
        marginTop: 15,
    },
    bullet: {
        fontFamily: 'Jaldi-Regular',
        fontSize: 18,
        color: 'black',
        marginTop: 8,
    },
    exercise: {
        fontFamily: 'Jaldi-Regular',
        fontSize: 20,
        color: 'black',
    },
});
