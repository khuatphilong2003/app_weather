import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { DEGREE_SYMBOL } from '#/utils/Constants'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { IWeather } from '#/models/Weather'

interface WeatherInfoProps {
    weather: IWeather
}

const WeatherInfo = ({weather}:WeatherInfoProps) => {
    const {top} = useSafeAreaInsets();
    const {city,temperature,condition,high,low} = weather
    const myStyle = styles({top})
  return (
    <View style={myStyle.container}>
      <Text style={myStyle.textCity}>{city}</Text>
      <Text style={myStyle.textTemperature}>{temperature}{DEGREE_SYMBOL}</Text>
      <Text style={myStyle.textCondition}>{condition}</Text>
      <Text style={myStyle.textHigh}>H: {high}{DEGREE_SYMBOL}  L:{low}{DEGREE_SYMBOL}</Text>
    </View>
  )
}

export default WeatherInfo
const styles = ({top}:{top: number})=>StyleSheet.create(
    {
        container:{
            marginTop:top+51,
            alignItems:'center'
        },
        textCity:{
            color:'white',
            fontSize:34,
            lineHeight:41
        },
        textTemperature:{
            fontSize:96,
            lineHeight:96,
            color:'white'
        },
        textCondition:{
            fontSize:20,
            color:'rgba(235,235,245,0.6)'
        },
        textHigh:{
            fontSize:20,
            color:'white',
            lineHeight:20
        }
    }
)