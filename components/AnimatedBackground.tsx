import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  Easing 
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const FloatingCircle = ({ size, color, duration, startPos }: any) => {
  const translateY = useSharedValue(startPos.y);
  const translateX = useSharedValue(startPos.x);
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    translateY.value = withRepeat(
      withTiming(translateY.value - 100, { duration, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
    translateX.value = withRepeat(
      withTiming(translateX.value + 50, { duration: duration * 1.2, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
    opacity.value = withRepeat(
      withTiming(0.6, { duration: 2000 }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { translateX: translateX.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View 
      style={[
        styles.circle, 
        { width: size, height: size, borderRadius: size / 2, backgroundColor: color },
        animatedStyle
      ]} 
    />
  );
};

export default function AnimatedBackground() {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0f172a', '#1e293b', '#0f172a']}
        style={StyleSheet.absoluteFill}
      />
      <FloatingCircle 
        size={200} 
        color="rgba(56, 189, 248, 0.2)" 
        duration={4000} 
        startPos={{ x: -50, y: height * 0.2 }} 
      />
      <FloatingCircle 
        size={150} 
        color="rgba(192, 38, 211, 0.15)" 
        duration={5000} 
        startPos={{ x: width * 0.6, y: height * 0.7 }} 
      />
      <FloatingCircle 
        size={100} 
        color="rgba(20, 184, 166, 0.15)" 
        duration={6000} 
        startPos={{ x: width * 0.2, y: height * 0.5 }} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  circle: {
    position: 'absolute',
  },
});
