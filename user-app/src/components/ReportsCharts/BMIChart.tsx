import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize, responsiveHeight } from 'react-native-responsive-dimensions';
import { Colors } from 'configs';
import RNSpeedometer from 'react-native-speedometer';
import { CustomText } from 'components/Text/CustomText';

type Props = {
  data:any;
  referenceData:any;
}

const BMIChart = ({data,referenceData}: Props) => {
      // const [meterValue, setMeterValue] = useState(data.value);
  const meterValue = Math.floor(data.value);
  // console.log("referenceData-------------",referenceData)
  const modifyData = referenceData?.map((item) => {
    return {
      name: item.name,
      labelColor: item?.color,
      activeBarColor: item?.color,
    };
  });
    // console.log("modifyData",modifyData)
  return (
    <View>
       <View
            className=" mx-4 rounded-l-xl"
            style={{ height: responsiveHeight(25)}}>
           
            <RNSpeedometer
              value={meterValue}
              size={200}
              minValue={0}
              
              allowedDecimal={0}
              maxValue={100}
              easeDuration={500}
              labelStyle={{color: Colors.White}}
              labelNoteStyle={{fontSize: responsiveFontSize(2),textTransform:'uppercase',}}
              labels={modifyData}
             
            />
          </View>
    </View>
  )
}

export default BMIChart

const styles = StyleSheet.create({})