import {
  View,
  Text,
  useWindowDimensions,
  ImageBackground,
  Image,
  StyleSheet,
  ScaledSize,
  Dimensions,
} from 'react-native';
import React from 'react';
import {Canvas, LinearGradient, Rect, vec} from '@shopify/react-native-skia';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import useApplicationDimensions from '#/hooks/useApplicationDimensions';

const HomeBackground = () => {
  const dimensions = useApplicationDimensions();
  const {width, height} = dimensions;
  const myStyles = styles(dimensions);
  const smokeHeight = height * 0.6;
  const smokeOffsetY = height * 0.4;
  return (
    <View 
    style={{
        flex:1,
        ...StyleSheet.absoluteFillObject
    }}
    >
      <Canvas
        style={{
          flex: 1,
        }}>
        <Rect x={0} y={0} width={width} height={height}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(width, height)}
            colors={['#2E335A', '#1C1B33']}
          />
        </Rect>
      </Canvas>
      <ImageBackground
        source={require('#/assets/images/background.png')}
        style={{
          height: height,
          width: width,
        }}>
        <Canvas
          style={{
            height: smokeHeight,
            ...StyleSheet.absoluteFillObject,
            top: smokeOffsetY,
          }}>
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
      </ImageBackground>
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
