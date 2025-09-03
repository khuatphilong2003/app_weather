import {View, Text} from 'react-native';
import React, {useState} from 'react';
import BottomSheet from '@gorhom/bottom-sheet';
import useApplicationDimensions from '#/hooks/useApplicationDimensions';
import ForecastSheetBackground from './ForecastSheetBackground';
import ForecastControl from './elements/ForecastControl';
import Sepator from './elements/Sepator';
import ForecastCapsule from '../forecast/ForecastCapsule';
import {hourly, weekly} from '../data/ForecastData';
import ForecastScroll from '../forecast/ForecastScroll';
import {ForecastType} from '#/models/Weather';
import AirQualityWidget from '../forecast/widgets/AirQualityWidget';
import UvIndexWidget from '../forecast/widgets/UvIndexWidget';

const ForecastSheet = () => {
  const {width, height} = useApplicationDimensions();
  const snapPoints = ['38.5%', '83%'];
  const smallWidgetSize = width / 2 - 20;
  const firtSnapPoint = height * (parseFloat(snapPoints[0]) / 100);
  const cornerRadius = 44;
  const capsuleRadius = 30;
  const capsuleHeight = height * 0.17;
  const capsuleWidth = width * 0.15;
  const [selectedForecastType, setSelectedForecastType] =
    useState<ForecastType>(ForecastType.Hourly);
  return (
    <BottomSheet
      snapPoints={snapPoints}
      handleIndicatorStyle={{
        width: 48,
        height: 5,
        backgroundColor: 'rgba(0,0,0,0,0.3)',
      }}
      backgroundComponent={() => (
        <ForecastSheetBackground
          width={width}
          height={firtSnapPoint}
          cornerRadius={cornerRadius}
        />
      )}>
      <>
        <ForecastControl onPress={type => setSelectedForecastType(type)} />
        <Sepator width={width} height={3} />
        <ForecastScroll
          capsuleWidth={capsuleWidth}
          capsuleHeight={capsuleHeight}
          capsuleRadius={capsuleRadius}
          forecasts={
            selectedForecastType === ForecastType.Hourly ? hourly : weekly
          }
        />
        <View
          style={{
            flex: 1,
            paddingTop: 30,
            paddingBottom: 50,
          }}>
          <AirQualityWidget width={width - 30} height={150} />
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'center',
              padding: 15,
              gap: 10,
            }}>
            <UvIndexWidget width={smallWidgetSize} height={smallWidgetSize} />
          </View>
        </View>
      </>
    </BottomSheet>
  );
};

export default ForecastSheet;
