import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

type Props = {
  navigation: any;
};

export default function SplashScreen({ navigation }: Props) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a56db" />

      <Animated.View
        style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        {/* Car + Money SVG Illustration (replaced with styled View) */}
        <View style={styles.illustrationWrapper}>
          <View style={styles.carBody}>
            <View style={styles.carTop} />
            <View style={styles.carWindow} />
            <View style={styles.wheelLeft} />
            <View style={styles.wheelRight} />
          </View>
          <View style={styles.moneyBadge}>
            <Text style={styles.moneyText}>฿</Text>
          </View>
          <View style={[styles.moneyBadge, styles.moneyBadge2]}>
            <Text style={styles.moneyText2}>$</Text>
          </View>
        </View>

        <Text style={styles.title}>Smart Auto Loan</Text>
        <Text style={styles.subtitle}>วางแผนออกรถด้วยมือโปร</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Input')}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>เริ่มต้นใช้งาน →</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Bottom Nav Bar */}
      <View style={styles.navBar}>
        <View style={[styles.navItem, styles.navItemActive]}>
          <Text style={styles.navIconActive}>⌂</Text>
          <Text style={[styles.navLabel, styles.navLabelActive]}>หน้าหลัก</Text>
        </View>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Input')}
        >
          <Text style={styles.navIcon}>⊞</Text>
          <Text style={styles.navLabel}>คำนวณ</Text>
        </TouchableOpacity>
        <View style={styles.navItem}>
          <Text style={styles.navIcon}>◉</Text>
          <Text style={styles.navLabel}>โปรไฟล์</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a56db',
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingBottom: 20,
  },
  illustrationWrapper: {
    width: 160,
    height: 130,
    marginBottom: 28,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  carBody: {
    width: 130,
    height: 55,
    backgroundColor: '#FF008E',
    borderRadius: 10,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  carTop: {
    position: 'absolute',
    top: -28,
    width: 80,
    height: 32,
    backgroundColor: '#FF008E',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  carWindow: {
    position: 'absolute',
    top: -22,
    width: 68,
    height: 24,
    backgroundColor: '#90cdf4',
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    opacity: 0.85,
  },
  wheelLeft: {
    position: 'absolute',
    bottom: -12,
    left: 14,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#2d3748',
    borderWidth: 4,
    borderColor: '#e2e8f0',
  },
  wheelRight: {
    position: 'absolute',
    bottom: -12,
    right: 14,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#2d3748',
    borderWidth: 4,
    borderColor: '#e2e8f0',
  },
  moneyBadge: {
    position: 'absolute',
    top: 0,
    right: 10,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#48bb78',
    alignItems: 'center',
    justifyContent: 'center',
  },
  moneyBadge2: {
    top: -10,
    right: -6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#f6ad55',
  },
  moneyText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 15,
  },
  moneyText2: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 0.5,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
    marginBottom: 36,
  },
  button: {
    backgroundColor: '#ffffff',
    borderRadius: 28,
    paddingVertical: 14,
    paddingHorizontal: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: '#1a56db',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e8ecf4',
    paddingVertical: 10,
    paddingBottom: 16,
  },
  navItem: {
    alignItems: 'center',
    gap: 3,
    flex: 1,
  },
  navItemActive: {},
  navIcon: {
    fontSize: 20,
    color: '#aaaaaa',
  },
  navIconActive: {
    fontSize: 20,
    color: '#1a56db',
  },
  navLabel: {
    fontSize: 10,
    color: '#aaaaaa',
    marginTop: 2,
  },
  navLabelActive: {
    color: '#1a56db',
    fontWeight: '600',
  },
});