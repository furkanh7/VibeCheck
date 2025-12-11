import React, { useEffect, useState, useRef } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Alert, Animated, Easing, Platform } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import ViewShot, { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';

type RootStackParamList = {
    Home: undefined;
    Loading: { imageUri: string };
    Result: { imageUri: string; auraColor: string; energyAnimal: string; vibeComment: string };
    Match: undefined;
    MatchResult: { imageUri1: string; imageUri2: string; score: number; comment: string };
};

type Props = NativeStackScreenProps<RootStackParamList, 'MatchResult'>;

const COMMENTS = [
    "Kaos ve Düzen. Biriniz dağıtacak, diğeriniz toplayacak.",
    "Ruh eşi alarmı! Kozmik frekanslarınız aynı titreşiyor.",
    "Ateş ve Barut. Tutkulu ama tehlikeli bir karışım.",
    "Sessiz bir anlaşma. Kelimelere ihtiyaç duymayan bir bağ.",
    "Zıt kutuplar birbirini çeker. Farklılıklarınız gücünüz.",
    "Bir elmanın iki yarısı gibi. Mükemmel uyum."
];

const MatchResultScreen: React.FC<Props> = ({ route }) => {
    const { imageUri1, imageUri2 } = route.params;
    const [loading, setLoading] = useState(true);
    const [score, setScore] = useState(0);
    const [comment, setComment] = useState("");

    const viewShotRef = useRef<View>(null);
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Simulate calculation delay
        const timer = setTimeout(() => {
            const randomScore = Math.floor(Math.random() * 101); // 0-100
            const randomComment = COMMENTS[Math.floor(Math.random() * COMMENTS.length)];

            setScore(randomScore);
            setComment(randomComment);
            setLoading(false);

            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }).start();

        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    const shareResult = async () => {
        try {
            if (viewShotRef.current) {
                const uri = await captureRef(viewShotRef, {
                    format: 'png',
                    quality: 1,
                    result: 'tmpfile'
                });

                if (!(await Sharing.isAvailableAsync())) {
                    Alert.alert("Hata", "Paylaşım bu cihazda desteklenmiyor.");
                    return;
                }

                await Sharing.shareAsync(uri);
            }
        } catch (error) {
            Alert.alert("Hata", "Ekran görüntüsü alınamadı.");
        }
    };

    if (loading) {
        return (
            <View style={styles.container}>
                <StatusBar style="light" />
                <View style={styles.loadingContainer}>
                    <View style={styles.breathingDot} />
                    <Text style={styles.loadingText}>uyum analiz ediliyor...</Text>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            <ViewShot ref={viewShotRef} style={styles.resultCard} options={{ format: "png", quality: 1 }}>
                <View style={styles.photosContainer}>
                    <Image source={{ uri: imageUri1 }} style={[styles.photo, styles.photoLeft]} />
                    <Image source={{ uri: imageUri2 }} style={[styles.photo, styles.photoRight]} />
                </View>

                <Animated.View style={[styles.infoContainer, { opacity: fadeAnim }]}>
                    <Text style={styles.scoreText}>%{score}</Text>
                    <Text style={styles.commentText}>{comment}</Text>
                    <Text style={styles.brandText}>vibe match.</Text>
                </Animated.View>
            </ViewShot>

            <TouchableOpacity style={styles.shareButton} onPress={shareResult} activeOpacity={0.8}>
                <Text style={styles.shareButtonText}>Paylaş</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingContainer: {
        alignItems: 'center',
        gap: 20,
    },
    breathingDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#E0E0E0',
        opacity: 0.8,
    },
    loadingText: {
        color: '#888',
        fontSize: 14,
        fontStyle: 'italic',
    },
    resultCard: {
        backgroundColor: '#121212', // Match background for seamless look, or make it a card
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
        width: '100%',
    },
    photosContainer: {
        flexDirection: 'row',
        height: 200,
        marginBottom: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    photo: {
        width: 150,
        height: 150,
        borderRadius: 75,
        borderWidth: 2,
        borderColor: '#121212',
    },
    photoLeft: {
        marginRight: -40, // Overlap
        zIndex: 1,
    },
    photoRight: {
        marginLeft: -40,
        zIndex: 0,
        opacity: 0.8, // Slight fade for depth
    },
    infoContainer: {
        alignItems: 'center',
        gap: 15,
    },
    scoreText: {
        fontSize: 80,
        color: '#E0E0E0',
        fontWeight: '100', // Thin
        fontFamily: Platform.OS === 'ios' ? 'Helvetica Neue' : 'sans-serif-thin',
        letterSpacing: -2,
    },
    commentText: {
        color: '#E0E0E0',
        fontSize: 16,
        fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
        textAlign: 'center',
        lineHeight: 24,
        maxWidth: '80%',
    },
    brandText: {
        marginTop: 30,
        color: '#333',
        fontSize: 12,
        letterSpacing: 2,
        textTransform: 'uppercase',
    },
    shareButton: {
        position: 'absolute',
        bottom: 60,
        paddingVertical: 15,
        paddingHorizontal: 30,
    },
    shareButtonText: {
        color: '#888',
        fontSize: 14,
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
});

export default MatchResultScreen;
