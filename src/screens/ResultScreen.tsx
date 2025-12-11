import React, { useRef, useEffect } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Alert, ScrollView, Dimensions, Platform } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import ViewShot, { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import AsyncStorage from '@react-native-async-storage/async-storage';

type RootStackParamList = {
    Home: undefined;
    Loading: { imageUri: string };
    Result: { imageUri: string; auraColor: string; energyAnimal: string; vibeComment: string };
    Match: undefined;
    MatchResult: { imageUri1: string; imageUri2: string; score: number; comment: string };
    History: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'Result'>;

const { width } = Dimensions.get('window');

const ResultScreen: React.FC<Props> = ({ route }) => {
    const { imageUri, auraColor, energyAnimal, vibeComment } = route.params;
    const viewShotRef = useRef<View>(null);

    useEffect(() => {
        const saveResult = async () => {
            try {
                const today = new Date().toISOString().split('T')[0];
                const newEntry = { date: today, color: auraColor, animal: energyAnimal };

                const existingData = await AsyncStorage.getItem('aura_history');
                const history = existingData ? JSON.parse(existingData) : [];

                // Filter out existing entry for today to update it, or just append.
                // Let's keep one entry per day for simplicity in this version.
                const filteredHistory = history.filter((item: any) => item.date !== today);
                filteredHistory.push(newEntry);

                await AsyncStorage.setItem('aura_history', JSON.stringify(filteredHistory));
            } catch (error) {
                console.error("Failed to save history", error);
            }
        };

        saveResult();
    }, [auraColor, energyAnimal]);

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
            console.error("Snapshot failed", error);
            Alert.alert("Hata", "Ekran görüntüsü alınamadı.");
        }
    };

    const currentDate = new Date().toLocaleDateString('tr-TR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <ViewShot ref={viewShotRef} style={[styles.polaroidContainer, { backgroundColor: auraColor }]} options={{ format: "png", quality: 1 }}>

                    <View style={styles.polaroidCard}>
                        {/* Photo Area */}
                        <View style={styles.photoFrame}>
                            <Image source={{ uri: imageUri }} style={styles.userImage} />
                        </View>

                        {/* Text Area */}
                        <View style={styles.textArea}>
                            <Text style={styles.animalTitle}>{energyAnimal}</Text>
                            <Text style={styles.commentText}>{vibeComment}</Text>

                            <View style={styles.footerRow}>
                                <Text style={styles.dateText}>{currentDate}</Text>
                                <Text style={styles.brandText}>vibe check.</Text>
                            </View>
                        </View>
                    </View>

                </ViewShot>
            </ScrollView>

            <View style={styles.actionFooter}>
                <TouchableOpacity onPress={shareResult} activeOpacity={0.8} style={styles.shareButton}>
                    <Text style={styles.shareButtonText}>Paylaş</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212', // Matte Anthracite
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 40,
    },
    polaroidContainer: {
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    polaroidCard: {
        backgroundColor: '#FDFDFD', // Off-white paper
        padding: 15,
        paddingBottom: 25,
        width: width * 0.8,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 5,
    },
    photoFrame: {
        width: '100%',
        aspectRatio: 1, // Square
        backgroundColor: '#eee',
        marginBottom: 20,
        overflow: 'hidden',
    },
    userImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    textArea: {
        paddingHorizontal: 5,
    },
    animalTitle: {
        fontSize: 24,
        color: '#121212',
        fontFamily: Platform.OS === 'ios' ? 'Times New Roman' : 'serif',
        fontWeight: '500',
        marginBottom: 8,
        letterSpacing: 0.5,
    },
    commentText: {
        fontSize: 14,
        color: '#555',
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace', // Typewriter feel
        lineHeight: 20,
        marginBottom: 25,
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingTop: 10,
    },
    dateText: {
        fontSize: 10,
        color: '#999',
        letterSpacing: 1,
    },
    brandText: {
        fontSize: 10,
        color: '#999',
        fontStyle: 'italic',
    },
    actionFooter: {
        padding: 20,
        paddingBottom: 50,
        alignItems: 'center',
    },
    shareButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
    },
    shareButtonText: {
        color: '#E0E0E0',
        fontSize: 14,
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
});

export default ResultScreen;
