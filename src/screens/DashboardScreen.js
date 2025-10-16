import React from 'react';
import { ScrollView, View } from 'react-native';
import { Grid } from '../components/grid/grid';
import { Widget } from '../components/widgets/Widget';
import { useDeviceOrientation } from '@react-native-community/hooks';
import { useWindowDimensions } from 'react-native';
import { useEffect, useState } from 'react';

export const DashboardScreen = () => {
  const { landscape } = useDeviceOrientation();
  const columns = landscape ? 4 : 2; // more columns in landscape

const { width } = useWindowDimensions();
const isSmallScreen = width < 600;
const isMediumScreen = width >= 600 && width < 1024;
const [isLandscape, setIsLandscape] = useState(width > height);

useEffect(() => {
  const subscription = Dimensions.addEventListener('change', ({ window }) => {
    setIsLandscape(window.width > window.height);
  });
  return () => subscription?.remove();
}, []);

const containerStyle = {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
};
const cardStyle = {
  width: isSmallScreen ? '100%' : '48%', // 2 columns on larger screens
};

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <Grid columns={columns}>
        <Widget title="Users" value={1200} />
        <Widget title="Revenue" value="$34K" />
        <Widget title="Orders" value={350} />
        <Widget title="Feedback" value="87%" />
      </Grid>

      {/* Example: Another section */}
      <Grid columns={columns}>
        <Widget title="Visitors" value={4300} />
        <Widget title="Subscriptions" value={980} />
      </Grid>
    </ScrollView>
  );
};
