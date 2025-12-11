import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Alert, Platform } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as ImagePicker from 'expo-image-picker';
import { StatusBar } from 'expo-status-bar';

type RootStackParamList = {
    Home: undefined;
    Loading: { imageUri: string };
    Result: { imageUri: string; auraColor: string; energyAnimal: string; vibeComment: string };
    Match: undefined;
    MatchResult: { imageUri1: string; imageUri2: string; score: number; comment: string };
};

type MatchScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Match'>;

interface Props {
    navigation: MatchScreenNavigationProp;
}

const MatchScreen: React.FC<Props> = ({ navigation }) => {
    const [image1, setImage1] = useState<string | null>(null);
    const [image2, setImage2] = useState<string | null>(null);

    const pickImage = async (setImage: (uri: string) => void) => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1],
                quality: 1,
            });

            if (!result.canceled && result.assets && result.assets.length > 0) {
                setImage(result.assets[0].uri);
            }
        } catch (error) {
            Alert.alert("Hata", "Fotoğraf seçilirken bir sorun oluştu.");
        }
    };

    const analyzeMatch = () => {
        if (image1 && image2) {
            // Navigate to result directly for now, or add a loading state if desired.
            // The prompt asked for mock data logic in MatchResultScreen, but usually we pass data or generate it there.
            // Let's generate it here or in the result screen. The prompt says "Mock Data Mantığı: 3 saniye bekleme süresinden sonra..." in MatchResultScreen.
            // So we'll navigate to MatchResultScreen and let it handle the loading/generation or pass a "loading" param?
            // Actually, standard practice is a Loading screen or handling it in useEffect of Result.
            // Given the prompt structure for "MatchResultScreen: Mock Data Mantığı...", I will implement the generation logic INSIDE MatchResultScreen
            // But wait, if MatchResultScreen shows the result immediately, where is the 3s wait?
            // Maybe I should reuse LoadingScreen or create a specific loading state in MatchResultScreen?
            // The prompt says "3 saniye bekleme süresinden sonra rastgele bir matchScore... üret".
            // This implies the MatchResultScreen handles the waiting.

            // However, passing "undefined" score first might be tricky if types require it.
            // Let's generate the score HERE and pass it, but simulate the wait in the next screen?
            // OR better: Create a temporary loading state IN MatchResultScreen.
            // Let's pass the images and let MatchResultScreen do the work.

            // Wait, the prompt says for MatchResultScreen: "Mock Data Mantığı: 3 saniye bekleme süresinden sonra..."
            // I will implement a local loading state in MatchResultScreen.

            navigation.navigate('MatchResult', {
                imageUri1: image1,
                imageUri2: image2,
                score: 0, // Placeholder, will be recalculated/ignored by the screen logic
                comment: "" // Placeholder
            });
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            <View style={styles.header}>
                <Text style={styles.title}>vibe match.</Text>
                <Text style={styles.subtitle}>uyumunuzu test edin.</Text>
            </View>

            <View style={styles.framesContainer}>
                <TouchableOpacity style={styles.frame} onPress={() => pickImage(setImage1)} activeOpacity={0.8}>
                    {image1 ? (
                        <Image source={{ uri: image1 }} style={styles.image} />
                    ) : (
                        <View style={styles.placeholder}>
                            <Text style={styles.placeholderText}>Sen</Text>
                            <Text style={styles.plusIcon}>+</Text>
                        </View>
                    )}
                </TouchableOpacity>

                <TouchableOpacity style={styles.frame} onPress={() => pickImage(setImage2)} activeOpacity={0.8}>
                    {image2 ? (
                        <Image source={{ uri: image2 }} style={styles.image} />
                    ) : (
                        <View style={styles.placeholder}>
                            <Text style={styles.placeholderText}>O</Text>
                            <Text style={styles.plusIcon}>+</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </View>

            <View style={styles.footer}>
                {image1 && image2 && (
                    <TouchableOpacity style={styles.analyzeButton} onPress={analyzeMatch} activeOpacity={0.8}>
                        <Text style={styles.analyzeButtonText}>Uyumu Analiz Et</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
        alignItems: 'center',
        justifyContent: 'center',
    },
    header: {
        position: 'absolute',
        top: 80,
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        color: '#E0E0E0',
        fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
        letterSpacing: 1,
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 14,
        color: '#888',
        fontStyle: 'italic',
        letterSpacing: 1,
    },
    framesContainer: {
        flexDirection: 'row',
        gap: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    frame: {
        width: 140,
        height: 180,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        borderRadius: 10,
        overflow: 'hidden',
        backgroundColor: 'rgba(255,255,255,0.03)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    placeholder: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    placeholderText: {
        color: '#888',
        fontSize: 14,
        marginBottom: 10,
    },
    plusIcon: {
        color: '#E0E0E0',
        fontSize: 24,
        fontWeight: '300',
    },
    footer: {
        position: 'absolute',
        bottom: 80,
        width: '100%',
        alignItems: 'center',
    },
    analyzeButton: {
        backgroundColor: '#E0E0E0',
        paddingVertical: 16,
        paddingHorizontal: 40,
        borderRadius: 100,
    },
    analyzeButtonText: {
        color: '#121212',
        fontSize: 16,
        fontWeight: '500',
        letterSpacing: 1,
    },
});

export default MatchScreen;
