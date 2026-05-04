import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, globalStyles } from '../theme/theme';
import { alerts, facilities } from '../data/mockData';

const NotificationsScreen = ({ navigation }) => {
  const [filter, setFilter] = useState('All');
  const [severity, setSeverity] = useState('All');

  const filteredAlerts = alerts.filter(a => {
    const statusMatch = filter === 'All' || a.status === filter;
    const severityMatch = severity === 'All' || a.severity === severity;
    return statusMatch && severityMatch;
  });

  const renderAlertCard = ({ item }) => {
    const facility = facilities.find(f => f.id === item.facilityId);
    const severityColor = item.severity === 'Critical' ? colors.danger : item.severity === 'High' ? colors.warning : colors.primary;

    return (
      <TouchableOpacity 
        style={globalStyles.card} 
        onPress={() => navigation.navigate('AlertDetail', { alertId: item.id })}
      >
        <View style={styles.alertHeader}>
          <View style={[styles.severityBadge, { backgroundColor: severityColor + '15' }]}>
            <Text style={[styles.severityText, { color: severityColor }]}>{item.severity}</Text>
          </View>
          <Text style={styles.alertTime}>{item.time}</Text>
        </View>
        
        <Text style={styles.alertType}>{item.type}</Text>
        <Text style={styles.alertFacility}>{facility?.name || 'Unknown Facility'}</Text>
        <Text style={styles.alertMessage}>{item.message}</Text>
        
        <View style={styles.alertFooter}>
          <View style={styles.statusRow}>
            <Ionicons 
              name={item.status === 'Resolved' ? 'checkmark-circle' : 'alert-circle'} 
              size={16} 
              color={item.status === 'Resolved' ? colors.success : colors.warning} 
            />
            <Text style={[styles.statusText, { color: item.status === 'Resolved' ? colors.success : colors.warning }]}>
              {item.status}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#ccc" />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Alerts & Notifications</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.filterSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {['All', 'Unresolved', 'Resolved'].map(f => (
            <TouchableOpacity 
              key={f} 
              style={[styles.filterPill, filter === f && styles.activeFilterPill]}
              onPress={() => setFilter(f)}
            >
              <Text style={[styles.filterText, filter === f && styles.activeFilterText]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        <View style={styles.severityTabs}>
          {['All', 'Critical', 'High', 'Normal'].map(s => (
            <TouchableOpacity 
              key={s} 
              style={[styles.severityTab, severity === s && styles.activeSeverityTab]}
              onPress={() => setSeverity(s)}
            >
              <Text style={[styles.severityTabText, severity === s && styles.activeSeverityTabText]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={filteredAlerts}
        keyExtractor={item => item.id}
        renderItem={renderAlertCard}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Ionicons name="notifications-off-outline" size={60} color="#ccc" />
            <Text style={styles.emptyText}>No alerts found</Text>
          </View>
        )}
      />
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
  filterSection: {
    backgroundColor: colors.white,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filterScroll: {
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  filterPill: {
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: colors.background,
    marginRight: 10,
  },
  activeFilterPill: {
    backgroundColor: colors.primary,
  },
  filterText: {
    fontSize: 12,
    color: colors.navy,
  },
  activeFilterText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  severityTabs: {
    flexDirection: 'row',
    paddingHorizontal: 15,
  },
  severityTab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeSeverityTab: {
    borderBottomColor: colors.primary,
  },
  severityTabText: {
    fontSize: 12,
    color: '#888',
  },
  activeSeverityTabText: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  listContent: {
    padding: 15,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  severityText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  alertTime: {
    fontSize: 11,
    color: '#888',
  },
  alertType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.navy,
  },
  alertFacility: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '500',
    marginTop: 2,
  },
  alertMessage: {
    fontSize: 13,
    color: '#666',
    marginTop: 5,
    lineHeight: 18,
  },
  alertFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f5f5f5',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyText: {
    fontSize: 16,
    color: '#aaa',
    marginTop: 10,
  },
});

export default NotificationsScreen;
