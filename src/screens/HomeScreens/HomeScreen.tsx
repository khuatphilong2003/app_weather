import {View, Text} from 'react-native';
import React from 'react';
import {cureentWeather} from '#/components/data/CurrentWeather';
import HomeBackground from '#/components/HomeBackground';
import WeatherInfo from '#/components/sectioin/WeatherInfo';
import ForecastSheet from '#/components/sheet/ForecastSheet';
import WeatherTab from '#/components/tabar/WeatherTab';
import { ForecastSheetProvider } from '#/context/ForecastSheetContext';

const HomeScreen = () => {
  return (
    <ForecastSheetProvider>
      <HomeBackground />
      <WeatherInfo weather={cureentWeather} />
      <ForecastSheet />
      <WeatherTab />
    </ForecastSheetProvider>
  );
};

export default HomeScreen;
