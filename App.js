import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  Dimensions,
  useColorScheme,
} from 'react-native';

// Example widgets (you can expand)
const Widget = ({ title, value, color }) => (
  <View style={[styles.widget, { backgroundColor: color }]}>
    <Text style={styles.widgetTitle}>{title}</Text>
    <Text style={styles.widgetValue}>{value}</Text>
  </View>
);

export default function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [windowWidth, setWindowWidth] = useState(Dimensions.get('window').width);

  // Listen for orientation changes / window size changes
  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setWindowWidth(window.width);
    });
    return () => subscription?.remove();
  }, []);

  // Calculate number of columns based on screen width
  const numColumns = windowWidth > 800 ? 3 : windowWidth > 500 ? 2 : 1;

  // Sample widgets
  const widgets = [
    { title: 'Sales', value: '$12,345', color: '#ff6b6b' },
    { title: 'Users', value: '1,234', color: '#6bcfff' },
    { title: 'Revenue', value: '$45,678', color: '#6bff95' },
    { title: 'Feedback', value: '321', color: '#ffa36b' },
    { title: 'Orders', value: '89', color: '#d36bff' },
  ];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: isDarkMode ? '#121212' : '#f5f5f5' }]}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={[styles.header, { color: isDarkMode ? '#fff' : '#000' }]}>
          Dashboard
        </Text>

        <View style={[styles.grid, { flexDirection: 'row', flexWrap: 'wrap' }]}>
          {widgets.map((widget, index) => (
            <View
              key={index}
              style={[
                styles.gridItem,
                { width: `${100 / numColumns}%` }, // Responsive column width
              ]}
            >
              <Widget {...widget} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  grid: {
    justifyContent: 'space-between',
  },
  gridItem: {
    padding: 8,
  },
  widget: {
    borderRadius: 12,
    padding: 16,
    minHeight: 120,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2, // shadow for Android
    shadowColor: '#000', // shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  widgetTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#fff',
  },
  widgetValue: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
});

