/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  ScrollView, 
  SafeAreaView, 
  Dimensions,
  Platform,
  StatusBar
} from 'react-native';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  AtSign, 
  Lock, 
  Eye, 
  EyeOff, 
  Chrome, 
  Apple, 
  ArrowLeft, 
  Settings, 
  Camera, 
  ShieldAlert,
  Home,
  IdCard,
  BarChart3,
  User
} from 'lucide-react';

const MotionView = motion(View);

const { width } = Dimensions.get('window');

// --- Components ---

const LoginScreen = ({ onLogin }: { onLogin: () => void }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <MotionView 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      style={styles.screenContainer}
    >
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <ShieldCheck color="#005db5" size={32} />
        </View>
        <Text style={styles.title}>Professional</Text>
        <Text style={styles.subtitle}>Bem-vindo de volta ao seu portal</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Username</Text>
          <View style={styles.inputWrapper}>
            <AtSign color="#6B7280" size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input}
              placeholder="exemplo@email.com"
              placeholderTextColor="#6B7280"
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <View style={styles.labelRow}>
            <Text style={styles.label}>Password</Text>
            <TouchableOpacity>
              <Text style={styles.forgotText}>Esqueceu?</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.inputWrapper}>
            <Lock color="#6B7280" size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor="#6B7280"
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
              {showPassword ? <EyeOff color="#6B7280" size={20} /> : <Eye color="#6B7280" size={20} />}
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.primaryButton} onPress={onLogin}>
          <Text style={styles.primaryButtonText}>Entrar</Text>
        </TouchableOpacity>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OU CONTINUE COM</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialButton}>
            <Chrome color="#FFFFFF" size={20} />
            <Text style={styles.socialButtonText}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <Apple color="#FFFFFF" size={20} />
            <Text style={styles.socialButtonText}>Apple</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Não possui uma conta? <Text style={styles.footerLink}>Criar agora</Text>
        </Text>
      </View>
    </MotionView>
  );
};

const ProfileCompletionScreen = ({ onBack }: { onBack: () => void }) => {
  return (
    <MotionView 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      style={styles.fullScreen}
    >
      <View style={styles.navBar}>
        <View style={styles.navLeft}>
          <TouchableOpacity onPress={onBack} style={styles.navIconBtn}>
            <ArrowLeft color="#94A3B8" size={24} />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Professional</Text>
        </View>
        <TouchableOpacity style={styles.navIconBtn}>
          <Settings color="#94A3B8" size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>Completar Cadastro</Text>
          <Text style={styles.heroSubtitle}>Personalize sua experiência profissional ajustando seus detalhes básicos.</Text>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarWrapper}>
              <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9qYqZbfg_f7_tGXaFPY8VGf9kewPRpfSyu_rL0Pyik3_EXXZYWpmIHbkbWWhgj08_QhC8OQTk8_coGABod3whEqHFzJ6qXk8iCOcTpEEsM_8pAuV2nqjPU_UtTqfB5coKutdl2Cwrt4hVAXsqCxlH2d5M2jhA4lXhiQnG2hfz_PN6rVxTcX51Idz_I9DFaph9swQHOVG93T2P3aZmjtdOpHzHe6Hab8A20LANmjVFOGL3vU_7ZLf7Vj4IfI6-9e4ebuWF62FXoyg' }}
                style={styles.avatar}
              />
              <TouchableOpacity style={styles.cameraBtn}>
                <Camera color="#FFFFFF" size={16} />
              </TouchableOpacity>
            </View>
            <Text style={styles.avatarLabel}>FOTO DE PERFIL</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>NOME COMPLETO</Text>
              <TextInput 
                style={styles.rnInput}
                placeholder="Ex: Mariana Silva"
                placeholderTextColor="#64748B"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>BIO PROFISSIONAL</Text>
              <TextInput 
                style={[styles.rnInput, styles.textArea]}
                placeholder="Conte-nos um pouco sobre sua trajetória e especialidades..."
                placeholderTextColor="#64748B"
                multiline
                numberOfLines={4}
              />
              <Text style={styles.charLimit}>Máximo de 250 caracteres.</Text>
            </View>

            <TouchableOpacity style={styles.saveBtn}>
              <Text style={styles.saveBtnText}>Salvar Perfil</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.skipBtn}>
              <Text style={styles.skipBtnText}>Pular por enquanto</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.infoGrid}>
          <View style={styles.infoCard}>
            <View style={styles.infoIconWrapper}>
              <ShieldAlert color="#60A5FA" size={24} />
            </View>
            <Text style={styles.infoTitle}>Privacidade Garantida</Text>
            <Text style={styles.infoDesc}>Seus dados são criptografados e utilizados apenas para fins de personalização da plataforma.</Text>
          </View>
          <View style={styles.infoCard}>
            <View style={styles.infoIconWrapper}>
              <Eye color="#60A5FA" size={24} />
            </View>
            <Text style={styles.infoTitle}>Visibilidade</Text>
            <Text style={styles.infoDesc}>Você pode escolher quem vê suas informações nas configurações de privacidade a qualquer momento.</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.tabBar}>
        <TabItem icon={<Home color="#94A3B8" size={24} />} label="Home" />
        <TabItem icon={<IdCard color="#94A3B8" size={24} />} label="Registry" />
        <TabItem icon={<BarChart3 color="#94A3B8" size={24} />} label="Activity" />
        <TabItem icon={<User color="#93C5FD" size={24} />} label="Profile" active />
      </View>
    </MotionView>
  );
};

