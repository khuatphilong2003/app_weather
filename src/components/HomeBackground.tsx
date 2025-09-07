import {
  View,
  Text,
  useWindowDimensions,
  ImageBackground,
  Image,
  StyleSheet,
  ScaledSize,
  Platform,
} from 'react-native';
import React from 'react';
import {Canvas, LinearGradient, Rect, vec} from '@shopify/react-native-skia';
import useApplicationDimensions from '#/hooks/useApplicationDimensions';
import {useForecastSheetPosition} from '#/context/ForecastSheetContext';
import Animated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  useAnimatedReaction,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';

const HomeBackground = () => {
  const dimensions = useApplicationDimensions();
  const {width, height} = dimensions;
  const myStyles = styles(dimensions);
  const smokeHeight = height * 0.6;
  const smokeOffsetY = height * 0.4;
  const animatedPosition = useForecastSheetPosition();
  const AnimatedImgBkg = Animated.createAnimatedComponent(ImageBackground);
  const AnimatedCanvas = Animated.createAnimatedComponent(Canvas);
  const animatedImgBkgStyles = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            animatedPosition.value,
            [0, 1],
            [0, -height],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });
  const leftBkgColor = useSharedValue('#2E335A');
  const rightBkgColor = useSharedValue('#1C1B33');
  const bkgColors = useDerivedValue(()=>{
    if(Platform.OS === 'ios'){
    leftBkgColor.value = interpolateColor(animatedPosition.value,[0,1],['#2E335A','#422E5A']);
   
    }
    else{
      leftBkgColor.value = animatedPosition.value > 0.5 ? '#422E5A' : '#2E335A';
    }
     return [leftBkgColor.value,rightBkgColor.value]; 
  })
  const animatedCanvasSmokeStyles= useAnimatedStyle(() => {
    return {
      opacity: interpolate(
        animatedPosition.value,
        [0, 0.1],
        [1, 0],
        Extrapolation.CLAMP,
      ),
    };
  });

  useAnimatedReaction(
    () => {
      return animatedPosition.value;
    },
    cv => {
      console.log(cv);
    },
  );

  return (
    <View
      style={{
        flex: 1,
        ...StyleSheet.absoluteFillObject,
      }}>
      <Canvas
        style={{
          ...StyleSheet.absoluteFillObject,
        }}>
        <Rect x={0} y={0} width={width} height={height}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(width, height)}
            colors={bkgColors}
          />
        </Rect>
      </Canvas>
      <AnimatedImgBkg
        source={require('#/assets/images/background.png')}
        style={[
          {
            height: '100%',
          },
          animatedImgBkgStyles,
        ]}>
        <Canvas
          style={[{
            height: smokeHeight,
            ...StyleSheet.absoluteFillObject,
            top: smokeOffsetY,
          },]}>
          <Rect x={0} y={0} width={width} height={smokeHeight}>
            <LinearGradient
              start={vec(width / 2, 0)}
              end={vec(width / 2, smokeHeight)}
              colors={['rgba(58, 63, 84, 0)', 'rgba(58, 63, 84, 1)']}
              positions={[-0.12, 0.54]}
            />
          </Rect>
        </Canvas>
        <Image
          source={require('#/assets/images/house.png')}
          style={myStyles.houseImage}
          resizeMode="contain"
        />
      </AnimatedImgBkg>
    </View>
  );
};

export default HomeBackground;
const styles = ({width}: ScaledSize) =>
  StyleSheet.create({
    houseImage: {
      height: width,
      width: width,
      ...StyleSheet.absoluteFillObject,
      top: '36%',
    },
  });
