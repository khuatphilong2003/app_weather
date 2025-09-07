import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import ArcComponent from './elements/ArcComponent';
import useApplicationDimensions from '#/hooks/useApplicationDimensions';
import TabbarItem from './elements/TabbarItem';
import {useForecastSheetPosition} from '#/context/ForecastSheetContext';
import Animated, {interpolate, useAnimatedStyle} from 'react-native-reanimated';
import {BlurView} from '@react-native-community/blur';

const WeatherTab = () => {
  const TabbarHeight = 88;
  const {width, height} = useApplicationDimensions();
  const animatedPosition = useForecastSheetPosition();
  const animatedViewStyles = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            animatedPosition.value,
            [0, 1],
            [0, TabbarHeight + 20],
          ),
        },
      ],
    };
  });
  return (
    <Animated.View
      style={[
        {
          ...StyleSheet.absoluteFillObject,
          top: height - TabbarHeight,
        },
        animatedViewStyles,
      ]}>
      <View
        style={{
          height: TabbarHeight,
          ...StyleSheet.absoluteFillObject,
        }}>
        <ArcComponent height={TabbarHeight} width={width} />
        <TabbarItem />
      </View>
    </Animated.View>
  );
};

export default WeatherTab;
