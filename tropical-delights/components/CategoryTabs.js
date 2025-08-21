import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const TABS = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'];

export default function CategoryTabs({ category, setCategory }) {
  return (
    <View style={styles.container}>
      {TABS.map(tab => {
        const isSelected = tab === category;

        return (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, isSelected && styles.selectedTab]}
            onPress={() => setCategory(tab)}
          >
            <Text style={[styles.label, isSelected && styles.selectedLabel]}>
              {tab}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 15,
  },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#cf7d5a',
  },
  selectedTab: {
    backgroundColor: '#cf7d5a',
  },
  label: {
    color: '#5a352c',
    fontSize: 14,
  },
  selectedLabel: {
    color: '#fee9d6',
    fontWeight: 'bold',
  },
});
