import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, globalStyles } from '../theme/theme';
import { facilities, doctors, ashaReports } from '../data/mockData';

const FacilityDetailScreen = ({ route, navigation }) => {
  const { facilityId } = route.params;
  const facility = facilities.find(f => f.id === facilityId) || facilities[0];
  
  const facilityDoctors = doctors.filter(d => d.facilityId === facilityId);

  const staff = [
    { name: 'Nurse Kavitha', status: 'Present', icon: 'checkmark-circle', color: colors.success },
    { name: 'Pharmacist Ravi', status: 'Present', icon: 'checkmark-circle', color: colors.success },
    { name: 'Lab Tech Rajan', status: 'Absent', icon: 'close-circle', color: colors.danger },
    { name: 'NCD Nurse Priya', status: 'Present', icon: 'checkmark-circle', color: colors.success },
    { name: 'Health Inspector Kumar', status: 'Not Marked', icon: 'time', color: colors.warning },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{facility.name}</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.statusBanner}>
        <View style={styles.statusInfo}>
          <Text style={styles.facilityName}>{facility.name}</Text>
          <View style={styles.typeRow}>
            <View style={styles.typeBadge}>
              <Text style={styles.typeBadgeText}>{facility.type}</Text>
            </View>
            <Text style={styles.blockName}>{facility.block} Block</Text>
          </View>
          <Text style={styles.updatedAt}>Last updated: Today, 09:30 AM</Text>
        </View>
        <View style={[styles.statusLargePill, { backgroundColor: facility.status === 'green' ? colors.success : colors.warning }]}>
          <Text style={styles.statusLargeText}>{facility.status === 'green' ? 'Functional' : 'Warning'}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Doctor on Duty</Text>
        <View style={globalStyles.card}>
          <View style={styles.doctorRow}>
            <Ionicons name="person-circle-outline" size={60} color={colors.primary} />
            <View style={styles.doctorInfo}>
              <Text style={styles.doctorName}>{facilityDoctors[0]?.name || 'Dr. Arjun Selvam'}</Text>
              <Text style={styles.doctorQual}>{facilityDoctors[0]?.qualification || 'MBBS, MD'}</Text>
              <View style={styles.checkInRow}>
                <Ionicons name="time-outline" size={14} color={colors.success} />
                <Text style={styles.checkInTime}>Checked in at 08:45 AM</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.viewProfileBtn}>
              <Text style={styles.viewProfileText}>View Profile</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>PHC Staff Status</Text>
        <View style={globalStyles.card}>
          {staff.map((item, index) => (
            <View key={index} style={styles.staffItem}>
              <Text style={styles.staffName}>{item.name}</Text>
              <View style={[styles.staffStatusPill, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon} size={14} color={item.color} />
                <Text style={[styles.staffStatusText, { color: item.color }]}>{item.status}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Services</Text>
        <View style={styles.statsGrid}>
          <StatItem label="OPD" value="120" />
          <StatItem label="Deliveries" value="2" />
          <StatItem label="Immunisations" value="45" />
          <StatItem label="Med. Dispensed" value="100%" />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ASHA Reports Received Today</Text>
        {ashaReports.slice(0, 3).map(report => (
          <View key={report.id} style={styles.reportItem}>
            <View style={styles.reportDot} />
            <View>
              <Text style={styles.reportType}>{report.type}</Text>
              <Text style={styles.reportDetails}>{report.details}</Text>
            </View>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.escalateBtn} onPress={() => navigation.navigate('Escalation')}>
        <Text style={styles.escalateText}>Raise Escalation</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const StatItem = ({ label, value }) => (
  <View style={styles.statBox}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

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
  statusBanner: {
    backgroundColor: colors.primary,
    margin: 15,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusInfo: {
    flex: 1,
  },
  facilityName: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  typeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  typeBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },
  typeBadgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  blockName: {
    color: colors.background,
    fontSize: 12,
  },
  updatedAt: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
    marginTop: 8,
  },
  statusLargePill: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusLargeText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 12,
  },
  section: {
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.navy,
    marginBottom: 10,
  },
  doctorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  doctorInfo: {
    flex: 1,
    marginLeft: 15,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.navy,
  },
  doctorQual: {
    fontSize: 12,
    color: '#666',
  },
  checkInRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  checkInTime: {
    fontSize: 11,
    color: colors.success,
    marginLeft: 4,
    fontWeight: '500',
  },
  viewProfileBtn: {
    backgroundColor: colors.background,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  viewProfileText: {
    fontSize: 10,
    color: colors.primary,
    fontWeight: 'bold',
  },
  staffItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  staffName: {
    fontSize: 14,
    color: colors.navy,
  },
  staffStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  staffStatusText: {
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statBox: {
    backgroundColor: colors.white,
    width: '48%',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  reportItem: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  reportDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
    marginTop: 6,
    marginRight: 12,
  },
  reportType: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.navy,
  },
  reportDetails: {
    fontSize: 12,
    color: '#666',
  },
  escalateBtn: {
    backgroundColor: colors.danger,
    margin: 20,
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  escalateText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default FacilityDetailScreen;
