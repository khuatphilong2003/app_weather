import {View, Text} from 'react-native';
import React from 'react';
import {IForecast} from '#/models/Weather';
import {ScrollView} from 'react-native-gesture-handler';
import ForecastCapsule from './ForecastCapsule';

interface ForecastScrollProps {
  forecasts: IForecast[];
  capsuleWidth: number;
  capsuleHeight: number;
  capsuleRadius: number;
}

const ForecastScroll = ({
  forecasts,
  capsuleHeight,
  capsuleWidth,
  capsuleRadius,
}: ForecastScrollProps) => {
  return (
    <ScrollView
      horizontal
      style={{
        height: capsuleHeight,
        paddingLeft: 20,
        paddingTop: 20,
        paddingBottom: 10,
        backgroundColor: 'blue',
      }}>
      <View style={{height: capsuleHeight, flexDirection: 'row', gap: 12}}>
        {forecasts.map((item, index) => (
          <ForecastCapsule
            width={capsuleWidth}
            height={capsuleHeight}
            radius={capsuleRadius}
            forecast={item}
            key={index}
          />
        ))}
      </View>
    </ScrollView>
  );
};

export default ForecastScroll;
