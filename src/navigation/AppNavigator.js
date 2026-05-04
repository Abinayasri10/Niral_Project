import React, { useContext } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/theme';
import { AuthContext } from '../context/AuthContext';
import { DataProvider } from '../context/DataContext';

// Import Screens
import SplashScreen from '../screens/SplashScreen';
import RoleSelectionScreen from '../screens/RoleSelectionScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import DashboardScreen from '../screens/DashboardScreen';
import AttendanceScreen from '../screens/AttendanceScreen';
import ReportsScreen from '../screens/ReportsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import FacilityDetailScreen from '../screens/FacilityDetailScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import AlertDetailScreen from '../screens/AlertDetailScreen';
import EscalationScreen from '../screens/EscalationScreen';
import ServiceEntryScreen from '../screens/ServiceEntryScreen';
import TasksScreen from '../screens/TasksScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  const { user } = useContext(AuthContext);
  
  if (!user) return null;

  const role = user.role;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Dashboard') iconName = focused ? 'grid' : 'grid-outline';
          else if (route.name === 'Facilities') iconName = focused ? 'business' : 'business-outline';
          else if (route.name === 'Attendance') iconName = focused ? 'calendar' : 'calendar-outline';
          else if (route.name === 'Reports') iconName = focused ? 'bar-chart' : 'bar-chart-outline';
          else if (route.name === 'Services') iconName = focused ? 'medical' : 'medical-outline';
          else if (route.name === 'Tasks') iconName = focused ? 'list' : 'list-outline';
          else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.gray,
        tabBarStyle: {
          backgroundColor: colors.white,
          height: 65,
          paddingBottom: 10,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      
      {(role === 'DDHS' || role === 'BMO') && (
        <>
          <Tab.Screen name="Facilities" component={DashboardScreen} />
          <Tab.Screen name="Attendance" component={AttendanceScreen} />
          <Tab.Screen name="Reports" component={ReportsScreen} />
        </>
      )}

      {(role === 'MO' || role === 'Nurse') && (
        <>
          <Tab.Screen name="Attendance" component={AttendanceScreen} />
          <Tab.Screen name="Services" component={ServiceEntryScreen} />
        </>
      )}

      {(role === 'VHN' || role === 'ASHA') && (
        <>
          <Tab.Screen name="Tasks" component={TasksScreen} />
          <Tab.Screen name="Reports" component={ReportsScreen} />
        </>
      )}
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <DataProvider>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="SignUp" component={SignUpScreen} options={{ headerShown: false }} />
        <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
        
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
        <Stack.Screen name="FacilityDetail" component={FacilityDetailScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ headerShown: false }} />
        <Stack.Screen name="AlertDetail" component={AlertDetailScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Escalation" component={EscalationScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ServiceEntry" component={ServiceEntryScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </DataProvider>
  );
}
