import {View} from 'react-native';
import React, {useEffect} from 'react';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
} from 'react-native-reanimated';

const BasicAnimated = () => {
  const SIZE = 200;
  const scale = useSharedValue(1);
  const borderRadius = useSharedValue(0);
  const squareCircleStyles = useAnimatedStyle(() => {
    return {
      transform: [
        {scale: scale.value},
        {
          translateY: interpolate(borderRadius.value, [0, 1], [-300, 100]),
        },
      ],
      borderRadius: borderRadius.value * SIZE,
    };
  });
  useEffect(() => {
    scale.value = withRepeat(withSpring(2), -1, true);
    borderRadius.value = withRepeat(withSpring(1), -1, true);
  }, []);
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Animated.View
        style={[
          {
            width: SIZE,
            height: SIZE,
            backgroundColor: 'blue',
          },
          squareCircleStyles,
        ]}></Animated.View>
    </View>
  );
};

export default BasicAnimated;
