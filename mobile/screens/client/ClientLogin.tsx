import React, { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ActivityIndicator, Alert, ImageBackground, Dimensions } from 'react-native';
import { TextInput, Checkbox } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { MotiView, MotiImage } from 'moti';
import { ClientAuthContext } from '../../contexts/ClientAuthContext';
import { clientApi } from '../../services/clientApi';
import { BlurView } from 'expo-blur';

const { width, height } = Dimensions.get('window');

const ClientLogin = ({ navigation }: any) => {
  const { login } = useContext(ClientAuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const res = await clientApi.login({ email, password });
      if (res.success && res.token && res.client) {
        await login(res.token, res.client);
        // Navigation will automatically switch to ClientHome
      } else {
        Alert.alert('Login Failed', 'Invalid credentials');
      }
    } catch (error: any) {
      const msg = error?.data?.message || error?.error || error?.message || 'Something went wrong';
      const errorMessage = typeof msg === 'string' ? msg : JSON.stringify(msg);
      Alert.alert('Login Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Background Image with slight zoom animation */}
      <MotiImage
        from={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ type: 'timing', duration: 15000, loop: true }}
        source={{ uri: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1080' }}
        style={styles.backgroundImage}
      />

      {/* Dark Gradient Overlay */}
      <LinearGradient
        colors={['rgba(0,0,0,0.3)', 'rgba(15, 23, 42, 0.9)', 'rgba(15, 23, 42, 1)']}
        style={styles.overlay}
      />

      {/* Floating Particles */}
      <MotiView
        from={{ translateY: height, opacity: 0 }}
        animate={{ translateY: -100, opacity: 0.5 }}
        transition={{ type: 'timing', duration: 10000, loop: true }}
        style={[styles.particle, { left: width * 0.2, width: 6, height: 6 }]}
      />
      <MotiView
        from={{ translateY: height, opacity: 0 }}
        animate={{ translateY: -200, opacity: 0.3 }}
        transition={{ type: 'timing', duration: 15000, loop: true, delay: 2000 }}
        style={[styles.particle, { left: width * 0.7, width: 4, height: 4 }]}
      />
      <MotiView
        from={{ translateY: height, opacity: 0 }}
        animate={{ translateY: -50, opacity: 0.6 }}
        transition={{ type: 'timing', duration: 12000, loop: true, delay: 5000 }}
        style={[styles.particle, { left: width * 0.5, width: 8, height: 8 }]}
      />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.inner}>

        <MotiView
          from={{ opacity: 0, translateY: -20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 800 }}
          style={styles.header}
        >
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={28} color="#ffffff" />
          </TouchableOpacity>
        </MotiView>

        <MotiView
          from={{ opacity: 0, translateY: 50 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'spring', delay: 300, damping: 15 }}
          style={styles.cardContainer}
        >
          <BlurView intensity={40} tint="dark" style={styles.card}>
            <Text style={styles.title}> 🐢 Welcome Back ✨</Text>
            <Text style={styles.subtitle}>Access your  🏕️  personalized trips , bookings, and travel plans. 🌸</Text>

            <View style={styles.inputContainer}>
              <TextInput
                label="Email Address"
                mode="flat"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                style={styles.input}
                textColor="#ffffff"
                theme={{ colors: { primary: '#0EA5E9', onSurfaceVariant: '#94A3B8' } }}
                underlineColor="transparent"
                activeUnderlineColor="#0EA5E9"
                left={<TextInput.Icon icon="email" color="#94A3B8" />}
              />
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                label="Password"
                mode="flat"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                style={styles.input}
                textColor="#ffffff"
                theme={{ colors: { primary: '#0EA5E9', onSurfaceVariant: '#94A3B8' } }}
                underlineColor="transparent"
                activeUnderlineColor="#0EA5E9"
                left={<TextInput.Icon icon="lock" color="#94A3B8" />}
                right={<TextInput.Icon icon={showPassword ? 'eye-off' : 'eye'} color="#94A3B8" onPress={() => setShowPassword(!showPassword)} />}
              />
            </View>

            <View style={styles.row}>
              <View style={styles.rememberMe}>
                <Checkbox
                  status={rememberMe ? 'checked' : 'unchecked'}
                  onPress={() => setRememberMe(!rememberMe)}
                  color="#0EA5E9"
                  uncheckedColor="#94A3B8"
                />
                <Text style={styles.rememberText}>Remember Me</Text>
              </View>
              <TouchableOpacity onPress={() => Alert.alert('Coming Soon', 'Reset password functionality')}>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={loading} activeOpacity={0.8}>
              <LinearGradient colors={['#0EA5E9', '#3B82F6']} style={styles.gradientButton} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                {loading ? <ActivityIndicator color="#ffffff" /> : <Text style={styles.buttonText}>Enter Journey</Text>}
                {!loading && <Ionicons name="airplane" size={18} color="#ffffff" style={styles.buttonIcon} />}
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Ready for a new adventure? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('ClientRegister')}>
                <Text style={styles.registerText}>Join Us</Text>
              </TouchableOpacity>
            </View>
          </BlurView>
        </MotiView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  particle: {
    position: 'absolute',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    shadowColor: '#ffffff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  backButton: {
    padding: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
  },
  cardContainer: {
    borderRadius: 30,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  card: {
    padding: 30,
    paddingVertical: 40,
    backgroundColor: 'rgba(15, 23, 42, 0.4)', // Dark glassmorphism base
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#CBD5E1',
    textAlign: 'center',
    marginBottom: 32,
  },
  inputContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  input: {
    backgroundColor: 'transparent',
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 8,
  },
  rememberMe: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: -8,
  },
  rememberText: {
    color: '#CBD5E1',
    fontSize: 14,
  },
  forgotText: {
    color: '#38BDF8',
    fontWeight: '600',
    fontSize: 14,
  },
  loginButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#0EA5E9',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 8,
  },
  gradientButton: {
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonIcon: {
    marginLeft: 8,
    transform: [{ rotate: '45deg' }],
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 32,
  },
  footerText: {
    color: '#94A3B8',
    fontSize: 15,
  },
  registerText: {
    color: '#38BDF8',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default ClientLogin;
