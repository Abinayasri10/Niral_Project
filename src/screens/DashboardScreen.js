import React, { useContext, useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, Modal, TextInput, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, globalStyles } from '../theme/theme';
import { AuthContext } from '../context/AuthContext';
import { DataContext } from '../context/DataContext';
import * as Location from 'expo-location';

const DashboardScreen = ({ navigation }) => {
  const { user } = useContext(AuthContext);
  const { facilities, attendanceLogs, alerts, ashaReports, addAttendance, addAlert } = useContext(DataContext);
  const [checkedIn, setCheckedIn] = useState(false);
  const [showCheckInSuccess, setShowCheckInSuccess] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [currentCoords, setCurrentCoords] = useState(null);

  useEffect(() => {
    if (user) {
      const today = new Date().toLocaleDateString();
      const userLog = attendanceLogs.find(log => log.employeeId === user.employeeId && log.date === today);
      if (userLog) setCheckedIn(true);
    }
  }, [attendanceLogs, user]);

  const handleSOS = () => {
    Alert.alert(
      "Emergency SOS",
      "Are you sure you want to trigger an Emergency Alert? This will notify the District Headquarters immediately.",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "TRIGGER SOS", 
          onPress: () => {
            const sosAlert = {
              id: Date.now().toString(),
              type: 'EMERGENCY SOS',
              title: `SOS from ${user.name}`,
              message: `Emergency triggered at ${user.facility || 'Field Location'}. Immediate assistance required.`,
              time: 'Just now',
              severity: 'high',
              read: false
            };
            addAlert(sosAlert);
            Alert.alert("SOS Sent", "Emergency response team has been notified.");
          },
          style: "destructive"
        }
      ]
    );
  };

  const handleCheckIn = async () => {
    setLocationLoading(true);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location permission is required for attendance verification.');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setCurrentCoords(location.coords);
      
      const newLog = {
        id: Date.now().toString(),
        employeeId: user.employeeId,
        name: user.name,
        role: user.role,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toLocaleDateString(),
        location: `Lat: ${location.coords.latitude.toFixed(4)}, Lon: ${location.coords.longitude.toFixed(4)}`,
        facility: user.facility || 'Field Location'
      };

      await addAttendance(newLog);
      setCheckedIn(true);
      setShowCheckInSuccess(true);
    } catch (error) {
      Alert.alert('Error', 'Could not get your location. Please ensure GPS is on.');
    } finally {
      setLocationLoading(false);
    }
  };

  if (!user) return null;

  const renderHeader = (title, subtitle) => (
    <View style={styles.header}>
      <View style={{ flex: 1 }}>
        <Text style={styles.headerTitle}>{title}</Text>
        <Text style={styles.headerSubtitle}>{subtitle}</Text>
      </View>
      <View style={styles.headerIcons}>
        <TouchableOpacity style={styles.sosButton} onPress={handleSOS}>
          <Ionicons name="alert-circle" size={26} color={colors.white} />
          <Text style={styles.sosText}>SOS</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Notifications')}>
          <Ionicons name="notifications" size={24} color={colors.white} />
          {alerts.filter(a => !a.read).length > 0 && <View style={styles.badge} />}
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="person-circle" size={42} color={colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderDistrictOrBlockDashboard = () => {
    const isDDHS = user.role === 'DDHS';
    const filteredFacilities = isDDHS ? facilities : facilities.filter(f => f.block === user.block);
    const todayLogs = attendanceLogs.filter(l => l.date === new Date().toLocaleDateString());

    return (
      <ScrollView style={styles.container}>
        {renderHeader(isDDHS ? 'DDHS Dashboard' : 'BMO Dashboard', isDDHS ? 'District Level' : user.block + ' Block')}
        
        <View style={styles.welcomeStrip}>
          <Text style={styles.welcomeText}>Hello, {user.name} | Monitoring Live Status</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.summaryScroll}>
          <View style={[styles.summaryCard, { borderLeftColor: colors.primary }]}>
            <Text style={styles.summaryValue}>{filteredFacilities.length}</Text>
            <Text style={styles.summaryLabel}>Total Facilities</Text>
          </View>
          <View style={[styles.summaryCard, { borderLeftColor: colors.success }]}>
            <Text style={styles.summaryValue}>{todayLogs.length}</Text>
            <Text style={styles.summaryLabel}>Staff Present</Text>
          </View>
          <View style={[styles.summaryCard, { borderLeftColor: colors.warning }]}>
            <Text style={styles.summaryValue}>{alerts.length}</Text>
            <Text style={styles.summaryLabel}>Total Alerts</Text>
          </View>
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Live Activity</Text>
        </View>
        
        {todayLogs.slice(0, 3).map(log => (
          <View key={log.id} style={styles.logCard}>
            <Ionicons name="location" size={20} color={colors.success} />
            <View style={styles.logInfo}>
              <Text style={styles.logName}>{log.name} ({log.role})</Text>
              <Text style={styles.logDetail}>Checked in at {log.time} from {log.facility}</Text>
            </View>
          </View>
        ))}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>PHC Status List</Text>
        </View>

        <FlatList
          data={filteredFacilities}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={globalStyles.card}
              onPress={() => navigation.navigate('FacilityDetail', { facilityId: item.id })}
            >
              <View style={styles.facilityRow}>
                <View>
                  <Text style={styles.facilityName}>{item.name}</Text>
                  <Text style={styles.facilityType}>{item.type} • {item.block}</Text>
                </View>
                <View style={[styles.statusPill, { backgroundColor: item.status === 'green' ? colors.success : item.status === 'amber' ? colors.warning : colors.danger }]}>
                  <Text style={styles.statusText}>{item.status === 'green' ? 'Normal' : item.status === 'amber' ? 'Warning' : 'Critical'}</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
          scrollEnabled={false}
        />
      </ScrollView>
    );
  };

  const renderStaffDashboard = () => {
    const isNurse = user.role === 'Nurse';
    return (
      <ScrollView style={styles.container}>
        {renderHeader(isNurse ? 'Nurse Dashboard' : 'MO Dashboard', user.facility || 'PHC Center')}
        
        <View style={[styles.attendanceCard, { backgroundColor: checkedIn ? colors.success : colors.warning }]}>
          <View style={styles.attendanceInfo}>
            <Ionicons name={checkedIn ? "checkmark-circle" : "location"} size={32} color={colors.white} />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.attendanceStatusLight}>{checkedIn ? 'Attendance Marked ✓' : 'Mark Daily Attendance'}</Text>
              <Text style={{ color: 'white', fontSize: 12 }}>{checkedIn ? 'Location Verified' : 'GPS Verification Required'}</Text>
            </View>
          </View>
          {!checkedIn && (
            <TouchableOpacity 
              style={[styles.attendanceButton, { backgroundColor: 'white' }]} 
              onPress={handleCheckIn}
              disabled={locationLoading}
            >
              {locationLoading ? <ActivityIndicator color={colors.primary} /> : <Text style={[styles.attendanceButtonText, { color: colors.primary }]}>Get Current Location</Text>}
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Field Activity Monitoring</Text>
        </View>
        
        {ashaReports.slice(0, 3).map(report => (
          <View key={report.id} style={globalStyles.card}>
            <View style={styles.referralHeader}>
              <Text style={styles.referralType}>{report.type}</Text>
              <Text style={styles.referralDate}>{report.date}</Text>
            </View>
            <Text style={styles.referralDetails}>{report.details}</Text>
            <Text style={{ color: colors.primary, fontSize: 11, marginTop: 5 }}>Submitted by: {report.submittedBy}</Text>
          </View>
        ))}

        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('ServiceEntry')}>
            <Ionicons name="add-circle-outline" size={20} color={colors.primary} />
            <Text style={styles.actionText}>Add Service</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Reports')}>
            <Ionicons name="document-text-outline" size={20} color={colors.primary} />
            <Text style={styles.actionText}>View Reports</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="cube-outline" size={20} color={colors.primary} />
            <Text style={styles.actionText}>Stock</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };

  const renderFieldDashboard = () => {
    return (
      <ScrollView style={styles.container}>
        {renderHeader(user.role + ' Dashboard', user.village || 'Field Area')}

        <View style={[styles.attendanceCard, { backgroundColor: checkedIn ? colors.success : colors.warning }]}>
          <Text style={styles.attendanceStatusLight}>
            {checkedIn ? '✓ ATTENDANCE VERIFIED' : 'MARK ATTENDANCE'}
          </Text>
          <TouchableOpacity 
            style={[styles.attendanceButton, { backgroundColor: colors.white }]}
            onPress={handleCheckIn}
            disabled={checkedIn || locationLoading}
          >
            {locationLoading ? <ActivityIndicator color={colors.primary} /> : (
              <Text style={[styles.attendanceButtonText, { color: checkedIn ? colors.success : colors.primary }]}>
                {checkedIn ? 'GPS Logged' : 'Verify My Location'}
              </Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Community Tasks</Text>
        </View>
        <View style={globalStyles.card}>
          <TaskItem title="Home Visit - Pregnant Women" completed />
          <TaskItem title="Follow up - Child Nutrition" />
          <TaskItem title="Verify Immunization Stock" />
          <TouchableOpacity 
            style={[globalStyles.buttonPrimary, { marginTop: 15 }]}
            onPress={() => navigation.navigate('Reports')}
          >
            <Text style={globalStyles.buttonText}>Submit Daily Report</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };

  const TaskItem = ({ title, completed }) => (
    <View style={styles.taskItem}>
      <Ionicons 
        name={completed ? "checkbox" : "square-outline"} 
        size={24} 
        color={completed ? colors.success : colors.gray} 
      />
      <Text style={[styles.taskText, completed && styles.completedTask]}>{title}</Text>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      {(user.role === 'DDHS' || user.role === 'BMO') && renderDistrictOrBlockDashboard()}
      {(user.role === 'MO' || user.role === 'Nurse') && renderStaffDashboard()}
      {(user.role === 'VHN' || user.role === 'ASHA') && renderFieldDashboard()}

      <Modal visible={showCheckInSuccess} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Ionicons name="location" size={60} color={colors.success} />
            <Text style={styles.modalTitle}>Attendance Marked!</Text>
            <Text style={styles.modalSubtitle}>GPS Location Captured Successfully</Text>
            {currentCoords && (
              <Text style={styles.geoText}>Lat: {currentCoords.latitude.toFixed(6)}, Lon: {currentCoords.longitude.toFixed(6)}</Text>
            )}
            <TouchableOpacity 
              style={globalStyles.buttonPrimary} 
              onPress={() => setShowCheckInSuccess(false)}
            >
              <Text style={globalStyles.buttonText}>Dismiss</Text>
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
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: colors.white,
    fontSize: 22,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: colors.background,
    fontSize: 14,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sosButton: {
    backgroundColor: colors.danger,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginRight: 10,
  },
  sosText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 10,
    marginLeft: 4,
  },
  iconButton: {
    marginRight: 15,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.danger,
    borderWidth: 2,
    borderColor: colors.navy,
  },
  welcomeStrip: {
    backgroundColor: colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  welcomeText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '500',
  },
  summaryScroll: {
    paddingLeft: 15,
    marginVertical: 15,
  },
  summaryCard: {
    backgroundColor: colors.white,
    width: 140,
    padding: 15,
    borderRadius: 12,
    marginRight: 10,
    borderLeftWidth: 4,
    elevation: 3,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.navy,
  },
  summaryLabel: {
    fontSize: 10,
    color: '#666',
    marginTop: 4,
  },
  sectionHeader: {
    paddingHorizontal: 20,
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.navy,
  },
  logCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    marginHorizontal: 20,
    marginBottom: 10,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },
  logInfo: {
    marginLeft: 10,
  },
  logName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.navy,
  },
  logDetail: {
    fontSize: 11,
    color: '#666',
  },
  facilityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  facilityName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.navy,
  },
  facilityType: {
    fontSize: 12,
    color: '#666',
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  attendanceCard: {
    margin: 15,
    borderRadius: 16,
    padding: 20,
    elevation: 4,
  },
  attendanceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  attendanceStatusLight: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
  attendanceButton: {
    height: 45,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  attendanceButtonText: {
    fontWeight: 'bold',
  },
  referralHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  referralType: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.navy,
  },
  referralDate: {
    fontSize: 12,
    color: '#888',
  },
  referralDetails: {
    fontSize: 13,
    color: '#444',
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  taskText: {
    fontSize: 14,
    color: colors.navy,
    marginLeft: 10,
  },
  completedTask: {
    textDecorationLine: 'line-through',
    color: colors.gray,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    backgroundColor: colors.white,
    width: '80%',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.navy,
    marginVertical: 10,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  geoText: {
    fontSize: 11,
    color: colors.success,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    marginBottom: 20,
  },
  actionButton: {
    backgroundColor: colors.white,
    width: '30%',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },
  actionText: {
    fontSize: 10,
    color: colors.navy,
    fontWeight: 'bold',
    marginTop: 5,
  },
});

export default DashboardScreen;
