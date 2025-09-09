import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { CustomText } from 'components/Text/CustomText'
import { responsiveFontSize, responsiveWidth } from 'react-native-responsive-dimensions'
import { Colors } from 'configs'


type Props = {}

const ProgressChart = (props: Props) => {
    const data = {
        labels: ['Systolic', 'Diastolic', 'Pulse'], // optional
        data: [0.4, 0.6, 0.8],
        colors:["#ff2900", "#f2cf1f", "#00ff6b",]
      };
      const chartConfig = {
        backgroundGradientFrom: "white",
        backgroundGradientFromOpacity: 0,
        backgroundGradientTo: "white",
        backgroundGradientToOpacity: 0.5,
        color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
        strokeWidth: 2, // optional, default 3
        barPercentage: 0.5,
        useShadowColorFromDataset: false, // optional,
        propsForLabels:{
          fill:'black'
        }
      };
  return (
    <View>
    <View
            className="bg-white mx-4  justify-center items-center rounded-xl py-2 mt-5 pr-8"
            style={{elevation: 4,}}>
                   <CustomText
              variant="normal"
              fontWeight="semibold"
              style={{
                fontSize: responsiveFontSize(2),
                textAlign: 'center',
                marginTop: 15,
                lineHeight: 24,
                marginBottom: 10,
              }}
              color={Colors.Dark}>
             Blood Pressure
            </CustomText>
            <ProgressChart
              data={data}
              width={responsiveWidth(90)}
              height={220}
              strokeWidth={16}
              radius={32}
              chartConfig={chartConfig}
              withCustomBarColorFromData={true}
              hideLegend={false}
            />
          </View>
    </View>
  )
}

export default ProgressChart

const styles = StyleSheet.create({})