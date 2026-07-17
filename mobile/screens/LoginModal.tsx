import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Modal,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Text, Card, Button, Snackbar } from 'react-native-paper';
import { useDispatch } from 'react-redux';
import { useSigninMutation } from './redux/auth.api';
import { setCredentials } from './redux/authSlice';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';

interface LoginModalProps {
  visible: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const LoginModal = ({ visible, onClose, onLoginSuccess }: LoginModalProps) => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const [signin, { isLoading }] = useSigninMutation();

  const handleLogin = async () => {
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      setToastVisible(true);
      return;
    }

    try {
      const response = await signin({ email, password }).unwrap();

      // Save credentials in Redux + AsyncStorage
      // Note: Response structure is { message, result: { email, password } }
      // We'll generate a dummy token or use cookie auth
      const token = response.token || 'authenticated_session_token';

      dispatch(setCredentials({ token, email }));

      setEmail('');
      setPassword('');
      onLoginSuccess();
      onClose();
    } catch (err: any) {
      const msg = err?.data?.message || err?.error || err?.message || 'Login failed. Please check credentials.';
      setErrorMsg(typeof msg === 'string' ? msg : JSON.stringify(msg));
      setToastVisible(true);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardContainer}
        >
          <Card style={styles.card}>
            <LinearGradient colors={['#E9D5FF', '#C7D2FE']} style={styles.cardHeader}>
              <View style={styles.headerRow}>
                <Text style={styles.headerTitle}>🌸 Queen Acccess </Text>
                <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                  <Ionicons name="close" size={22} color="#1E1B4B" />
                </TouchableOpacity>
              </View>
            </LinearGradient>

            <Card.Content style={styles.cardContent}>
              <Text style={styles.subtitle}>
                Unlock admin privileges to manage your journeys and locations.
              </Text>

              {/* Email Input */}
              <View style={styles.inputContainer}>
                <Ionicons name="mail-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
                <TextInput
                  placeholder="Admin Email"
                  placeholderTextColor="#94A3B8"
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>

              {/* Password Input */}
              <View style={styles.inputContainer}>
                <Ionicons name="lock-closed-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
                <TextInput
                  placeholder="Password"
                  placeholderTextColor="#94A3B8"
                  style={styles.input}
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color="#94A3B8"
                  />
                </TouchableOpacity>
              </View>

              {/* Login Button */}
              <TouchableOpacity
                onPress={handleLogin}
                activeOpacity={0.9}
                style={styles.loginBtn}
                disabled={isLoading}
              >
                <LinearGradient colors={['#818CF8', '#6366F1']} style={styles.loginGradient}>
                  {isLoading ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <Text style={styles.loginText}>Sign In</Text>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </Card.Content>
          </Card>
        </KeyboardAvoidingView>
      </View>

      <Snackbar
        visible={toastVisible}
        onDismiss={() => setToastVisible(false)}
        duration={3000}
        style={styles.snackbar}
      >
        {errorMsg}
      </Snackbar>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(30, 27, 75, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  keyboardContainer: {
    width: '100%',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 30,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 20,
  },
  cardHeader: {
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E1B4B',
  },
  closeBtn: {
    padding: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 15,
  },
  cardContent: {
    padding: 20,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
    lineHeight: 20,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 18,
    paddingHorizontal: 16,
    height: 52,
    marginBottom: 16,
    backgroundColor: '#F8F7FC',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#1E1B4B',
    fontSize: 15,
  },
  loginBtn: {
    borderRadius: 18,
    overflow: 'hidden',
    marginTop: 8,
    elevation: 3,
  },
  loginGradient: {
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  snackbar: {
    backgroundColor: '#EF4444',
    borderRadius: 15,
  },
});
