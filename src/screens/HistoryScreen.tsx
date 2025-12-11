import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Platform, Dimensions } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

type RootStackParamList = {
    Home: undefined;
    Loading: { imageUri: string };
    Result: { imageUri: string; auraColor: string; energyAnimal: string; vibeComment: string };
    Match: undefined;
    MatchResult: { imageUri1: string; imageUri2: string; score: number; comment: string };
    History: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'History'>;

interface HistoryItem {
    date: string;
    color: string;
    animal: string;
}

const { width } = Dimensions.get('window');

const HistoryScreen: React.FC<Props> = ({ navigation }) => {
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [dominantColor, setDominantColor] = useState<string | null>(null);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const data = await AsyncStorage.getItem('aura_history');
                if (data) {
                    const parsedData: HistoryItem[] = JSON.parse(data);
                    setHistory(parsedData);
                    calculateDominantColor(parsedData);
                }
            } catch (error) {
                console.error("Failed to load history", error);
            }
        };

        fetchHistory();
    }, []);

    const calculateDominantColor = (data: HistoryItem[]) => {
        if (data.length === 0) return;

        const colorCounts: { [key: string]: number } = {};
        data.forEach(item => {
            colorCounts[item.color] = (colorCounts[item.color] || 0) + 1;
        });

        let maxCount = 0;
        let domColor = null;
        for (const color in colorCounts) {
            if (colorCounts[color] > maxCount) {
                maxCount = colorCounts[color];
                domColor = color;
            }
        }
        setDominantColor(domColor);
    };

    // Generate days for current month
    const getDaysInMonth = () => {
        const date = new Date();
        const year = date.getFullYear();
        const month = date.getMonth();
        const days = new Date(year, month + 1, 0).getDate();
        return Array.from({ length: days }, (_, i) => i + 1);
    };

    const days = getDaysInMonth();
    const currentMonthName = new Date().toLocaleString('tr-TR', { month: 'long' });

    const getDayColor = (day: number) => {
        const date = new Date();
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const dateString = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;

        const entry = history.find(h => h.date === dateString);
        return entry ? entry.color : 'rgba(255,255,255,0.05)';
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            <View style={styles.header}>
                <Text style={styles.title}>aura takvimi.</Text>
                <Text style={styles.subtitle}>{currentMonthName}</Text>
            </View>

            <View style={styles.gridContainer}>
                {days.map(day => (
                    <View key={day} style={[styles.dayCell, { backgroundColor: getDayColor(day) }]}>
                        <Text style={styles.dayText}>{day}</Text>
                    </View>
                ))}
            </View>

            <View style={styles.statsContainer}>
                <Text style={styles.statsTitle}>Bu Ayki Baskın Rengin</Text>
                {dominantColor ? (
                    <View style={[styles.colorCircle, { backgroundColor: dominantColor }]} />
                ) : (
                    <Text style={styles.noDataText}>Henüz yeterli veri yok.</Text>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
        paddingTop: 80,
        paddingHorizontal: 20,
    },
    header: {
        marginBottom: 40,
    },
    title: {
        fontSize: 32,
        color: '#E0E0E0',
        fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
        letterSpacing: 1,
    },
    subtitle: {
        fontSize: 18,
        color: '#888',
        marginTop: 5,
        textTransform: 'capitalize',
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        justifyContent: 'center',
    },
    dayCell: {
        width: (width - 80) / 7,
        height: (width - 80) / 7,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dayText: {
        color: 'rgba(255,255,255,0.3)',
        fontSize: 10,
    },
    statsContainer: {
        marginTop: 60,
        alignItems: 'center',
    },
    statsTitle: {
        color: '#888',
        fontSize: 14,
        marginBottom: 20,
        letterSpacing: 1,
    },
    colorCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    noDataText: {
        color: '#555',
        fontStyle: 'italic',
    },
});

export default HistoryScreen;
