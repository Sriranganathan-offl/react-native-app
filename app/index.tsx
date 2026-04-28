import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform,
  Dimensions,
  Alert,
  ActivityIndicator
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, Layout } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import AnimatedBackground from '@/components/AnimatedBackground';
import DateTimePicker from '@react-native-community/datetimepicker';

const { width } = Dimensions.get('window');

type Step = 'details' | 'otp';

export default function LoginScreen() {
  const router = useRouter();
  
  // Form States
  const [step, setStep] = useState<Step>('details');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [otp, setOtp] = useState('');
  
  // UI States
  const [loading, setLoading] = useState(false);
  const [sentOtp, setSentOtp] = useState('1234'); // Mock OTP for testing

  const validateDetails = () => {
    // Name validation: Starts with capital
    const nameRegex = /^[A-Z][a-zA-Z\s]*$/;
    if (!nameRegex.test(name)) {
      Alert.alert('Invalid Name', 'Name must start with a capital letter.');
      return false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return false;
    }

    // Age validation (18+)
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
    
    if (age < 18) {
      Alert.alert('Age Restriction', 'You must be 18 or older to use this app.');
      return false;
    }

    return true;
  };

  const handleSendOtp = () => {
    if (validateDetails()) {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        setLoading(false);
        const mockOtp = Math.floor(1000 + Math.random() * 9000).toString();
        setSentOtp(mockOtp);
        setStep('otp');
        Alert.alert('OTP Sent', `For testing, your OTP is: ${mockOtp}`);
      }, 1500);
    }
  };

  const handleVerifyOtp = () => {
    if (otp === sentOtp) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        // Admin Access Check
        if (email.toLowerCase() === 'admin@echoconnect.com') {
          router.push('/admin');
        } else {
          router.push('/category');
        }
      }, 1000);
    } else {
      Alert.alert('Wrong OTP', 'The OTP you entered is incorrect. Resending a new OTP...', [
        { text: 'OK', onPress: () => handleSendOtp() }
      ]);
      setOtp('');
    }
  };

  const onChangeDate = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || dob;
    setShowDatePicker(Platform.OS === 'ios');
    setDob(currentDate);
  };

  return (
    <View style={styles.container}>
      <AnimatedBackground />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        <Animated.View 
          entering={FadeInDown.delay(200).duration(800)}
          style={styles.header}
        >
          <View style={styles.iconContainer}>
            <Ionicons name="mic-outline" size={50} color="#38bdf8" />
          </View>
          <Text style={styles.title}>EchoConnect</Text>
          <Text style={styles.subtitle}>
            {step === 'details' ? 'Create your profile' : 'Verify your email'}
          </Text>
        </Animated.View>

        <Animated.View layout={Layout.springify()} style={styles.formCard}>
          {step === 'details' ? (
            <View>
              {/* Name Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Full Name</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="person-outline" size={20} color="#94a3b8" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="E.g. John Doe"
                    placeholderTextColor="#64748b"
                    value={name}
                    onChangeText={setName}
                  />
                </View>
              </View>

              {/* Email Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email Address</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="mail-outline" size={20} color="#94a3b8" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="john@example.com"
                    placeholderTextColor="#64748b"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                  />
                </View>
              </View>

              {/* DOB Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Date of Birth</Text>
                <TouchableOpacity 
                  style={styles.inputContainer} 
                  onPress={() => setShowDatePicker(true)}
                >
                  <Ionicons name="calendar-outline" size={20} color="#94a3b8" style={styles.inputIcon} />
                  <Text style={[styles.input, { paddingTop: 18, color: dob ? '#f8fafc' : '#64748b' }]}>
                    {dob.toLocaleDateString()}
                  </Text>
                </TouchableOpacity>
                {showDatePicker && (
                  <DateTimePicker
                    value={dob}
                    mode="date"
                    display="default"
                    onChange={onChangeDate}
                    maximumDate={new Date()}
                  />
                )}
              </View>

              <TouchableOpacity 
                style={styles.button}
                onPress={handleSendOtp}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <>
                    <Text style={styles.buttonText}>Send OTP</Text>
                    <Ionicons name="chevron-forward" size={20} color="#fff" />
                  </>
                )}
              </TouchableOpacity>
            </View>
          ) : (
            <View>
              <Text style={styles.otpInfo}>
                We've sent a 4-digit code to {email}
              </Text>
              
              <View style={styles.inputGroup}>
                <View style={[styles.inputContainer, { justifyContent: 'center' }]}>
                  <TextInput
                    style={[styles.input, styles.otpInput]}
                    placeholder="0000"
                    placeholderTextColor="#64748b"
                    keyboardType="number-pad"
                    maxLength={4}
                    value={otp}
                    onChangeText={setOtp}
                    autoFocus
                  />
                </View>
              </View>

              <TouchableOpacity 
                style={styles.button}
                onPress={handleVerifyOtp}
                disabled={loading || otp.length < 4}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Verify & Login</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.resendButton}
                onPress={() => setStep('details')}
              >
                <Text style={styles.resendText}>Edit Email Address</Text>
              </TouchableOpacity>
            </View>
          )}
        </Animated.View>

        <TouchableOpacity 
          style={styles.adminLoginLink}
          onPress={() => router.push('/admin-login')}
        >
          <Text style={styles.adminLoginText}>Login as Administrator</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Secured by 256-bit encryption
        </Text>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.2)',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#f8fafc',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 15,
    color: '#94a3b8',
    marginTop: 8,
    textAlign: 'center',
  },
  formCard: {
    backgroundColor: 'rgba(30, 41, 59, 0.7)',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    color: '#94a3b8',
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '600',
    marginLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    borderRadius: 16,
    paddingHorizontal: 15,
    height: 56,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: '#f8fafc',
    fontSize: 16,
  },
  otpInput: {
    textAlign: 'center',
    fontSize: 32,
    letterSpacing: 15,
    fontWeight: 'bold',
  },
  otpInfo: {
    color: '#94a3b8',
    textAlign: 'center',
    marginBottom: 25,
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#0ea5e9',
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  resendButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  resendText: {
    color: '#38bdf8',
    fontSize: 14,
    fontWeight: '600',
  },
  adminLoginLink: {
    marginTop: 25,
    alignSelf: 'center',
    padding: 10,
  },
  adminLoginText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  footer: {
    marginTop: 30,
    color: '#475569',
    textAlign: 'center',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
