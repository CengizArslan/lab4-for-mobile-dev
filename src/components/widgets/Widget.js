import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

export const Widget = React.memo(({ title, value }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: Platform.OS === 'ios' ? 16 : 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  title: { fontSize: 14, color: '#555' },
  value: { fontSize: 24, fontWeight: 'bold', marginTop: 8 },
});
