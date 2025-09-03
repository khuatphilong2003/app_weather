import {View, Text, Pressable, StyleSheet} from 'react-native';
import React from 'react';
import MapIcon from '../icons/MapIcon';
import ListIcon from '../icons/ListIcon';
import TrapezoidBackground from './TrapezoidBackground';
import useApplicationDimensions from '#/hooks/useApplicationDimensions';
import CircleButton from './CircleButton';

const TabbarItem = () => {
  const {width, height} = useApplicationDimensions();
  const trapezoiWidth = width * 0.68;
  const tranpezoiHeight = height * 0.12;
  const circleRadius = (tranpezoiHeight * 0.51) / 2;
  const buttonCenterX = width / 2 - circleRadius;
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 32,
        flexDirection: 'row',
      }}>
      <MapIcon />
      <TrapezoidBackground width={trapezoiWidth} height={tranpezoiHeight} />
      <Pressable
        style={{
          ...StyleSheet.absoluteFillObject,
          left: buttonCenterX,
          top: 6,
          width:circleRadius*2,
          height:circleRadius*2,
        }}>
        {({pressed}) => (
          <CircleButton radius={circleRadius} pressed={pressed} />
        )}
      </Pressable>

      <ListIcon />
    </View>
  );
};

export default TabbarItem;
