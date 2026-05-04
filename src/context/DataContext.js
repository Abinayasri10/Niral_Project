import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { facilities as initialFacilities, attendanceLogs as initialLogs, alerts as initialAlerts, ashaReports as initialAshaReports } from '../data/mockData';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [facilities, setFacilities] = useState(initialFacilities);
  const [attendanceLogs, setAttendanceLogs] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [ashaReports, setAshaReports] = useState([]);
  const [dailyServices, setDailyServices] = useState([]);

  // Load data from Storage on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const storedLogs = await AsyncStorage.getItem('attendanceLogs');
      const storedAlerts = await AsyncStorage.getItem('alerts');
      const storedAshaReports = await AsyncStorage.getItem('ashaReports');
      const storedDailyServices = await AsyncStorage.getItem('dailyServices');

      if (storedLogs) setAttendanceLogs(JSON.parse(storedLogs));
      else setAttendanceLogs(initialLogs);

      if (storedAlerts) setAlerts(JSON.parse(storedAlerts));
      else setAlerts(initialAlerts);

      if (storedAshaReports) setAshaReports(JSON.parse(storedAshaReports));
      else setAshaReports(initialAshaReports);

      if (storedDailyServices) setDailyServices(JSON.parse(storedDailyServices));
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const addAttendance = async (log) => {
    const newLogs = [log, ...attendanceLogs];
    setAttendanceLogs(newLogs);
    await AsyncStorage.setItem('attendanceLogs', JSON.stringify(newLogs));
  };

  const addAlert = async (alert) => {
    const newAlerts = [alert, ...alerts];
    setAlerts(newAlerts);
    await AsyncStorage.setItem('alerts', JSON.stringify(newAlerts));
  };

  const addDailyService = async (service) => {
    const newServices = [service, ...dailyServices];
    setDailyServices(newServices);
    await AsyncStorage.setItem('dailyServices', JSON.stringify(newServices));
    
    // Auto-create an alert for higher officials when a service is updated
    const notification = {
      id: Date.now().toString(),
      type: 'Service Update',
      title: 'New Service Data',
      message: `New data submitted by ${service.submittedBy} at ${service.facility}`,
      time: 'Just now',
      severity: 'low',
      read: false
    };
    addAlert(notification);
  };

  const addAshaReport = async (report) => {
    const newReports = [report, ...ashaReports];
    setAshaReports(newReports);
    await AsyncStorage.setItem('ashaReports', JSON.stringify(newReports));
  };

  return (
    <DataContext.Provider value={{
      facilities,
      attendanceLogs,
      alerts,
      ashaReports,
      dailyServices,
      addAttendance,
      addAlert,
      addDailyService,
      addAshaReport
    }}>
      {children}
    </DataContext.Provider>
  );
};
