import {ScrollView, View} from 'react-native';
import React, {useState} from 'react';
import BottomSheet from '@gorhom/bottom-sheet';
import useApplicationDimensions from '#/hooks/useApplicationDimensions';
import ForecastSheetBackground from './ForecastSheetBackground';
import ForecastControl from './elements/ForecastControl';
import Sepator from './elements/Sepator';
import {hourly, weekly} from '../data/ForecastData';
import ForecastScroll from '../forecast/ForecastScroll';
import {ForecastType} from '#/models/Weather';
import AirQualityWidget from '../forecast/widgets/AirQualityWidget';
import UvIndexWidget from '../forecast/widgets/UvIndexWidget';
import WindWidget from '../forecast/widgets/WindWidget';
import SunriseWidget from '../forecast/widgets/SunriseWidget';
import RainFallWidget from '../forecast/widgets/RainFallWidget';
import FeelsLikeWidget from '../forecast/widgets/FeelsLikeWidget';
import {useAnimatedReaction, useSharedValue} from 'react-native-reanimated';
import { useForecastSheetPosition } from '#/context/ForecastSheetContext';

const ForecastSheet = () => {
  const {width, height} = useApplicationDimensions();
  const snapPoints = ['38.5%', '83%'];
  const smallWidgetSize = width / 2 - 20;
  const firtSnapPoint = height * (parseFloat(snapPoints[0]) / 100);
  const secondSnapPoint = height * (parseFloat(snapPoints[1]) / 100);
  const minY = height - secondSnapPoint;
  const maxY = height - firtSnapPoint;
  const cornerRadius = 44;
  const capsuleRadius = 30;
  const capsuleHeight = height * 0.17;
  const capsuleWidth = width * 0.15;
  const [selectedForecastType, setSelectedForecastType] =
    useState<ForecastType>(ForecastType.Hourly);
  const currentPosition = useSharedValue(0);
  const animatedPosition = useForecastSheetPosition();
  const normalizedPosition = (postion: number) => {
    "worklet";
    return ((postion - maxY) / (maxY - minY)) * -1;
  };
  useAnimatedReaction(
    () => {
      return currentPosition.value;
    },
    cv => {
      animatedPosition.value = normalizedPosition(cv);
      
    },
  );
  return (
    <BottomSheet
      animatedPosition={currentPosition}
      animateOnMount={false}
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
        <ScrollView
          style={{
            flex: 1,
          }}
          contentContainerStyle={{
            paddingBottom: 10,
          }}>
          <View
            style={{
              height: capsuleHeight + 40,
              width: width,
            }}>
            <ForecastScroll
              capsuleWidth={capsuleWidth}
              capsuleHeight={capsuleHeight}
              capsuleRadius={capsuleRadius}
              forecasts={
                selectedForecastType === ForecastType.Hourly ? hourly : weekly
              }
            />
          </View>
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
              <WindWidget width={smallWidgetSize} height={smallWidgetSize} />
              <SunriseWidget width={smallWidgetSize} height={smallWidgetSize} />
              <RainFallWidget
                width={smallWidgetSize}
                height={smallWidgetSize}
              />
              <FeelsLikeWidget
                width={smallWidgetSize}
                height={smallWidgetSize}
              />
            </View>
          </View>
        </ScrollView>
      </>
    </BottomSheet>
  );
};

export default ForecastSheet;
