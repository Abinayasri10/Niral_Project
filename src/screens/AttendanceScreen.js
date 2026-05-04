import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, globalStyles } from '../theme/theme';
import { attendanceLogs, users, doctors } from '../data/mockData';

const AttendanceScreen = () => {
  const [activeTab, setActiveTab] = useState('Doctors');
  const [selectedBlock, setSelectedBlock] = useState('All');

  const tabs = ['Doctors', 'PHC Staff', 'VHN/ANM', 'ASHA'];
  const blocks = ['All', 'Mettupalayam', 'Pollachi', 'Sulur'];

  const getFilteredData = () => {
    let filtered = [];
    if (activeTab === 'Doctors') {
      filtered = doctors.map(d => ({
        ...d,
        log: attendanceLogs.find(l => l.userId === d.id || l.userId === users.find(u => u.name === d.name)?.id)
      }));
    } else {
      const roleMap = {
        'PHC Staff': 'Nurse/Staff',
        'VHN/ANM': 'VHN/ANM',
        'ASHA': 'ASHA Worker'
      };
      filtered = users.filter(u => u.role === roleMap[activeTab]).map(u => ({
        ...u,
        log: attendanceLogs.find(l => l.userId === u.id)
      }));
    }
    return filtered;
  };

  const filteredData = getFilteredData();

  const renderAttendanceCard = ({ item }) => {
    const status = item.log?.status || 'Not Marked';
    const statusColor = status === 'Present' ? colors.success : status === 'Absent' ? colors.danger : colors.warning;

    return (
      <View style={globalStyles.card}>
        <View style={styles.cardRow}>
          <Ionicons name="person-circle" size={50} color={colors.primary} />
          <View style={styles.infoContainer}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.role}>{item.role || activeTab}</Text>
            <Text style={styles.facility}>{item.facilityId || item.block || 'District'}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusColor + '15' }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>{status}</Text>
          </View>
        </View>
        {item.log?.checkIn && (
          <View style={styles.checkInRow}>
            <View style={styles.checkInLeft}>
              <Ionicons name="time-outline" size={12} color="#666" />
              <Text style={styles.checkInText}>Checked in: {item.log.checkIn}</Text>
            </View>
            <View style={styles.geoTag}>
              <Ionicons name="location" size={10} color={colors.success} />
              <Text style={styles.geoText}>Geo-Verified</Text>
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Attendance Monitor</Text>
      </View>

      <View style={styles.filterBar}>
        <View style={styles.dateNav}>
          <Ionicons name="chevron-back" size={20} color={colors.primary} />
          <Text style={styles.dateText}>Tuesday, 28 April 2026</Text>
          <Ionicons name="chevron-forward" size={20} color={colors.primary} />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.blockFilters}>
          {blocks.map(b => (
            <TouchableOpacity 
              key={b} 
              style={[styles.blockPill, selectedBlock === b && styles.activeBlockPill]}
              onPress={() => setSelectedBlock(b)}
            >
              <Text style={[styles.blockText, selectedBlock === b && styles.activeBlockText]}>{b}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.tabBar}>
        {tabs.map(tab => (
          <TouchableOpacity 
            key={tab} 
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.success }]}>12</Text>
          <Text style={styles.statLabel}>Present</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.danger }]}>3</Text>
          <Text style={styles.statLabel}>Absent</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.warning }]}>5</Text>
          <Text style={styles.statLabel}>Not Marked</Text>
        </View>
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={item => item.id}
        renderItem={renderAttendanceCard}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={{ height: 5 }} />}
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
    justifyContent: 'center',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  headerTitle: {
    color: colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  filterBar: {
    backgroundColor: colors.white,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  dateNav: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  dateText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.navy,
    marginHorizontal: 15,
  },
  blockFilters: {
    paddingHorizontal: 15,
  },
  blockPill: {
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: colors.background,
    marginRight: 10,
  },
  activeBlockPill: {
    backgroundColor: colors.primary,
  },
  blockText: {
    fontSize: 12,
    color: colors.navy,
  },
  activeBlockText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    paddingHorizontal: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
  },
  activeTabText: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    backgroundColor: colors.white,
    marginBottom: 10,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 10,
    color: '#888',
    marginTop: 2,
  },
  listContent: {
    padding: 15,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoContainer: {
    flex: 1,
    marginLeft: 15,
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.navy,
  },
  role: {
    fontSize: 12,
    color: colors.primary,
  },
  facility: {
    fontSize: 11,
    color: '#888',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  checkInRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f5f5f5',
  },
  checkInLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkInText: {
    fontSize: 11,
    color: '#666',
    marginLeft: 5,
  },
  geoTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.success + '15',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  geoText: {
    fontSize: 9,
    color: colors.success,
    fontWeight: 'bold',
    marginLeft: 3,
  },
});

export default AttendanceScreen;
