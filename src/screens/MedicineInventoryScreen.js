import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, globalStyles } from '../theme/theme';
import { Ionicons } from '@expo/vector-icons';

const dummyData = [
  { id: '1', name: 'Paracetamol 500mg', qty: 1500, lowStock: false },
  { id: '2', name: 'Amoxicillin 250mg', qty: 200, lowStock: true },
  { id: '3', name: 'Ibuprofen 400mg', qty: 850, lowStock: false },
  { id: '4', name: 'Oral Rehydration Salts', qty: 50, lowStock: true },
  { id: '5', name: 'Cetirizine 10mg', qty: 400, lowStock: false },
];

export default function MedicineInventoryScreen() {
  const renderItem = ({ item }) => (
    <View style={[globalStyles.card, styles.itemCard]}>
      <View style={{ flex: 1 }}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={{ color: colors.gray, marginTop: 5 }}>Quantity: {item.qty}</Text>
      </View>
      
      <View style={styles.rightContent}>
        {item.lowStock && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Low Stock</Text>
          </View>
        )}
        <TouchableOpacity style={styles.updateBtn}>
          <Ionicons name="pencil" size={16} color={colors.white} />
          <Text style={styles.updateBtnText}>Update</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={[globalStyles.container, { padding: 15 }]}>
      <FlatList 
        data={dummyData}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  itemCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primaryDark,
  },
  rightContent: {
    alignItems: 'flex-end',
  },
  badge: {
    backgroundColor: colors.danger,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  badgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  updateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 5,
  },
  updateBtnText: {
    color: colors.white,
    marginLeft: 5,
    fontSize: 12,
  }
});
