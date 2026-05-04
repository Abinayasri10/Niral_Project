import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/theme';

const TasksScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Daily Tasks</Text>
      </View>
      <View style={styles.content}>
        <Text>Task list will appear here based on community level assignments.</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { backgroundColor: colors.navy, height: 100, justifyContent: 'center', paddingHorizontal: 20, paddingTop: 40 },
  headerTitle: { color: colors.white, fontSize: 20, fontWeight: 'bold' },
  content: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center' }
});

export default TasksScreen;
