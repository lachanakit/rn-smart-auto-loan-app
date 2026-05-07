import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type Props = {
  navigation: any;
};

const DOWN_PAYMENT_OPTIONS = [5, 10, 15, 20];
const TERM_OPTIONS = [24, 36, 48, 60, 72];

export default function InputScreen({ navigation }: Props) {
  const [carPrice, setCarPrice] = useState('7000000');
  const [downPercent, setDownPercent] = useState(10);
  const [termMonths, setTermMonths] = useState(48);
  const [interestRate, setInterestRate] = useState('2.59');

  const handleCalculate = () => {
    const price = parseFloat(carPrice.replace(/,/g, ''));
    const rate = parseFloat(interestRate);

    if (!price || price <= 0) {
      Alert.alert('ข้อมูลไม่ครบ', 'กรุณากรอกราคารถให้ถูกต้อง');
      return;
    }
    if (!rate || rate < 0) {
      Alert.alert('ข้อมูลไม่ครบ', 'กรุณากรอกอัตราดอกเบี้ยให้ถูกต้อง');
      return;
    }

    const downAmount = price * (downPercent / 100);
    const loanAmount = price - downAmount;
    const monthlyRate = rate / 100 / 12;

    let monthly: number;
    if (monthlyRate === 0) {
      monthly = loanAmount / termMonths;
    } else {
      monthly =
        (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) /
        (Math.pow(1 + monthlyRate, termMonths) - 1);
    }

    const totalPayment = monthly * termMonths;
    const totalInterest = totalPayment - loanAmount;

    navigation.navigate('Result', {
      carPrice: price,
      downPercent,
      downAmount,
      loanAmount,
      termMonths,
      interestRate: rate,
      monthly,
      totalPayment,
      totalInterest,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a56db" />

      {/* Header with car illustration */}
      <View style={styles.header}>
        <View style={styles.carIllus}>
          <View style={styles.carBodySmall}>
            <View style={styles.carTopSmall} />
            <View style={styles.carWindowSmall} />
            <View style={styles.wheelLeftSmall} />
            <View style={styles.wheelRightSmall} />
          </View>
        </View>
        <Text style={styles.headerTitle}>คำนวณค่างวดรถ</Text>
      </View>

      {/* Form Card */}
      <ScrollView
        style={styles.formCard}
        contentContainerStyle={styles.formContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Car Price */}
        <Text style={styles.label}>ราคารถ (บาท)</Text>
        <TextInput
          style={styles.input}
          value={carPrice}
          onChangeText={setCarPrice}
          placeholder="เช่น 850000"
          placeholderTextColor="#b0b8cc"
          keyboardType="numeric"
        />

        {/* Down Payment */}
        <Text style={styles.label}>เลือกเงินดาวน์ (%)</Text>
        <View style={styles.chipGroup}>
          {DOWN_PAYMENT_OPTIONS.map((pct) => (
            <TouchableOpacity
              key={pct}
              style={[styles.chip, downPercent === pct && styles.chipActive]}
              onPress={() => setDownPercent(pct)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.chipText,
                  downPercent === pct && styles.chipTextActive,
                ]}
              >
                {pct}%
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Term */}
        <Text style={styles.label}>ระยะเวลาผ่อน (งวด)</Text>
        <View style={styles.chipGroup}>
          {TERM_OPTIONS.map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.chip, termMonths === t && styles.chipActive]}
              onPress={() => setTermMonths(t)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.chipText,
                  termMonths === t && styles.chipTextActive,
                ]}
              >
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Interest Rate */}
        <Text style={styles.label}>ดอกเบี้ย (% ต่อปี)</Text>
        <TextInput
          style={styles.input}
          value={interestRate}
          onChangeText={setInterestRate}
          placeholder="เช่น 2.59"
          placeholderTextColor="#b0b8cc"
          keyboardType="decimal-pad"
        />

        {/* Summary preview */}
        {carPrice && parseFloat(carPrice) > 0 && (
          <View style={styles.preview}>
            <Text style={styles.previewLabel}>เงินดาวน์</Text>
            <Text style={styles.previewValue}>
              {(parseFloat(carPrice.replace(/,/g, '')) * (downPercent / 100)).toLocaleString('th-TH', {
                maximumFractionDigits: 0,
              })}{' '}
              บาท
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.calcButton}
          onPress={handleCalculate}
          activeOpacity={0.88}
        >
          <Text style={styles.calcButtonText}>คำนวณค่างวด</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Nav Bar */}
      <View style={styles.navBar}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Splash')}
        >
          <Text style={styles.navIcon}>⌂</Text>
          <Text style={styles.navLabel}>หน้าหลัก</Text>
        </TouchableOpacity>
        <View style={[styles.navItem, styles.navItemActive]}>
          <Text style={styles.navIconActive}>⊞</Text>
          <Text style={[styles.navLabel, styles.navLabelActive]}>คำนวณ</Text>
        </View>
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
    backgroundColor: '#f4f6fb',
  },
  header: {
    backgroundColor: '#1a56db',
    paddingTop: 16,
    paddingBottom: 36,
    alignItems: 'center',
  },
  carIllus: {
    height: 60,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  carBodySmall: {
    width: 100,
    height: 40,
    backgroundColor: '#FF008E',
    borderRadius: 8,
    position: 'relative',
    marginTop: 22,
  },
  carTopSmall: {
    position: 'absolute',
    top: -20,
    left: 14,
    width: 72,
    height: 24,
    backgroundColor: '#FF008E',
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  carWindowSmall: {
    position: 'absolute',
    top: -16,
    left: 17,
    width: 66,
    height: 18,
    backgroundColor: '#90cdf4',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    opacity: 0.85,
  },
  wheelLeftSmall: {
    position: 'absolute',
    bottom: -9,
    left: 10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#2d3748',
    borderWidth: 3,
    borderColor: '#e2e8f0',
  },
  wheelRightSmall: {
    position: 'absolute',
    bottom: -9,
    right: 10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#2d3748',
    borderWidth: 3,
    borderColor: '#e2e8f0',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -18,
    flex: 1,
  },
  formContent: {
    padding: 20,
    paddingBottom: 32,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
    marginBottom: 6,
    marginTop: 4,
  },
  input: {
    width: '100%',
    borderWidth: 1.5,
    borderColor: '#dde2ef',
    borderRadius: 10,
    paddingVertical: 11,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#222',
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  chipGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  chip: {
    borderWidth: 1.5,
    borderColor: '#dde2ef',
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 16,
    backgroundColor: '#f4f6fb',
  },
  chipActive: {
    backgroundColor: '#1a56db',
    borderColor: '#1a56db',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#555',
  },
  chipTextActive: {
    color: '#ffffff',
    fontWeight: '700',
  },
  preview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#e8f0fe',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
  },
  previewLabel: {
    fontSize: 13,
    color: '#1a56db',
    fontWeight: '600',
  },
  previewValue: {
    fontSize: 14,
    color: '#1a56db',
    fontWeight: '700',
  },
  calcButton: {
    width: '100%',
    backgroundColor: '#1a56db',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 4,
  },
  calcButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.4,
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