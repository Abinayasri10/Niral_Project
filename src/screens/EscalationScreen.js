import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, globalStyles } from '../theme/theme';

const EscalationScreen = ({ navigation }) => {
  const [priority, setPriority] = useState('Medium');
  const [successModal, setSuccessModal] = useState(false);

  const getPath = () => {
    if (priority === 'Low') return ['BMO only'];
    if (priority === 'Medium') return ['BMO', 'DDHS'];
    return ['BMO', 'DDHS', 'DPH (State)'];
  };

  const path = getPath();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Raise Escalation</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.warningCard}>
        <Ionicons name="warning" size={20} color={colors.warning} />
        <Text style={styles.warningText}>
          Escalations notify higher authorities immediately. Please ensure the details are accurate.
        </Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={globalStyles.card}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Facility</Text>
            <View style={styles.readOnlyInput}>
              <Text style={styles.readOnlyText}>Mettupalayam PHC</Text>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Subject / Doctor (Optional)</Text>
            <TextInput style={styles.input} placeholder="e.g. Dr. Arjun Selvam" />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Issue Type</Text>
            <View style={styles.pickerPlaceholder}>
              <Text style={styles.pickerText}>Select Issue Type</Text>
              <Ionicons name="chevron-down" size={20} color="#666" />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Priority Level</Text>
            <View style={styles.priorityContainer}>
              {['Low', 'Medium', 'High'].map(p => (
                <TouchableOpacity 
                  key={p} 
                  style={[styles.priorityPill, priority === p && { backgroundColor: p === 'Low' ? colors.success : p === 'Medium' ? colors.warning : colors.danger }]}
                  onPress={() => setPriority(p)}
                >
                  <Text style={[styles.priorityText, priority === p && { color: colors.white }]}>{p}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Description</Text>
            <TextInput 
              style={[styles.input, { height: 100, textAlignVertical: 'top' }]} 
              placeholder="Describe the issue in detail..."
              multiline
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Escalation Path Preview</Text>
            <View style={styles.pathContainer}>
              {['PHC', 'BMO', 'DDHS', 'State'].map((node, index) => {
                const isActive = index <= (priority === 'Low' ? 1 : priority === 'Medium' ? 2 : 3);
                return (
                  <View key={node} style={styles.pathNodeRow}>
                    <View style={styles.nodeColumn}>
                      <View style={[styles.nodeCircle, isActive && { backgroundColor: colors.primary }]}>
                        {isActive && <Ionicons name="checkmark" size={12} color={colors.white} />}
                      </View>
                      {index < 3 && <View style={[styles.nodeLine, isActive && { backgroundColor: colors.primary }]} />}
                    </View>
                    <Text style={[styles.nodeText, isActive && { color: colors.primary, fontWeight: 'bold' }]}>{node}</Text>
                    {isActive && index > 0 && <Text style={styles.notifiedTag}>NOTIFIED</Text>}
                  </View>
                );
              })}
            </View>
          </View>

          <TouchableOpacity style={globalStyles.buttonDanger} onPress={() => setSuccessModal(true)}>
            <Text style={globalStyles.buttonText}>Raise Alert</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal visible={successModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Ionicons name="checkmark-circle" size={80} color={colors.success} />
            <Text style={styles.modalTitle}>Escalation Sent!</Text>
            <Text style={styles.modalRef}>Ref ID: ESC-2026-904</Text>
            <Text style={styles.modalSubtitle}>Higher authorities have been notified.</Text>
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
    backgroundColor: colors.danger,
    height: 100,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  headerTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  warningCard: {
    backgroundColor: '#FFF8E1',
    flexDirection: 'row',
    padding: 15,
    margin: 15,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFE082',
  },
  warningText: {
    fontSize: 12,
    color: '#795548',
    marginLeft: 10,
    flex: 1,
    lineHeight: 18,
  },
  content: {
    paddingHorizontal: 15,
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
  readOnlyInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  readOnlyText: {
    color: '#666',
    fontSize: 16,
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.accent,
    padding: 12,
    fontSize: 16,
  },
  pickerPlaceholder: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.accent,
    padding: 12,
  },
  pickerText: {
    color: '#666',
    fontSize: 16,
  },
  priorityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priorityPill: {
    flex: 1,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    marginHorizontal: 5,
  },
  priorityText: {
    fontSize: 14,
    color: colors.navy,
    fontWeight: '500',
  },
  section: {
    marginTop: 10,
    marginBottom: 20,
  },
  pathContainer: {
    paddingLeft: 10,
    marginTop: 10,
  },
  pathNodeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    height: 50,
  },
  nodeColumn: {
    alignItems: 'center',
    width: 24,
    marginRight: 15,
  },
  nodeCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nodeLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#eee',
  },
  nodeText: {
    fontSize: 14,
    color: '#999',
    marginTop: 1,
  },
  notifiedTag: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.success,
    backgroundColor: colors.success + '15',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 10,
    marginTop: 2,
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
  modalRef: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 25,
    textAlign: 'center',
  },
});

export default EscalationScreen;
