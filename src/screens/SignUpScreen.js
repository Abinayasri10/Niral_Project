import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Modal, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, globalStyles } from '../theme/theme';
import { AuthContext } from '../context/AuthContext';

const roles = [
  { id: 'DDHS', name: 'DDHS', level: 'District Level', icon: 'business' },
  { id: 'BMO', name: 'Block Medical Officer', level: 'Block Level', icon: 'storefront' },
  { id: 'MO', name: 'Medical Officer', level: 'PHC Level', icon: 'medical' },
  { id: 'Nurse', name: 'Nurse / PHC Staff', level: 'PHC Level', icon: 'woman' },
  { id: 'VHN', name: 'VHN / ANM', level: 'Sub-Centre Level', icon: 'earth' },
  { id: 'ASHA', name: 'ASHA Worker', level: 'Community Level', icon: 'people' },
];

const SignUpScreen = ({ navigation, route }) => {
  const { register } = useContext(AuthContext);
  const [selectedRole, setSelectedRole] = useState(route.params?.initialRole || null);
  const [name, setName] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [gender, setGender] = useState('Male');
  const [successModal, setSuccessModal] = useState(false);

  const handleSignUp = async () => {
    if (!name || !employeeId || !phone || !password || !selectedRole) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    const userData = {
      name,
      employeeId,
      phone,
      password,
      role: selectedRole,
      gender,
      facility: 'Default PHC Center',
      joinedDate: new Date().toISOString()
    };

    try {
      await register(userData);
      setSuccessModal(true);
    } catch (error) {
      Alert.alert('Error', 'Registration failed. Please try again.');
    }
  };

  const getHierarchy = () => {
    if (!selectedRole) return [];
    switch(selectedRole) {
      case 'DDHS': return ['State', 'District'];
      case 'BMO': return ['State', 'District', 'Block'];
      case 'MO':
      case 'Nurse': return ['State', 'District', 'Block', 'PHC'];
      case 'VHN': return ['State', 'District', 'Block', 'PHC', 'Sub-Centre'];
      case 'ASHA': return ['State', 'District', 'Block', 'PHC', 'Sub-Centre', 'Community'];
      default: return [];
    }
  };

  const hierarchy = getHierarchy();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Account</Text>
        <View style={{ width: 24 }} />
      </View>
      
      <View style={styles.subtitleStrip}>
        <Text style={styles.subtitleText}>Registration is verified against NHM records</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.formCard}>
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>PERSONAL DETAILS</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput 
                style={styles.input} 
                placeholder="Enter your full name" 
                value={name}
                onChangeText={setName}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Employee ID</Text>
              <TextInput 
                style={styles.input} 
                placeholder="NHM-XXXXXX" 
                value={employeeId}
                onChangeText={setEmployeeId}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Phone Number</Text>
              <View style={styles.phoneInput}>
                <Text style={styles.phonePrefix}>+91</Text>
                <TextInput 
                  style={styles.flexInput} 
                  placeholder="10-digit number" 
                  keyboardType="numeric" 
                  value={phone}
                  onChangeText={setPhone}
                />
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>ROLE & HIERARCHY</Text>
            <View style={styles.roleGrid}>
              {roles.map(role => (
                <TouchableOpacity 
                  key={role.id} 
                  style={[styles.roleCard, selectedRole === role.id && styles.selectedRoleCard]}
                  onPress={() => setSelectedRole(role.id)}
                >
                  <Ionicons name={role.icon} size={28} color={selectedRole === role.id ? colors.primary : colors.navy} />
                  <Text style={[styles.roleName, selectedRole === role.id && styles.selectedRoleName]}>{role.name}</Text>
                  <Text style={styles.roleLevel}>{role.level}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {selectedRole && (
              <View style={styles.hierarchyPreview}>
                <Text style={styles.inputLabel}>Hierarchy Preview</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hierarchyScroll}>
                  {hierarchy.map((item, index) => (
                    <View key={item} style={styles.hierarchyItem}>
                      <Text style={[styles.hierarchyText, index === hierarchy.length - 1 && styles.activeHierarchyText]}>{item}</Text>
                      {index < hierarchy.length - 1 && (
                        <Ionicons name="chevron-forward" size={14} color={colors.primary} style={{ marginHorizontal: 5 }} />
                      )}
                    </View>
                  ))}
                </ScrollView>
              </View>
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>ACCOUNT SECURITY</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Password</Text>
              <TextInput 
                style={styles.input} 
                secureTextEntry 
                placeholder="••••••••" 
                value={password}
                onChangeText={setPassword}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Confirm Password</Text>
              <TextInput 
                style={styles.input} 
                secureTextEntry 
                placeholder="••••••••" 
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
            </View>
          </View>

          <TouchableOpacity style={globalStyles.buttonPrimary} onPress={handleSignUp}>
            <Text style={globalStyles.buttonText}>Submit Registration</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal visible={successModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Ionicons name="checkmark-circle" size={80} color={colors.success} />
            <Text style={styles.modalTitle}>Registration Successful!</Text>
            <Text style={styles.modalSubtitle}>You can now login with your credentials.</Text>
            <TouchableOpacity 
              style={globalStyles.buttonPrimary} 
              onPress={() => {
                setSuccessModal(false);
                navigation.navigate('Login', { selectedRole });
              }}
            >
              <Text style={globalStyles.buttonText}>Go to Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.navy,
    height: 100,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  headerTitle: {
    color: colors.white,
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  subtitleStrip: {
    backgroundColor: colors.primary,
    padding: 10,
    alignItems: 'center',
  },
  subtitleText: {
    color: colors.white,
    fontSize: 12,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  formCard: {
    backgroundColor: colors.white,
    margin: 16,
    borderRadius: 16,
    padding: 20,
    elevation: 3,
  },
  section: {
    marginBottom: 25,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingBottom: 15,
  },
  sectionLabel: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  inputGroup: {
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: 14,
    color: colors.navy,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.accent,
    height: 48,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  phoneInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.accent,
    height: 48,
  },
  phonePrefix: {
    paddingHorizontal: 12,
    fontSize: 16,
    color: colors.navy,
    borderRightWidth: 1,
    borderRightColor: colors.accent,
  },
  flexInput: {
    flex: 1,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  roleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  roleCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: '#f0f0f0',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  selectedRoleCard: {
    borderColor: colors.primary,
    backgroundColor: colors.background,
  },
  roleName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.navy,
    marginTop: 8,
    textAlign: 'center',
  },
  selectedRoleName: {
    color: colors.primary,
  },
  roleLevel: {
    fontSize: 11,
    color: colors.primary,
    marginTop: 2,
  },
  hierarchyPreview: {
    marginTop: 15,
    padding: 12,
    backgroundColor: '#f8fbfc',
    borderRadius: 10,
  },
  hierarchyScroll: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hierarchyItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hierarchyText: {
    fontSize: 12,
    color: '#aaa',
  },
  activeHierarchyText: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    backgroundColor: colors.white,
    width: '85%',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.navy,
    marginVertical: 15,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 25,
    textAlign: 'center',
  },
});

export default SignUpScreen;
