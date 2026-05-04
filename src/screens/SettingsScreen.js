import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { colors, globalStyles } from '../theme/theme';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={[globalStyles.container, { padding: 15 }]}>
      <View style={globalStyles.card}>
        <View style={styles.settingRow}>
          <View style={styles.leftContent}>
            <Ionicons name="notifications" size={24} color={colors.primary} />
            <Text style={styles.settingText}>Push Notifications</Text>
          </View>
          <Switch 
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: colors.gray, true: colors.primary }}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.settingRow}>
          <View style={styles.leftContent}>
            <Ionicons name="color-palette" size={24} color={colors.primary} />
            <Text style={styles.settingText}>App Theme</Text>
          </View>
          <Text style={styles.infoText}>Light Mode</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.settingRow}>
          <View style={styles.leftContent}>
            <Ionicons name="information-circle" size={24} color={colors.primary} />
            <Text style={styles.settingText}>App Version</Text>
          </View>
          <Text style={styles.infoText}>1.0.0 (Build 30)</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingText: {
    fontSize: 16,
    color: colors.text,
    marginLeft: 15,
    fontWeight: '500',
  },
  infoText: {
    color: colors.gray,
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
  }
});
