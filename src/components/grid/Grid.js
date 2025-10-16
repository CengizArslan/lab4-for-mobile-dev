import React from 'react';
import { View, Dimensions, StyleSheet } from 'react-native';

export const Grid = ({ columns = 2, children }) => {
  const windowWidth = Dimensions.get('window').width;
  const itemWidth = windowWidth / columns - 20; // spacing

  return (
    <View style={styles.grid}>
      {React.Children.map(children, (child, index) => (
        <View key={index} style={[styles.item, { width: itemWidth }]}>
          {child}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  item: {
    marginBottom: 20,
  },
});
