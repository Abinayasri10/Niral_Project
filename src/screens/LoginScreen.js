import React, { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, globalStyles } from '../theme/theme';
import { AuthContext } from '../context/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginScreen = ({ navigation, route }) => {
  const selectedRole = route.params?.selectedRole || 'DDHS';
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);

  const handleLogin = async () => {
    if (!employeeId || !password) {
      Alert.alert('Error', 'Please enter both Employee ID and Password');
      return;
    }

    setLoading(true);
    try {
      // Check stored users first
      const storedUsers = await AsyncStorage.getItem('registeredUsers');
      const registeredUsers = storedUsers ? JSON.parse(storedUsers) : [];
      
      const foundUser = registeredUsers.find(
        u => u.employeeId === employeeId && u.password === password && u.role === selectedRole
      );

      if (foundUser) {
        await login(foundUser);
        navigation.replace('MainTabs');
      } else if (employeeId.toUpperCase() === 'DEMO' && password === '1234') {
        // Universal Demo Login
        const demoUser = {
          employeeId: `DEMO-${selectedRole}`,
          name: `Demo ${selectedRole}`,
          role: selectedRole,
          facility: 'Demo PHC Center'
        };
        await login(demoUser);
        navigation.replace('MainTabs');
      } else {
        // Fallback for admin
        if (employeeId === 'NHM-ADMIN' && password === 'admin123') {
           const demoUser = {
             employeeId: 'NHM-ADMIN',
             name: 'Admin User',
             role: selectedRole,
             facility: 'District Hospital'
           };
           await login(demoUser);
           navigation.replace('MainTabs');
        } else {
          Alert.alert('Login Failed', 'Invalid credentials for the selected role. Please sign up if you haven\'t already.');
        }
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={colors.white} />
          </TouchableOpacity>
          <Ionicons name="medical" size={56} color={colors.accent} />
          <Text style={styles.appName}>HealthPulse</Text>
          <Text style={styles.headerSubtitle}>Logging in as {selectedRole}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sign In</Text>
          <Text style={styles.cardSubtitle}>Enter your NHM credentials</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Employee ID</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="person-outline" size={20} color={colors.primary} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter Employee ID"
                value={employeeId}
                onChangeText={setEmployeeId}
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={20} color={colors.primary} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={globalStyles.buttonPrimary} onPress={handleLogin} disabled={loading}>
            {loading ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <Text style={globalStyles.buttonText}>Login</Text>
            )}
          </TouchableOpacity>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.divider} />
          </View>

          <TouchableOpacity 
            style={globalStyles.buttonSecondary} 
            onPress={() => navigation.navigate('SignUp', { initialRole: selectedRole })}
          >
            <Text style={globalStyles.buttonSecondaryText}>Create New Account</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[globalStyles.buttonSecondary, { borderStyle: 'dashed', marginTop: 10 }]} 
            onPress={() => navigation.navigate('RoleSelection')}
          >
            <Ionicons name="swap-horizontal" size={18} color={colors.primary} style={{ marginRight: 8 }} />
            <Text style={globalStyles.buttonSecondaryText}>Switch Role / Change User Type</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footerText}>Authorized personnel only</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.navy,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  header: {
    height: '35%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  appName: {
    color: colors.white,
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 10,
  },
  headerSubtitle: {
    color: colors.accent,
    fontSize: 14,
    marginTop: 5,
    fontWeight: '500',
  },
  card: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    borderRadius: 24,
    padding: 24,
    marginTop: -20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  cardTitle: {
    color: colors.navy,
    fontSize: 20,
    fontWeight: 'bold',
  },
  cardSubtitle: {
    color: colors.primary,
    fontSize: 13,
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: colors.navy,
    marginBottom: 5,
    fontWeight: '500',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.accent,
    height: 48,
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: colors.navy,
    fontSize: 16,
  },
  eyeIcon: {
    padding: 5,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#eee',
  },
  dividerText: {
    color: '#aaa',
    fontSize: 12,
    marginHorizontal: 10,
  },
  footerText: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    marginTop: 20,
  },
});

export default LoginScreen;