const TabItem = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <TouchableOpacity style={[styles.tabItem, active && styles.tabItemActive]}>
    {icon}
    <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{label}</Text>
  </TouchableOpacity>
);

// --- Styles ---

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    width: '100%',
    backgroundColor: '#0b0f10',
  },
  screenContainer: {
    width: '100%',
    maxWidth: 400,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#1A1C1E',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
  },
  title: {
    fontFamily: 'Manrope',
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#9CA3AF',
    letterSpacing: 0.5,
  },
  card: {
    width: '100%',
    backgroundColor: '#1A1C1E',
    borderRadius: 24,
    padding: 32,
    borderWidth: 1,
    borderColor: '#374151',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 50,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  forgotText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#60A5FA',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A2D31',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter',
  },
  eyeIcon: {
    padding: 8,
  },
  primaryButton: {
    backgroundColor: '#005db5',
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#005db5',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontFamily: 'Manrope',
    fontSize: 16,
    fontWeight: '700',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#374151',
  },
  dividerText: {
    fontSize: 10,
    color: '#6B7280',
    marginHorizontal: 16,
    letterSpacing: 1,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 16,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    backgroundColor: '#2A2D31',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#374151',
  },
  socialButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  footer: {
    marginTop: 32,
  },
  footerText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  footerLink: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  navBar: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
    zIndex: 100,
  },
  navLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  navIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navTitle: {
    fontFamily: 'Manrope',
    fontSize: 18,
    fontWeight: '700',
    color: '#60A5FA',
  },
  scrollContent: {
    paddingTop: 96,
    paddingBottom: 120,
    paddingHorizontal: 24,
  },
  heroSection: {
    marginBottom: 40,
    alignItems: 'center',
  },
  heroTitle: {
    fontFamily: 'Manrope',
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: 'rgba(219,234,254,0.7)',
    textAlign: 'center',
    lineHeight: 20,
  },
  profileCard: {
    backgroundColor: '#1A1C1E',
    borderRadius: 24,
    padding: 32,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarWrapper: {
    position: 'relative',
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 4,
    borderColor: '#334155',
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#005db5',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  avatarLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#60A5FA',
    letterSpacing: 1,
    marginTop: 16,
  },
  form: {
    gap: 24,
  },
  rnInput: {
    backgroundColor: 'rgba(30,41,59,0.5)',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  charLimit: {
    fontSize: 11,
    fontStyle: 'italic',
    color: '#94A3B8',
    marginTop: 4,
  },
  saveBtn: {
    backgroundColor: '#005db5',
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    shadowColor: '#005db5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontFamily: 'Manrope',
    fontSize: 16,
    fontWeight: '700',
  },
  skipBtn: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipBtnText: {
    color: '#93C5FD',
    fontFamily: 'Manrope',
    fontSize: 14,
    fontWeight: '700',
  },
  infoGrid: {
    marginTop: 48,
    gap: 16,
  },
  infoCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  infoIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(96,165,250,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  infoTitle: {
    fontFamily: 'Manrope',
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  infoDesc: {
    fontSize: 14,
    color: 'rgba(219,234,254,0.6)',
    lineHeight: 20,
  },
  tabBar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 24,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    zIndex: 100,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
  },
  tabItemActive: {
    backgroundColor: 'rgba(96,165,250,0.2)',
    borderRadius: 24,
  },
  tabLabel: {
    fontFamily: 'Inter',
    fontSize: 10,
    fontWeight: '500',
    color: '#94A3B8',
    marginTop: 4,
  },
  tabLabelActive: {
    color: '#93C5FD',
  },
  bgEffect: {
    position: 'absolute',
    top: -100,
    left: -100,
    width: 300,
    height: 300,
    backgroundColor: 'rgba(0,93,181,0.2)',
    borderRadius: 150,
  },
  bgEffectBottom: {
    position: 'absolute',
    bottom: -100,
    right: -100,
    width: 400,
    height: 400,
    backgroundColor: 'rgba(0,93,181,0.1)',
    borderRadius: 200,
  }
});

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<'login' | 'profile'>('login');

  return (
    <SafeAreaView style={styles.fullScreen}>
      <StatusBar barStyle="light-content" />
      
      {/* Background Effects */}
      <View style={styles.bgEffect} />
      <View style={styles.bgEffectBottom} />

      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', width: '100%' }}>
        <AnimatePresence mode="wait">
          {screen === 'login' ? (
            <MotionView key="login" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <LoginScreen onLogin={() => setScreen('profile')} />
            </MotionView>
          ) : (
            <MotionView key="profile" style={{ width: '100%' }}>
              <ProfileCompletionScreen onBack={() => setScreen('login')} />
            </MotionView>
          )}
        </AnimatePresence>
      </View>
    </SafeAreaView>
  );
}
