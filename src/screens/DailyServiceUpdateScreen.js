import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { colors, globalStyles } from '../theme/theme';

export default function DailyServiceUpdateScreen({ navigation }) {
  const [opCount, setOpCount] = useState('');
  const [maternalCases, setMaternalCases] = useState('');
  const [childHealth, setChildHealth] = useState('');

  const handleSubmit = () => {
    alert('Daily service updated successfully!');
    navigation.goBack();
  };

  return (
    <ScrollView style={[globalStyles.container, { padding: 15 }]}>
      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>OP Patients Count</Text>
        <TextInput 
          style={[globalStyles.input, { marginTop: 10 }]}
          placeholder="Enter total count"
          keyboardType="numeric"
          value={opCount}
          onChangeText={setOpCount}
        />

        <Text style={globalStyles.subtitle}>Maternal Cases</Text>
        <TextInput 
          style={[globalStyles.input, { marginTop: 10 }]}
          placeholder="Enter number of cases"
          keyboardType="numeric"
          value={maternalCases}
          onChangeText={setMaternalCases}
        />

        <Text style={globalStyles.subtitle}>Child Health Data</Text>
        <TextInput 
          style={[globalStyles.input, { marginTop: 10 }]}
          placeholder="Immunizations, checkups, etc."
          multiline
          numberOfLines={4}
          value={childHealth}
          onChangeText={setChildHealth}
        />

        <TouchableOpacity 
          style={globalStyles.buttonPrimary}
          onPress={handleSubmit}
        >
          <Text style={globalStyles.buttonText}>Submit Data</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
