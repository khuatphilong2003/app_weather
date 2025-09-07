import {StatusBar, StyleSheet} from 'react-native';
import React from 'react';
import HomeBackground from '#/components/HomeBackground';
import WeatherTab from '#/components/tabar/WeatherTab';
import WeatherInfo from '#/components/sectioin/WeatherInfo';
import {cureentWeather} from '#/components/data/CurrentWeather';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import ForecastSheet from '#/components/sheet/ForecastSheet';
import HomeScreen from '#/screens/HomeScreens';
import BasicAnimated from '#/screens/BasicAnimated/BasicAnimated';
const App = () => {
  return (
    <SafeAreaProvider style={styles.flex1}>
      <GestureHandlerRootView style={styles.flex1}>
        <HomeScreen />
        {/* <BasicAnimated/> */}
        <StatusBar hidden={true} />
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  flex1: {
    flex: 1,
  },
});
