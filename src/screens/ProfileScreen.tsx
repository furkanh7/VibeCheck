import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Platform, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

type RootStackParamList = {
    Home: undefined;
    Loading: { imageUri: string };
    Result: { imageUri: string; auraColor: string; energyAnimal: string; vibeComment: string };
    Match: undefined;
    MatchResult: { imageUri1: string; imageUri2: string; score: number; comment: string };
    History: undefined;
    Profile: undefined;
};

type ProfileScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Profile'>;

interface Props {
    navigation: ProfileScreenNavigationProp;
}

const ProfileScreen: React.FC<Props> = ({ navigation }) => {
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [hapticEnabled, setHapticEnabled] = useState(true);

    const toggleNotifications = () => setNotificationsEnabled(previousState => !previousState);
    const toggleHaptic = () => setHapticEnabled(previousState => !previousState);

    const handleLogout = () => {
        Alert.alert("Çıkış Yap", "Hesabınızdan çıkış yapmak istediğinize emin misiniz?", [
            { text: "İptal", style: "cancel" },
            { text: "Çıkış Yap", style: "destructive", onPress: () => console.log("User logged out") }
        ]);
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color="#E0E0E0" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Hesabım</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* Profile Info */}
                <View style={styles.profileSection}>
                    <View style={styles.avatarContainer}>
                        <Ionicons name="person" size={40} color="#E0E0E0" />
                    </View>
                    <Text style={styles.userName}>Kozmik Gezgin</Text>
                    <Text style={styles.membershipStatus}>Free Member</Text>
                </View>

                {/* Stats */}
                <View style={styles.statsContainer}>
                    <View style={styles.statBox}>
                        <Text style={styles.statNumber}>12</Text>
                        <Text style={styles.statLabel}>Analiz</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statBox}>
                        <Text style={styles.statNumber}>4</Text>
                        <Text style={styles.statLabel}>Uyum Testi</Text>
                    </View>
                </View>

                {/* Menu Items */}
                <View style={styles.menuContainer}>
                    <Text style={styles.sectionTitle}>TERCİHLER</Text>

                    <View style={styles.menuItem}>
                        <View style={styles.menuItemLeft}>
                            <Ionicons name="notifications-outline" size={22} color="#E0E0E0" />
                            <Text style={styles.menuItemText}>Bildirimler</Text>
                        </View>
                        <Switch
                            trackColor={{ false: "#3e3e3e", true: "rgba(230, 230, 250, 0.3)" }}
                            thumbColor={notificationsEnabled ? "#E6E6FA" : "#f4f3f4"}
                            ios_backgroundColor="#3e3e3e"
                            onValueChange={toggleNotifications}
                            value={notificationsEnabled}
                        />
                    </View>

                    <View style={styles.menuItem}>
                        <View style={styles.menuItemLeft}>
                            <Ionicons name="phone-portrait-outline" size={22} color="#E0E0E0" />
                            <Text style={styles.menuItemText}>Haptic Titreşim</Text>
                        </View>
                        <Switch
                            trackColor={{ false: "#3e3e3e", true: "rgba(230, 230, 250, 0.3)" }}
                            thumbColor={hapticEnabled ? "#E6E6FA" : "#f4f3f4"}
                            ios_backgroundColor="#3e3e3e"
                            onValueChange={toggleHaptic}
                            value={hapticEnabled}
                        />
                    </View>

                    <Text style={[styles.sectionTitle, { marginTop: 30 }]}>UYGULAMA</Text>

                    <TouchableOpacity style={styles.menuItem}>
                        <View style={styles.menuItemLeft}>
                            <Ionicons name="star-outline" size={22} color="#FFD700" />
                            <Text style={[styles.menuItemText, { color: '#FFD700' }]}>Premium'a Geç ✨</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#FFD700" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <View style={styles.menuItemLeft}>
                            <Ionicons name="heart-outline" size={22} color="#E0E0E0" />
                            <Text style={styles.menuItemText}>Uygulamayı Puanla</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#555" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <View style={styles.menuItemLeft}>
                            <Ionicons name="lock-closed-outline" size={22} color="#E0E0E0" />
                            <Text style={styles.menuItemText}>Gizlilik Politikası</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#555" />
                    </TouchableOpacity>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                        <Text style={styles.logoutText}>Çıkış Yap</Text>
                    </TouchableOpacity>
                    <Text style={styles.versionText}>v1.0.0 (Beta)</Text>
                </View>

            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    backButton: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 18,
        color: '#E0E0E0',
        fontWeight: '500',
        fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    },
    scrollContent: {
        paddingBottom: 40,
    },
    profileSection: {
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 30,
    },
    avatarContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#1E1E1E',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(230, 230, 250, 0.3)', // Soft lavender border
        marginBottom: 15,
    },
    userName: {
        fontSize: 24,
        color: '#E0E0E0',
        fontWeight: '400',
        fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
        marginBottom: 5,
    },
    membershipStatus: {
        fontSize: 14,
        color: '#888',
        letterSpacing: 1,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 40,
        paddingHorizontal: 40,
    },
    statBox: {
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    statNumber: {
        fontSize: 20,
        color: '#E0E0E0',
        fontWeight: '600',
        marginBottom: 5,
    },
    statLabel: {
        fontSize: 12,
        color: '#888',
        letterSpacing: 0.5,
    },
    statDivider: {
        width: 1,
        height: 30,
        backgroundColor: '#333',
    },
    menuContainer: {
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 12,
        color: '#666',
        marginBottom: 15,
        letterSpacing: 1.5,
        fontWeight: '600',
        marginLeft: 10,
    },
    menuItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 15,
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        marginBottom: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    menuItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    menuItemText: {
        fontSize: 16,
        color: '#E0E0E0',
        fontWeight: '400',
    },
    footer: {
        marginTop: 40,
        alignItems: 'center',
        gap: 15,
    },
    logoutButton: {
        paddingVertical: 12,
        paddingHorizontal: 30,
    },
    logoutText: {
        color: '#FF6B6B', // Soft Red
        fontSize: 16,
        fontWeight: '500',
    },
    versionText: {
        color: '#444',
        fontSize: 12,
    },
});

export default ProfileScreen;
