import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/theme';

const SplashScreen = ({ navigation }) => {
  const pulseAnim1 = useRef(new Animated.Value(1)).current;
  const pulseAnim2 = useRef(new Animated.Value(1)).current;
  const pulseAnim3 = useRef(new Animated.Value(1)).current;
  const opacityAnim1 = useRef(new Animated.Value(0.2)).current;
  const opacityAnim2 = useRef(new Animated.Value(0.1)).current;
  const opacityAnim3 = useRef(new Animated.Value(0.05)).current;

  useEffect(() => {
    const createPulse = (anim, opacity, delay) => {
      return Animated.loop(
        Animated.parallel([
          Animated.timing(anim, {
            toValue: 3,
            duration: 1500,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
            delay: delay
          }),
          Animated.timing(opacity, {
            toValue: 0,
            duration: 1500,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
            delay: delay
          })
        ])
      );
    };

    Animated.parallel([
      createPulse(pulseAnim1, opacityAnim1, 0),
      createPulse(pulseAnim2, opacityAnim2, 500),
      createPulse(pulseAnim3, opacityAnim3, 1000)
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('RoleSelection');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.centerContent}>
        <Animated.View style={[styles.pulse, { transform: [{ scale: pulseAnim1 }], opacity: opacityAnim1 }]} />
        <Animated.View style={[styles.pulse, { transform: [{ scale: pulseAnim2 }], opacity: opacityAnim2 }]} />
        <Animated.View style={[styles.pulse, { transform: [{ scale: pulseAnim3 }], opacity: opacityAnim3 }]} />
        <View style={styles.iconContainer}>
          <Ionicons name="medical" size={72} color={colors.accent} />
        </View>
      </View>
      
      <Text style={styles.appName}>HealthPulse</Text>
      <Text style={styles.subtitle}>Tamil Nadu Public Health Network</Text>
      <View style={styles.line} />
      <Text style={styles.poweredBy}>Powered by NHM Tamil Nadu</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    height: 150,
    width: 150,
  },
  pulse: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.accent,
  },
  iconContainer: {
    zIndex: 10,
    backgroundColor: colors.navy,
    borderRadius: 50,
    padding: 10,
  },
  appName: {
    color: colors.white,
    fontSize: 30,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  subtitle: {
    color: colors.background,
    fontSize: 13,
    marginTop: 5,
  },
  line: {
    height: 1,
    width: 60,
    backgroundColor: colors.accent,
    marginVertical: 16,
  },
  poweredBy: {
    color: '#90cfd8',
    fontSize: 11,
  }
});

export default SplashScreen;
