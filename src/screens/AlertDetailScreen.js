import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, globalStyles } from '../theme/theme';
import { alerts, facilities } from '../data/mockData';

const AlertDetailScreen = ({ route, navigation }) => {
  const { alertId } = route.params;
  const alert = alerts.find(a => a.id === alertId) || alerts[0];
  const facility = facilities.find(f => f.id === alert.facilityId);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Alert Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={[styles.banner, { backgroundColor: alert.status === 'Unresolved' ? colors.danger : colors.success }]}>
        <Ionicons name={alert.status === 'Unresolved' ? "warning" : "checkmark-circle"} size={20} color={colors.white} />
        <Text style={styles.bannerText}>
          {alert.status === 'Unresolved' ? '⚠ UNRESOLVED ALERT' : '✓ RESOLVED ALERT'}
        </Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={globalStyles.card}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Alert ID</Text>
            <Text style={styles.detailValue}>{alert.id}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Type</Text>
            <Text style={[styles.detailValue, { color: colors.primary }]}>{alert.type}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Facility</Text>
            <Text style={styles.detailValue}>{facility?.name}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Triggered Time</Text>
            <Text style={styles.detailValue}>{alert.time}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Severity</Text>
            <Text style={[styles.detailValue, { fontWeight: 'bold', color: alert.severity === 'Critical' ? colors.danger : colors.warning }]}>
              {alert.severity}
            </Text>
          </View>
          <View style={styles.messageBox}>
            <Text style={styles.detailLabel}>Message</Text>
            <Text style={styles.messageText}>{alert.message}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Escalation Timeline</Text>
          <View style={styles.timeline}>
            <TimelineStep title="Alert Generated at PHC" status="completed" />
            <TimelineStep title="Block Medical Officer Notified" status="completed" />
            <TimelineStep title="DDHS Escalated" status={alert.status === 'Unresolved' ? 'pending' : 'completed'} />
            <TimelineStep title="Action Taken & Logged" status={alert.status === 'Unresolved' ? 'not-started' : 'completed'} last />
          </View>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={[globalStyles.buttonPrimary, { backgroundColor: colors.success }]}>
            <Text style={globalStyles.buttonText}>Mark Resolved</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[globalStyles.buttonPrimary, { backgroundColor: colors.danger }]}
            onPress={() => navigation.navigate('Escalation', { facilityId: alert.facilityId })}
          >
            <Text style={globalStyles.buttonText}>Escalate to DDHS</Text>
          </TouchableOpacity>
          <TouchableOpacity style={globalStyles.buttonSecondary}>
            <Text style={globalStyles.buttonSecondaryText}>Add Remark</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const TimelineStep = ({ title, status, last }) => {
  const getIcon = () => {
    if (status === 'completed') return { name: 'checkmark-circle', color: colors.success };
    if (status === 'pending') return { name: 'time', color: colors.warning };
    return { name: 'ellipse-outline', color: '#ccc' };
  };
  const icon = getIcon();

  return (
    <View style={styles.timelineItem}>
      <View style={styles.timelineLeft}>
        <Ionicons name={icon.name} size={22} color={icon.color} />
        {!last && <View style={[styles.timelineLine, { backgroundColor: status === 'completed' ? colors.success : '#eee' }]} />}
      </View>
      <View style={styles.timelineRight}>
        <Text style={[styles.timelineTitle, status === 'completed' && { fontWeight: 'bold' }]}>{title}</Text>
      </View>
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
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  bannerText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 14,
    marginLeft: 8,
  },
  content: {
    flex: 1,
    padding: 15,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  detailLabel: {
    fontSize: 14,
    color: '#888',
  },
  detailValue: {
    fontSize: 14,
    color: colors.navy,
    fontWeight: '500',
  },
  messageBox: {
    paddingVertical: 12,
  },
  messageText: {
    fontSize: 15,
    color: colors.navy,
    marginTop: 8,
    lineHeight: 22,
  },
  section: {
    marginTop: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.navy,
    marginBottom: 15,
  },
  timeline: {
    paddingLeft: 10,
  },
  timelineItem: {
    flexDirection: 'row',
    height: 60,
  },
  timelineLeft: {
    alignItems: 'center',
    width: 30,
  },
  timelineLine: {
    width: 2,
    flex: 1,
  },
  timelineRight: {
    marginLeft: 15,
    paddingTop: 2,
  },
  timelineTitle: {
    fontSize: 14,
    color: colors.navy,
  },
  actionButtons: {
    marginTop: 20,
    paddingBottom: 40,
  },
});

export default AlertDetailScreen;
