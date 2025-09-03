import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import ArcComponent from './elements/ArcComponent';
import useApplicationDimensions from '#/hooks/useApplicationDimensions';
import TabbarItem from './elements/TabbarItem';

const WeatherTab = () => {
  const TabbarHeight = 88;
  const {width, height} = useApplicationDimensions();
  return (
    <View
      style={{
        height: TabbarHeight,
        ...StyleSheet.absoluteFillObject,
        top: height - TabbarHeight,
      }}>
      <ArcComponent height={TabbarHeight} width={width} />
      <TabbarItem/>
    </View>
  );
};

export default WeatherTab;
