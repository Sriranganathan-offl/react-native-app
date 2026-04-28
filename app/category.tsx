import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView,
  Dimensions,
  SafeAreaView
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  { id: '0', name: 'Nearby', icon: 'location-outline', colors: ['#0ea5e9', '#2dd4bf'] },
  { id: '1', name: 'General', icon: 'chatbubbles-outline', colors: ['#6366f1', '#a855f7'] },
  { id: '2', name: 'Gaming', icon: 'game-controller-outline', colors: ['#f43f5e', '#fb923c'] },
  { id: '3', name: 'Music', icon: 'musical-notes-outline', colors: ['#06b6d4', '#3b82f6'] },
  { id: '4', name: 'Tech', icon: 'code-slash-outline', colors: ['#10b981', '#3b82f6'] },
  { id: '5', name: 'Love', icon: 'heart-outline', colors: ['#ec4899', '#f43f5e'] },
];

export default function CategoryScreen() {
  const router = useRouter();

  const handleCategorySelect = (category: string) => {
    router.push({
      pathname: '/calling',
      params: { category }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Pick a Category</Text>
        <Text style={styles.subtitle}>Who do you want to talk to today?</Text>
      </View>

      <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
        {CATEGORIES.map((cat, index) => (
          <Animated.View 
            key={cat.id}
            entering={FadeInRight.delay(index * 100).duration(500)}
          >
            <TouchableOpacity 
              activeOpacity={0.9}
              onPress={() => handleCategorySelect(cat.name)}
              style={styles.cardWrapper}
            >
              <LinearGradient
                colors={cat.colors as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}
              >
                <Ionicons name={cat.icon as any} size={32} color="#fff" />
                <Text style={styles.cardText}>{cat.name}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{Math.floor(Math.random() * 100) + 10} online</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.randomButton} onPress={() => handleCategorySelect('Random')}>
        <LinearGradient
          colors={['#1e293b', '#0f172a']}
          style={styles.randomGradient}
        >
          <Ionicons name="shuffle" size={24} color="#38bdf8" />
          <Text style={styles.randomText}>Quick Random Match</Text>
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  header: {
    padding: 30,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#f8fafc',
  },
  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    marginTop: 5,
  },
  grid: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 100,
  },
  cardWrapper: {
    width: (width - 60) / 2,
    marginBottom: 20,
  },
  card: {
    height: 160,
    borderRadius: 24,
    padding: 20,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  cardText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  badge: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  badgeText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
    fontWeight: '600',
  },
  randomButton: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },
  randomGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.3)',
  },
  randomText: {
    color: '#38bdf8',
    fontSize: 16,
    fontWeight: '600',
  },
});
