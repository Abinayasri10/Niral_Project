import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/theme';

const roles = [
  { id: 'DDHS', name: 'DDHS', icon: 'business', color: '#071952', desc: 'District Level Oversight' },
  { id: 'BMO', name: 'Block Medical Officer', icon: 'storefront', color: '#088395', desc: 'Block Level Management' },
  { id: 'MO', name: 'Medical Officer', icon: 'medical', color: '#37B7C3', desc: 'PHC Level Supervision' },
  { id: 'Nurse', name: 'Nurse / PHC Staff', icon: 'woman', color: '#EBF4F6', textDark: true, desc: 'Patient Care & Entry' },
  { id: 'VHN', name: 'VHN / ANM', icon: 'earth', color: '#071952', desc: 'Field Level Monitoring' },
  { id: 'ASHA', name: 'ASHA Worker', icon: 'people', color: '#088395', desc: 'Community Health Work' },
];

export default function RoleSelectionScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Welcome to</Text>
        <Text style={styles.brand}>HealthPulse</Text>
        <Text style={styles.tagline}>Select your role to continue</Text>
      </View>

      <ScrollView contentContainerStyle={styles.grid}>
        {roles.map((role) => (
          <TouchableOpacity 
            key={role.id}
            style={[styles.card, { backgroundColor: role.color }]}
            onPress={() => navigation.navigate('Login', { selectedRole: role.id })}
          >
            <View style={styles.iconContainer}>
              <Ionicons name={role.icon} size={32} color={role.textDark ? colors.navy : colors.white} />
            </View>
            <Text style={[styles.roleName, { color: role.textDark ? colors.navy : colors.white }]}>{role.name}</Text>
            <Text style={[styles.roleDesc, { color: role.textDark ? 'rgba(7, 25, 82, 0.6)' : 'rgba(255, 255, 255, 0.7)' }]}>{role.desc}</Text>
            <View style={styles.arrow}>
              <Ionicons name="chevron-forward" size={20} color={role.textDark ? colors.navy : colors.white} />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 30,
    paddingTop: 50,
    backgroundColor: colors.navy,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  welcome: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 16,
    fontWeight: '500',
  },
  brand: {
    color: colors.white,
    fontSize: 32,
    fontWeight: 'bold',
    marginVertical: 5,
  },
  tagline: {
    color: colors.accent,
    fontSize: 14,
  },
  grid: {
    padding: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    height: 180,
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconContainer: {
    marginBottom: 15,
  },
  roleName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  roleDesc: {
    fontSize: 11,
    lineHeight: 14,
  },
  arrow: {
    position: 'absolute',
    bottom: 15,
    right: 15,
  }
});
