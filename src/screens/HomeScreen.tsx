import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as ImagePicker from 'expo-image-picker';
import { StatusBar } from 'expo-status-bar';

type RootStackParamList = {
  Home: undefined;
  Loading: { imageUri: string };
  Result: { imageUri: string; auraColor: string; energyAnimal: string; vibeComment: string };
  Match: undefined;
  MatchResult: { imageUri1: string; imageUri2: string; score: number; comment: string };
  History: undefined;
  Profile: undefined;
};

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const MANTRAS = [
  "Evren seni duyuyor, fısıldasan bile.",
  "Bugün tesadüf diye bir şey yok.",
  "Enerjin gittiği yeri çiçeklendirir.",
  "Yıldızlar senin için hizalanıyor.",
  "İçindeki ışığı takip et.",
  "Sessizlikte cevaplar gizlidir.",
  "Bugün kendine nazik ol.",
  "Akışa güven, yol seni bulur.",
  "Sen evrenin bir parçası değil, evrenin kendisisin.",
  "Nefes al, her şey yolunda.",
  "Mucizeler, onlara inananlara gelir.",
  "Bugün senin günün, parlamaktan korkma."
];

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  // Select daily mantra based on day of year
  const today = new Date();
  const start = new Date(today.getFullYear(), 0, 0);
  const diff = (today.getTime() - start.getTime()) + ((start.getTimezoneOffset() - today.getTimezoneOffset()) * 60 * 1000);
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  const dailyMantra = MANTRAS[dayOfYear % MANTRAS.length];

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 5],
        quality: 1,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        navigation.navigate('Loading', { imageUri: result.assets[0].uri });
      }
    } catch (error) {
      Alert.alert("Hata", "Galeri açılırken bir sorun oluştu.");
    }
  };

  const openCamera = async () => {
    try {
      const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

      if (permissionResult.granted === false) {
        Alert.alert("İzin Gerekli", "Kamerayı kullanmak için izin vermelisiniz.");
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 5],
        quality: 1,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        navigation.navigate('Loading', { imageUri: result.assets[0].uri });
      }
    } catch (error) {
      Alert.alert("Hata", "Kamera açılırken bir sorun oluştu.");
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.content}>
        <TouchableOpacity style={styles.historyButton} onPress={() => navigation.navigate('History')}>
          <Text style={styles.historyButtonText}>📅</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.profileButton} onPress={() => navigation.navigate('Profile')}>
          <Text style={styles.profileButtonText}>👤</Text>
        </TouchableOpacity>

        <View style={styles.headerContainer}>
          <Text style={styles.title}>vibe check.</Text>
          <Text style={styles.subtitle}>enerjini keşfet.</Text>
          <Text style={styles.mantraText}>{dailyMantra}</Text>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.primaryButton} onPress={openCamera} activeOpacity={0.8}>
            <Text style={styles.primaryButtonText}>Kamera</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={pickImage} activeOpacity={0.8}>
            <Text style={styles.secondaryButtonText}>Galeri</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.matchButton} onPress={() => navigation.navigate('Match')} activeOpacity={0.8}>
            <Text style={styles.matchButtonText}>✨ Uyum Testi (Vibe Match)</Text>
          </TouchableOpacity>
        </View>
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
  content: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-between',
    paddingVertical: 100,
    paddingHorizontal: 40,
  },
  headerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '400', // Regular/Light
    color: '#E0E0E0', // Soft White
    letterSpacing: 1.5,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif', // Elegant serif feel
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '300',
    color: '#888', // Subtle Grey
    letterSpacing: 2,
    fontStyle: 'italic',
  },
  mantraText: {
    marginTop: 30,
    fontSize: 12,
    color: '#E0E0E0',
    fontStyle: 'italic',
    opacity: 0.7,
    textAlign: 'center',
    maxWidth: '80%',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  actionsContainer: {
    width: '100%',
    gap: 20,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#E0E0E0',
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 100, // Pill shape
    width: '100%',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#121212',
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 1,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 100,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  secondaryButtonText: {
    color: '#E0E0E0',
    fontSize: 16,
    fontWeight: '400',
    letterSpacing: 1,
  },
  matchButton: {
    marginTop: 20,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  matchButtonText: {
    color: '#E6E6FA', // Lavender
    fontSize: 14,
    fontWeight: '300',
    letterSpacing: 1,
  },
  historyButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    padding: 10,
    zIndex: 10,
  },
  historyButtonText: {
    fontSize: 24,
    opacity: 0.7,
  },
  profileButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    padding: 10,
    zIndex: 10,
  },
  profileButtonText: {
    fontSize: 24,
    opacity: 0.7,
  },
});

export default HomeScreen;
