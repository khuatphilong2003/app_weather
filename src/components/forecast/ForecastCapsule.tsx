import {View, Text, Image, StyleSheet} from 'react-native';
import React, {useState} from 'react';
import {ForecastType, IForecast} from '#/models/Weather';
import {convertDateTo12HrFormat, getDayOfWeek} from '#/utils/DateHelper';
import {Canvas, RoundedRect, Shadow} from '@shopify/react-native-skia';
import {DEGREE_SYMBOL} from '#/utils/Constants';
import {fonts} from '#/assets/fonts';

interface ForecastCapsuleProps {
  forecast: IForecast;
  width: number;
  height: number;
  radius: number;
}

const ForecastCapsule = ({
  forecast,
  width,
  height,
  radius,
}: ForecastCapsuleProps) => {
  const {date, icon, probability, temperature, type} = forecast;
  const timeDateOpacityDisplay = (): [string, number] => {
    let opacity = 0;
    let timeOrDay = '';
    if (type === ForecastType.Hourly) {
      timeOrDay = convertDateTo12HrFormat(date);
      opacity = timeOrDay.toLowerCase() === 'now' ? 1 : 0.2;
    } else {
      const [dayOfWeek, isToday] = getDayOfWeek(date);
      timeOrDay = dayOfWeek;
      opacity = isToday ? 1 : 0.2;
    }
    return [timeOrDay, opacity];
  };
  const [timeToDisplay, capsuleOpacity] = timeDateOpacityDisplay();
  return (
    <View
      style={{
        width: width,
        height: height,
      }}>
      <Canvas
        style={{
          flex: 1,
          ...StyleSheet.absoluteFillObject,
        }}>
        <RoundedRect
          x={0}
          y={0}
          width={width}
          height={height}
          r={radius}
          color={`rgba(72,49,157,${capsuleOpacity})`}>
          <Shadow
            dx={1}
            dy={1}
            blur={0}
            color={'rgba(255,255,255,0.25)'}
            inner
          />
        </RoundedRect>
      </Canvas>
      <View
        style={{
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingVertical: 19,
          flex: 1,
        }}>
        <Text style={styles.time}>{timeToDisplay}</Text>
        <View>
          <Image
            source={icon}
            style={{
              width: width / 2,
              height: width / 2,
            }}
          />
          <Text style={styles.probability}>{probability}% </Text>
        </View>
        <Text style={styles.temperature}>
          {temperature}
          {DEGREE_SYMBOL}
        </Text>
      </View>
    </View>
  );
};

export default ForecastCapsule;

const styles = StyleSheet.create({
  time: {
    fontFamily: fonts.SEMIBOLD,
    fontSize: 15,
    lineHeight: 20,
    color: 'white',
  },
  probability: {
    fontFamily: fonts.SEMIBOLD,
    fontSize: 13,
    lineHeight: 18,
    color: '#40CBD8',
    textAlign: 'center',
  },
  temperature: {
    fontFamily: fonts.REGULAR,
    fontSize: 20,
    lineHeight: 24,
    color: 'white',
    letterSpacing: 0.38,
  },
});
