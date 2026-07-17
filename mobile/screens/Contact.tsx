import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCreateContactMutation } from './redux/contact.api';
import { Snackbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

const { height } = Dimensions.get('window');

// 🌸 Zod Validation Schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Please enter a valid email address'),
  mobile: z.string().optional(),
  subject: z.string().min(2, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters long'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact = () => {
  const navigation = useNavigation();
  const [createContact, { isLoading }] = useCreateContactMutation();

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      mobile: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await createContact(data).unwrap();
      setToastType('success');
      setToastMessage('Message sent successfully! We will get back to you soon.');
      setToastVisible(true);
      reset();
    } catch (err: any) {
      setToastType('error');
      setToastMessage(err?.data?.message || 'Failed to send message. Please try again.');
      setToastVisible(true);
    }
  };

  const handleOpenEmail = () => Linking.openURL('mailto:[EMAIL_ADDRESS]');
  const handleOpenPhone = () => Linking.openURL('tel:+919209123023');
  const handleOpenMap = () => Linking.openURL('https://maps.google.com/?q=Opacarophile+Travel+Agency');
  const handleOpenWebsite = () => Linking.openURL('https://opacarophile-client.vercel.app/');

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView showsVerticalScrollIndicator={false}>

          {/* HEADER SECTION */}
          <View style={styles.heroContainer}>
            <LinearGradient colors={['#E9D5FF', '#C7D2FE']} style={styles.heroGradient} />
            <View style={styles.topActionRow}>
              <TouchableOpacity onPress={() => navigation.goBack()} style={styles.circleButton}>
                <Ionicons name="arrow-back" size={24} color="#1E1B4B" />
              </TouchableOpacity>
            </View>
            <View style={styles.heroTextContainer}>
              <Text style={styles.heroTitle}>Contact Us 💌</Text>
              <Text style={styles.heroSubtitle}>
                Got travel 🐚 questions or need a personalized itinerary? Our team is ready ✈️ to make your trip unforgettable.
              </Text>
            </View>
          </View>

          <View style={styles.contentContainer}>

            {/* CONTACT INFORMATION CARDS */}
            <View style={styles.infoCardsRow}>
              <TouchableOpacity style={styles.infoCard} onPress={handleOpenPhone}>
                <View style={[styles.iconWrapper, { backgroundColor: '#FEE2E2' }]}>
                  <Ionicons name="call" size={24} color="#EF4444" />
                </View>
                <Text style={styles.infoCardTitle}>Call Us</Text>
                <Text style={styles.infoCardSub}>+91 9209123023</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.infoCard} onPress={handleOpenEmail}>
                <View style={[styles.iconWrapper, { backgroundColor: '#E0E7FF' }]}>
                  <Ionicons name="mail" size={24} color="#4F46E5" />
                </View>
                <Text style={styles.infoCardTitle}>Email</Text>
                <Text style={styles.infoCardSub}>hello@opacarophile.com</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.infoCardsRow}>
              <TouchableOpacity style={styles.infoCard} onPress={handleOpenMap}>
                <View style={[styles.iconWrapper, { backgroundColor: '#D1FAE5' }]}>
                  <Ionicons name="location" size={24} color="#10B981" />
                </View>
                <Text style={styles.infoCardTitle}>Office</Text>
                <Text style={styles.infoCardSub}>Opacarophile Agency</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.infoCard} onPress={handleOpenWebsite}>
                <View style={[styles.iconWrapper, { backgroundColor: '#FEF3C7' }]}>
                  <Ionicons name="globe" size={24} color="#F59E0B" />
                </View>
                <Text style={styles.infoCardTitle}>Website</Text>
                <Text style={styles.infoCardSub}>opacarophile.com</Text>
              </TouchableOpacity>
            </View>

            {/* FORM SECTION */}
            <View style={styles.formContainer}>
              <Text style={styles.formTitle}>Send a Message</Text>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Full Name <Text style={styles.required}>*</Text></Text>
                <Controller
                  control={control}
                  name="name"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View style={[styles.inputWrapper, errors.name && styles.inputError]}>
                      <Ionicons name="person-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
                      <TextInput
                        style={styles.input}
                        placeholder="John Doe"
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                      />
                    </View>
                  )}
                />
                {errors.name && <Text style={styles.errorText}>{errors.name.message}</Text>}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email Address <Text style={styles.required}>*</Text></Text>
                <Controller
                  control={control}
                  name="email"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View style={[styles.inputWrapper, errors.email && styles.inputError]}>
                      <Ionicons name="mail-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
                      <TextInput
                        style={styles.input}
                        placeholder="john@example.com"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                      />
                    </View>
                  )}
                />
                {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Phone Number (Optional)</Text>
                <Controller
                  control={control}
                  name="mobile"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View style={styles.inputWrapper}>
                      <Ionicons name="call-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
                      <TextInput
                        style={styles.input}
                        placeholder="+91 9209123023"
                        keyboardType="phone-pad"
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                      />
                    </View>
                  )}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Subject <Text style={styles.required}>*</Text></Text>
                <Controller
                  control={control}
                  name="subject"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View style={[styles.inputWrapper, errors.subject && styles.inputError]}>
                      <Ionicons name="information-circle-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
                      <TextInput
                        style={styles.input}
                        placeholder="Trip to Goa"
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                      />
                    </View>
                  )}
                />
                {errors.subject && <Text style={styles.errorText}>{errors.subject.message}</Text>}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Message <Text style={styles.required}>*</Text></Text>
                <Controller
                  control={control}
                  name="message"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View style={[styles.textAreaWrapper, errors.message && styles.inputError]}>
                      <TextInput
                        style={styles.textArea}
                        placeholder="How can we help you?"
                        multiline
                        numberOfLines={4}
                        textAlignVertical="top"
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                      />
                    </View>
                  )}
                />
                {errors.message && <Text style={styles.errorText}>{errors.message.message}</Text>}
              </View>

              <TouchableOpacity
                style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
                onPress={handleSubmit(onSubmit)}
                disabled={isLoading}
              >
                <LinearGradient
                  colors={isLoading ? ['#9CA3AF', '#9CA3AF'] : ['#818CF8', '#4F46E5']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.submitGradient}
                >
                  <Text style={styles.submitText}>
                    {isLoading ? 'Sending...' : 'Send Message'}
                  </Text>
                  {!isLoading && <Ionicons name="paper-plane-outline" size={20} color="#FFFFFF" style={{ marginLeft: 8 }} />}
                </LinearGradient>
              </TouchableOpacity>
              <View style={{ height: 40 }} />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Snackbar
        visible={toastVisible}
        onDismiss={() => setToastVisible(false)}
        duration={3000}
        style={{ backgroundColor: toastType === 'success' ? '#10B981' : '#EF4444' }}
      >
        {toastMessage}
      </Snackbar>
    </SafeAreaView>
  );
};

export default Contact;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7FC',
  },
  keyboardContainer: {
    flex: 1,
  },
  heroContainer: {
    height: 250,
    position: 'relative',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  heroGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
  },
  topActionRow: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 10,
  },
  circleButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTextContainer: {
    marginTop: 40,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1E1B4B',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#F8F7FC',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    paddingTop: 30,
    paddingHorizontal: 24,
  },
  infoCardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  infoCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconWrapper: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  infoCardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E1B4B',
    marginBottom: 4,
  },
  infoCardSub: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  formContainer: {
    marginTop: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  formTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1E1B4B',
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 8,
  },
  required: {
    color: '#EF4444',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
  },
  inputError: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#1F2937',
  },
  textAreaWrapper: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    minHeight: 120,
  },
  textArea: {
    flex: 1,
    fontSize: 15,
    color: '#1F2937',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
  },
  submitButton: {
    marginTop: 10,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  submitButtonDisabled: {
    shadowOpacity: 0,
    elevation: 0,
  },
  submitGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});