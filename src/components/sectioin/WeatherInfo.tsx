import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {DEGREE_SYMBOL} from '#/utils/Constants';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {IWeather} from '#/models/Weather';
import Animated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
} from 'react-native-reanimated';
import {useForecastSheetPosition} from '#/context/ForecastSheetContext';
import {fonts} from '#/assets/fonts';
interface WeatherInfoProps {
  weather: IWeather;
}

const WeatherInfo = ({weather}: WeatherInfoProps) => {
  const {top} = useSafeAreaInsets();
  const {city, temperature, condition, high, low} = weather;
  const myStyle = styles({top});
  const topMargin = 51;
  const weatherInfoMargin = top + topMargin;
  const animatedPosition = useForecastSheetPosition();
  const animatedViewStyles = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            animatedPosition.value,
            [0, 1],
            [0, -topMargin],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });
  const animatedTempTxtStyles = useAnimatedStyle(() => {
    return {
      fontSize: interpolate(animatedPosition.value, [0, 1], [96, 20]),
      opacity: interpolate(animatedPosition.value, [0, 0.5, 1], [1, 0, 1]),
      lineHeight: interpolate(animatedPosition.value, [0, 1], [96, 20]),
      color: interpolateColor(
        animatedPosition.value,
        [0, 1],
        ['white', 'rgba(235,235,245,0.6)'],
      ),
    };
  });
  const animatedMinMaxTxtStyles = useAnimatedStyle(() => {
    return {
      opacity: interpolate(animatedPosition.value, [0, 0.5], [1, 0]),
    };
  });
  const animatedSeperatorTxtStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(animatedPosition.value, [0, 0.5, 1], [0, 0, 1]),
    };
  });
  return (
    <Animated.View style={[myStyle.container, animatedViewStyles]}>
      <Animated.Text style={myStyle.textCity}>{city}</Animated.Text>
      <Animated.Text style={[myStyle.textTemperature, animatedTempTxtStyles]}>
        {temperature}
        {DEGREE_SYMBOL}
      </Animated.Text>
      <Animated.Text style={[myStyle.seperatorText, animatedSeperatorTxtStyle]}>
        |
      </Animated.Text>
      <Animated.Text style={myStyle.textCondition}>{condition}</Animated.Text>
      <Animated.Text style={[myStyle.textHigh, animatedMinMaxTxtStyles]}>
        H: {high}
        {DEGREE_SYMBOL} L:{low}
        {DEGREE_SYMBOL}
      </Animated.Text>
    </Animated.View>
  );
};

export default WeatherInfo;
const styles = ({top}: {top: number}) =>
  StyleSheet.create({
    container: {
      marginTop: top + 51,
      alignItems: 'center',
    },
    textCity: {
      color: 'white',
      fontSize: 34,
      lineHeight: 41,
    },
    textTemperature: {
      fontSize: 96,
      lineHeight: 96,
      color: 'white',
    },
    textCondition: {
      fontSize: 20,
      color: 'rgba(235,235,245,0.6)',
    },
    textHigh: {
      fontSize: 20,
      color: 'white',
      lineHeight: 20,
    },
    seperatorText: {
      fontSize: 20,
      color: 'rgba(235,235,245,0.6)',
      lineHeight: 20,
      fontFamily: fonts.SEMIBOLD,
    },
  });
