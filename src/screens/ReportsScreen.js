import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Modal, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, globalStyles } from '../theme/theme';
import { AuthContext } from '../context/AuthContext';
import { DataContext } from '../context/DataContext';
import { BarChart, LineChart } from 'react-native-chart-kit';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

const ReportsScreen = () => {
  const { user } = useContext(AuthContext);
  const { attendanceLogs, alerts, ashaReports, dailyServices } = useContext(DataContext);
  const [period, setPeriod] = useState('Weekly');
  const [exporting, setExporting] = useState(false);
  const screenWidth = Dimensions.get('window').width;

  const chartConfig = {
    backgroundGradientFrom: colors.white,
    backgroundGradientTo: colors.white,
    color: (opacity = 1) => `rgba(8, 131, 149, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(7, 25, 82, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.5,
    decimalPlaces: 0,
  };

  const attendanceData = {
    labels: ['MTP', 'POL', 'SUL', 'COI', 'VAL', 'ANN'],
    datasets: [{ data: [85, 78, 92, 88, 75, 82] }]
  };

  const opdTrendData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      data: [120, 150, 135, 160, 145, 180, 110],
      color: (opacity = 1) => `rgba(55, 183, 195, ${opacity})`,
    }]
  };

  const handleDownloadPDF = async () => {
    setExporting(true);
    try {
      const html = `
        <html>
          <head>
            <style>
              body { font-family: 'Helvetica', sans-serif; padding: 40px; color: #071952; }
              h1 { color: #088395; border-bottom: 2px solid #088395; padding-bottom: 10px; }
              .header { display: flex; justify-content: space-between; margin-bottom: 30px; }
              .stat-box { background: #EBF4F6; padding: 20px; border-radius: 10px; margin-bottom: 20px; }
              table { width: 100%; border-collapse: collapse; margin-top: 20px; }
              th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
              th { background-color: #071952; color: white; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>HealthPulse Monitoring Report</h1>
              <p>Generated on: ${new Date().toLocaleDateString()}</p>
            </div>
            <p><strong>Report Scope:</strong> ${user.role} | ${user.facility || 'District Level'}</p>
            
            <div class="stat-box">
              <h2>Executive Summary</h2>
              <p>Total Staff Present Today: ${attendanceLogs.filter(l => l.date === new Date().toLocaleDateString()).length}</p>
              <p>Active Alerts: ${alerts.length}</p>
              <p>Field Reports Submitted: ${ashaReports.length}</p>
            </div>

            <h2>Recent Attendance Logs</h2>
            <table>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Time</th>
                <th>Location</th>
              </tr>
              ${attendanceLogs.slice(0, 10).map(log => `
                <tr>
                  <td>${log.name}</td>
                  <td>${log.role}</td>
                  <td>${log.time}</td>
                  <td>${log.location}</td>
                </tr>
              `).join('')}
            </table>

            <p style="margin-top: 50px; font-size: 10px; color: #888; text-align: center;">
              This is a digitally generated report from HealthPulse NHM System.
            </p>
          </body>
        </html>
      `;

      const { uri } = await Print.printToFileAsync({ html });
      await Sharing.shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
    } catch (error) {
      Alert.alert('Error', 'Failed to generate PDF report.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Reports & Analytics</Text>
      </View>

      <View style={styles.scopeBanner}>
        <Ionicons name="location" size={16} color={colors.accent} />
        <Text style={styles.scopeText}>
          Scope: {user?.role === 'DDHS' ? 'District Oversight' : user?.block ? user.block + ' Block' : 'Facility Level'}
        </Text>
      </View>

      <View style={styles.summaryBanner}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{attendanceLogs.length}</Text>
          <Text style={styles.summaryLabel}>Total Logs</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{dailyServices.length}</Text>
          <Text style={styles.summaryLabel}>Service Updates</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{alerts.length}</Text>
          <Text style={styles.summaryLabel}>Alerts</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Attendance % by Block</Text>
        <BarChart
          data={attendanceData}
          width={screenWidth - 30}
          height={220}
          chartConfig={chartConfig}
          verticalLabelRotation={30}
          fromZero
          style={styles.chart}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>OPD Trend (Last 7 Days)</Text>
        <LineChart
          data={opdTrendData}
          width={screenWidth - 30}
          height={220}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Submissions</Text>
        {ashaReports.slice(0, 3).map(report => (
          <View key={report.id} style={styles.reportCard}>
            <Text style={styles.cardName}>{report.submittedBy}</Text>
            <Text style={styles.cardSub}>{report.type} | {report.date}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity 
        style={styles.downloadBtn} 
        onPress={handleDownloadPDF}
        disabled={exporting}
      >
        {exporting ? <ActivityIndicator color="white" /> : (
          <>
            <Ionicons name="download-outline" size={20} color={colors.white} />
            <Text style={styles.downloadText}>Export Data to PDF</Text>
          </>
        )}
      </TouchableOpacity>
    </ScrollView>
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
  scopeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#07195210',
  },
  scopeText: {
    fontSize: 12,
    color: colors.navy,
    marginLeft: 5,
    fontWeight: '500',
  },
  summaryBanner: {
    flexDirection: 'row',
    backgroundColor: colors.navy,
    paddingVertical: 20,
    margin: 15,
    borderRadius: 16,
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
  },
  summaryLabel: {
    fontSize: 10,
    color: colors.accent,
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 15,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.navy,
    marginBottom: 15,
  },
  chart: {
    borderRadius: 16,
    paddingRight: 15,
  },
  reportCard: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: colors.primary,
    elevation: 2,
  },
  cardName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.navy,
  },
  cardSub: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  downloadBtn: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    margin: 20,
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  downloadText: {
    color: colors.white,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default ReportsScreen;
