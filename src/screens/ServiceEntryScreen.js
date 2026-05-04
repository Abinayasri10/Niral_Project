import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Switch, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, globalStyles } from '../theme/theme';

const ServiceEntryScreen = ({ navigation }) => {
  const [opd, setOpd] = useState('');
  const [deliveries, setDeliveries] = useState('');
  const [immunisations, setImmunisations] = useState('');
  const [medicineStock, setMedicineStock] = useState(true);
  const [specialCamps, setSpecialCamps] = useState(false);
  const [successModal, setSuccessModal] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.white} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Update Service Delivery</Text>
          <Text style={styles.headerSubtitle}>Mettupalayam PHC</Text>
        </View>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.dateCard}>
          <Text style={styles.dateLabel}>Date of Reporting</Text>
          <Text style={styles.dateValue}>Tuesday, 28 April 2026</Text>
        </View>

        <View style={globalStyles.card}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>OPD Count</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Total patients visited"
              value={opd}
              onChangeText={setOpd}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Deliveries Conducted</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Number of deliveries"
              value={deliveries}
              onChangeText={setDeliveries}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Immunisations Done</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Total immunisations"
              value={immunisations}
              onChangeText={setImmunisations}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.switchRow}>
            <View>
              <Text style={styles.label}>Medicines Available?</Text>
              <Text style={styles.switchHint}>Toggle off if stock is critical</Text>
            </View>
            <Switch 
              value={medicineStock}
              onValueChange={setMedicineStock}
              trackColor={{ false: '#767577', true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>

          <View style={styles.switchRow}>
            <View>
              <Text style={styles.label}>Special Camps Conducted?</Text>
              <Text style={styles.switchHint}>Mobile camps or awareness drives</Text>
            </View>
            <Switch 
              value={specialCamps}
              onValueChange={setSpecialCamps}
              trackColor={{ false: '#767577', true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Additional Remarks</Text>
            <TextInput 
              style={[styles.input, { height: 80, textAlignVertical: 'top' }]} 
              placeholder="Any issues or achievements..."
              multiline
            />
          </View>

          <TouchableOpacity style={globalStyles.buttonPrimary} onPress={() => setSuccessModal(true)}>
            <Text style={globalStyles.buttonText}>Submit Report</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Previously Submitted</Text>
          {[1, 2, 3].map(i => (
            <View key={i} style={styles.historyCard}>
              <View style={styles.historyHeader}>
                <Text style={styles.historyDate}>2{7-i} April 2026</Text>
                <Text style={styles.historyStatus}>✓ Submitted</Text>
              </View>
              <Text style={styles.historySummary}>OPD: 1{15-i} | Deliveries: {i} | Immunisations: 4{0-i}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <Modal visible={successModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Ionicons name="cloud-done" size={80} color={colors.success} />
            <Text style={styles.modalTitle}>Report Submitted!</Text>
            <Text style={styles.modalSubtitle}>Daily service metrics synced with District server.</Text>
            <TouchableOpacity 
              style={globalStyles.buttonPrimary} 
              onPress={() => {
                setSuccessModal(false);
                navigation.goBack();
              }}
            >
              <Text style={globalStyles.buttonText}>Done</Text>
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
    height: 110,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: colors.accent,
    fontSize: 12,
  },
  content: {
    padding: 15,
  },
  dateCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  dateLabel: {
    fontSize: 12,
    color: '#888',
  },
  dateValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.navy,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.navy,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.accent,
    padding: 12,
    fontSize: 16,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  switchHint: {
    fontSize: 10,
    color: '#888',
  },
  section: {
    marginTop: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.navy,
    marginBottom: 15,
  },
  historyCard: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.navy,
  },
  historyStatus: {
    fontSize: 10,
    color: colors.success,
    fontWeight: 'bold',
  },
  historySummary: {
    fontSize: 11,
    color: '#666',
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

export default ServiceEntryScreen;
