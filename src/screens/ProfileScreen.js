import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, globalStyles } from '../theme/theme';
import { AuthContext } from '../context/AuthContext';

const ProfileScreen = ({ navigation }) => {
  const { user, logout } = useContext(AuthContext);

  const hierarchyLevels = ['State', 'District', 'Block', 'PHC', 'Sub-Centre'];
  const userLevelIndex = user?.role === 'DDHS' ? 1 : 
                        user?.role === 'BMO' ? 2 : 
                        user?.role === 'Medical Officer' ? 3 : 
                        user?.role === 'Nurse/Staff' ? 3 : 4;

  const handleLogout = () => {
    logout();
    navigation.replace('Login');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>My Profile</Text>
          <TouchableOpacity>
            <Ionicons name="settings-outline" size={24} color={colors.white} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.profileSection}>
          <Ionicons name="person-circle" size={90} color={colors.white} />
          <Text style={styles.userName}>{user?.name}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>{user?.role}</Text>
          </View>
          <Text style={styles.locationText}>
            {user?.district} {user?.block ? `| ${user.block}` : ''}
          </Text>
        </View>
      </View>

      <View style={styles.hierarchyCard}>
        <Text style={styles.cardTitle}>Your Position in the System</Text>
        <View style={styles.chainContainer}>
          {hierarchyLevels.map((level, index) => (
            <View key={level} style={styles.chainItem}>
              <View style={[
                styles.chainNode, 
                index === userLevelIndex ? styles.activeNode : styles.inactiveNode
              ]}>
                {index === userLevelIndex && <View style={styles.innerNode} />}
              </View>
              <Text style={[
                styles.chainLabel, 
                index === userLevelIndex && styles.activeLabel
              ]}>{level}</Text>
              {index < hierarchyLevels.length - 1 && <View style={styles.chainLine} />}
            </View>
          ))}
        </View>
      </View>

      <View style={styles.infoCard}>
        <InfoRow icon="card-outline" label="Employee ID" value={user?.employeeId} />
        <InfoRow icon="call-outline" label="Phone" value="+91 98765 43210" />
        <InfoRow icon="calendar-outline" label="Joined Date" value="12 Jan 2024" />
        <InfoRow icon="business-outline" label="Department" value="Public Health" />
      </View>

      <View style={styles.settingsSection}>
        <SettingRow icon="lock-closed-outline" label="Change Password" />
        <SettingRow icon="language-outline" label="Language (English/Tamil)" />
        <SettingRow icon="notifications-outline" label="Notifications" toggle />
        <SettingRow icon="help-circle-outline" label="Help & Support" />
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <Text style={styles.versionText}>HealthPulse v1.0.4 | TN Health</Text>
    </ScrollView>
  );
};

const InfoRow = ({ icon, label, value }) => (
  <View style={styles.infoRow}>
    <Ionicons name={icon} size={20} color={colors.primary} />
    <View style={styles.infoTextContainer}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

const SettingRow = ({ icon, label, toggle }) => (
  <TouchableOpacity style={styles.settingRow}>
    <View style={styles.settingLeft}>
      <Ionicons name={icon} size={22} color={colors.navy} />
      <Text style={styles.settingLabel}>{label}</Text>
    </View>
    {toggle ? (
      <View style={styles.toggleOn} />
    ) : (
      <Ionicons name="chevron-forward" size={20} color="#ccc" />
    )}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.navy,
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    color: colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  profileSection: {
    alignItems: 'center',
  },
  userName: {
    color: colors.white,
    fontSize: 22,
    fontWeight: 'bold',
  },
  roleBadge: {
    backgroundColor: colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 5,
  },
  roleText: {
    color: colors.navy,
    fontSize: 12,
    fontWeight: 'bold',
  },
  locationText: {
    color: colors.background,
    fontSize: 13,
    marginTop: 8,
  },
  hierarchyCard: {
    backgroundColor: colors.white,
    margin: 16,
    borderRadius: 16,
    padding: 20,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.navy,
    marginBottom: 20,
  },
  chainContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
  },
  chainItem: {
    alignItems: 'center',
    width: '18%',
  },
  chainNode: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    backgroundColor: colors.white,
  },
  activeNode: {
    borderColor: colors.primary,
  },
  inactiveNode: {
    borderColor: '#ddd',
  },
  innerNode: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  chainLine: {
    position: 'absolute',
    top: 9,
    left: '60%',
    width: '100%',
    height: 2,
    backgroundColor: '#eee',
    zIndex: 1,
  },
  chainLabel: {
    fontSize: 9,
    color: '#aaa',
    marginTop: 8,
    textAlign: 'center',
  },
  activeLabel: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 10,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  infoTextContainer: {
    marginLeft: 15,
  },
  infoLabel: {
    fontSize: 10,
    color: '#888',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.navy,
  },
  settingsSection: {
    backgroundColor: colors.white,
    margin: 16,
    borderRadius: 16,
    padding: 10,
    elevation: 2,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 14,
    color: colors.navy,
    marginLeft: 12,
  },
  toggleOn: {
    width: 36,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
  },
  logoutBtn: {
    marginHorizontal: 16,
    marginVertical: 10,
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutText: {
    color: colors.danger,
    fontWeight: 'bold',
    fontSize: 16,
  },
  versionText: {
    textAlign: 'center',
    fontSize: 11,
    color: '#aaa',
    marginBottom: 40,
  },
});

export default ProfileScreen;
