import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../theme/theme';
import { Ionicons } from '@expo/vector-icons';

export default function MarkAttendanceScreen() {
  const [status, setStatus] = useState(null);

  const handleMarkAttendance = () => {
    setStatus('Attendance marked successfully!');
    setTimeout(() => setStatus(null), 3000);
  };

  return (
    <View style={[globalStyles.container, { padding: 15 }]}>
      <View style={globalStyles.card}>
        <View style={styles.locationContainer}>
          <Ionicons name="location" size={30} color={colors.primary} />
          <View style={{ marginLeft: 10 }}>
            <Text style={{ fontWeight: 'bold' }}>Current Location</Text>
            <Text style={{ color: colors.gray }}>Lat: 12.9716, Long: 77.5946</Text>
          </View>
        </View>
      </View>

      <View style={[globalStyles.card, styles.cameraPlaceholder]}>
        <Ionicons name="camera" size={50} color={colors.light} />
        <Text style={{ color: colors.gray, marginTop: 10 }}>Camera Preview Placeholder</Text>
      </View>

      <TouchableOpacity 
        style={[globalStyles.buttonSecondary, { backgroundColor: colors.accent }]}
        onPress={handleMarkAttendance}
      >
        <Text style={globalStyles.buttonText}>Mark Attendance</Text>
      </TouchableOpacity>

      {status && (
        <View style={styles.statusBox}>
          <Ionicons name="checkmark-circle" size={24} color={colors.white} />
          <Text style={styles.statusText}>{status}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cameraPlaceholder: {
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  statusBox: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  statusText: {
    color: colors.white,
    fontWeight: 'bold',
    marginLeft: 10,
  }
});
