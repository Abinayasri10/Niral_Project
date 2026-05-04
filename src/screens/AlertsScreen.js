import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { colors, globalStyles } from '../theme/theme';
import { Ionicons } from '@expo/vector-icons';

const alertsData = [
  { id: '1', title: 'Staff Absenteeism', desc: 'Nurse Mary has not marked attendance yet.', type: 'urgent' },
  { id: '2', title: 'Low Medicine Stock', desc: 'Amoxicillin 250mg is running low (200 units remaining).', type: 'urgent' },
  { id: '3', title: 'Weekly Meeting', desc: 'Regional PHC sync meeting at 3:00 PM today.', type: 'info' },
];

export default function AlertsScreen() {
  const renderItem = ({ item }) => {
    const isUrgent = item.type === 'urgent';
    const iconColor = isUrgent ? colors.danger : colors.info;
    const bgColor = isUrgent ? '#ffe6e6' : '#e6f2ff';

    return (
      <View style={[globalStyles.card, styles.alertCard, { borderLeftColor: iconColor }]}>
        <View style={[styles.iconContainer, { backgroundColor: bgColor }]}>
          <Ionicons name={isUrgent ? "alert-circle" : "information-circle"} size={24} color={iconColor} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.alertTitle}>{item.title}</Text>
          <Text style={styles.alertDesc}>{item.desc}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={[globalStyles.container, { padding: 15 }]}>
      <FlatList 
        data={alertsData}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 5,
  },
  iconContainer: {
    padding: 10,
    borderRadius: 8,
    marginRight: 15,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  alertDesc: {
    color: colors.gray,
    fontSize: 13,
  }
});
