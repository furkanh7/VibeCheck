import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing, Platform } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

type RootStackParamList = {
    Home: undefined;
    Loading: { imageUri: string };
    Result: { imageUri: string; auraColor: string; energyAnimal: string; vibeComment: string };
};

type Props = NativeStackScreenProps<RootStackParamList, 'Loading'>;

const LOADING_TEXTS = [
    "yıldızlara bakılıyor...",
    "ruh hali dinleniyor...",
    "enerji okunuyor...",
    "sessizlik dinleniyor...",
    "içsel yolculuk..."
];

const MOCK_RESULTS = [
    { color: '#E6E6FA', animal: 'The Fox', comment: 'Zeki, çevik ve her zaman tetikte.' }, // Lavender
    { color: '#F0FFF0', animal: 'The Owl', comment: 'Bilgelik sessizlikte saklıdır.' }, // Honeydew
    { color: '#FFF0F5', animal: 'The Swan', comment: 'Zarafet senin doğanda var.' }, // Lavender Blush
    { color: '#F5F5DC', animal: 'The Deer', comment: 'Nazik ruhunla dünyaya ışık saçıyorsun.' }, // Beige
    { color: '#E0FFFF', animal: 'The Dolphin', comment: 'Neşe ve oyun senin ilacın.' }, // Light Cyan
];

const LoadingScreen: React.FC<Props> = ({ navigation, route }) => {
    const { imageUri } = route.params;
    const [loadingTextIndex, setLoadingTextIndex] = useState(0);

    // Animation values
    const opacityAnim = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
        // Breathing Animation
        Animated.loop(
            Animated.sequence([
                Animated.timing(opacityAnim, {
                    toValue: 1,
                    duration: 1500,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 0.3,
                    duration: 1500,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
            ])
        ).start();

        // Text Cycle
        const textInterval = setInterval(() => {
            setLoadingTextIndex((prev) => (prev + 1) % LOADING_TEXTS.length);
        }, 2000);

        // Mock Data Delay
        const timer = setTimeout(() => {
            clearInterval(textInterval);
            const randomResult = MOCK_RESULTS[Math.floor(Math.random() * MOCK_RESULTS.length)];

            navigation.replace('Result', {
                imageUri,
                auraColor: randomResult.color,
                energyAnimal: randomResult.animal,
                vibeComment: randomResult.comment,
            });
        }, 4000);

        return () => {
            clearInterval(textInterval);
            clearTimeout(timer);
        };
    }, [navigation, imageUri]);

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            <View style={styles.centerContent}>
                <Animated.View style={[styles.breathingDot, { opacity: opacityAnim }]} />

                <Text style={styles.loadingText}>
                    {LOADING_TEXTS[loadingTextIndex]}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212', // Matte Anthracite
        justifyContent: 'center',
        alignItems: 'center',
    },
    centerContent: {
        alignItems: 'center',
        justifyContent: 'center',
        gap: 30,
    },
    breathingDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#E0E0E0', // Soft White
    },
    loadingText: {
        color: '#888', // Subtle Grey
        fontSize: 14,
        fontStyle: 'italic',
        fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
        letterSpacing: 1,
        opacity: 0.8,
    },
});

export default LoadingScreen;
