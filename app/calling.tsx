import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TouchableOpacity, 
  Dimensions,
  SafeAreaView,
  Alert
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withDelay,
  Easing,
  FadeIn
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import * as Location from 'expo-location';

const { width, height } = Dimensions.get('window');

const Ripple = ({ delay }: { delay: number }) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.5);

  useEffect(() => {
    scale.value = withDelay(
      delay,
      withRepeat(
        withTiming(4, { duration: 3000, easing: Easing.out(Easing.quad) }),
        -1,
        false
      )
    );
    opacity.value = withDelay(
      delay,
      withRepeat(
        withTiming(0, { duration: 3000, easing: Easing.out(Easing.quad) }),
        -1,
        false
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return <Animated.View style={[styles.ripple, animatedStyle]} />;
};

export default function CallingScreen() {
  const router = useRouter();
  const { category } = useLocalSearchParams();
  const [status, setStatus] = useState('Searching...');
  const [isConnected, setIsConnected] = useState(false);
  const [timer, setTimer] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);

  const startMatching = async () => {
    setIsConnected(false);
    setTimer(0);
    
    if (category === 'Nearby') {
      setStatus('Getting Location...');
      let { status: locStatus } = await Location.requestForegroundPermissionsAsync();
      if (locStatus !== 'granted') {
        setStatus('Location Denied');
        Alert.alert('Permission Denied', 'Please allow location access to find nearby users.');
        return;
      }
      
      setStatus('Finding Nearby...');
      let location = await Location.getCurrentPositionAsync({});
    } else {
      setStatus('Searching...');
    }

    // Simulate finding someone after a delay
    const matchTimer = setTimeout(() => {
      setStatus('Connected!');
      setIsConnected(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }, 5000);

    return () => clearTimeout(matchTimer);
  };

  useEffect(() => {
    let interval: any;
    if (isConnected) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isConnected]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleHangup = () => {
    router.back();
  };

  const handleSwitch = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    startMatching();
  };

  useEffect(() => {
    startMatching();
  }, [category]);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#0f172a', '#1e293b']}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.header}>
        <Text style={styles.categoryLabel}>{category}</Text>
        <Text style={styles.statusLabel}>{status}</Text>
      </View>

      <View style={styles.avatarContainer}>
        {!isConnected ? (
          <>
            <Ripple delay={0} />
            <Ripple delay={1000} />
            <Ripple delay={2000} />
            <View style={styles.avatarMain}>
              <Ionicons name="mic" size={40} color="#38bdf8" />
            </View>
          </>
        ) : (
          <Animated.View entering={FadeIn.duration(800)} style={styles.connectedAvatar}>
            <View style={styles.avatarLarge}>
              <Ionicons name="person" size={80} color="#94a3b8" />
            </View>
            <Text style={styles.timer}>{formatTime(timer)}</Text>
            <Text style={styles.recordingText}>
              <Ionicons name="radio-button-on" size={14} color="#ef4444" /> Call is being recorded for moderation
            </Text>
          </Animated.View>
        )}
      </View>

      <View style={styles.controls}>
        <View style={styles.sideControls}>
          <TouchableOpacity 
            style={[styles.iconButton, isMuted && styles.activeButton]} 
            onPress={() => {
              setIsMuted(!isMuted);
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }}
          >
            <Ionicons name={isMuted ? "mic-off" : "mic"} size={24} color={isMuted ? "#fff" : "rgba(255,255,255,0.7)"} />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.iconButton, styles.switchButton]} 
            onPress={handleSwitch}
          >
            <Ionicons name="shuffle" size={24} color="#38bdf8" />
            <Text style={styles.switchLabel}>Switch</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.iconButton, isSpeakerOn && styles.activeButton]} 
            onPress={() => {
              setIsSpeakerOn(!isSpeakerOn);
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }}
          >
            <Ionicons name={isSpeakerOn ? "volume-high" : "volume-medium"} size={24} color={isSpeakerOn ? "#fff" : "rgba(255,255,255,0.7)"} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.hangupButton} 
          onPress={handleHangup}
        >
          <Ionicons name="call" size={32} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
  },
  categoryLabel: {
    fontSize: 14,
    color: '#38bdf8',
    textTransform: 'uppercase',
    letterSpacing: 2,
    fontWeight: 'bold',
  },
  statusLabel: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
    marginTop: 10,
  },
  avatarContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarMain: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.5)',
    zIndex: 10,
  },
  connectedAvatar: {
    alignItems: 'center',
  },
  avatarLarge: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 20,
  },
  ripple: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(56, 189, 248, 0.3)',
  },
  timer: {
    fontSize: 48,
    color: '#fff',
    fontWeight: '300',
    fontVariant: ['tabular-nums'],
  },
  recordingText: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  controls: {
    paddingBottom: 50,
    paddingHorizontal: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sideControls: {
    flexDirection: 'row',
    gap: 20,
  },
  iconButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeButton: {
    backgroundColor: 'rgba(56, 189, 248, 0.3)',
    borderColor: 'rgba(56, 189, 248, 0.5)',
    borderWidth: 1,
  },
  switchButton: {
    width: 80,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    flexDirection: 'column',
    gap: 2,
  },
  switchLabel: {
    color: '#38bdf8',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  hangupButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#ef4444',
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: '135deg' }],
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
});
