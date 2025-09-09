import {CustomText} from 'components/Text/CustomText';
import {Colors} from 'configs';
import React, {useRef} from 'react';
const moment = require('moment');
import {View} from 'react-native';
import {BarChart} from 'react-native-gifted-charts'; // Changed import
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
type PropsType = {
  data: any;
};
const ChartComponent: React.FC<PropsType> = ({data}) => {
  const ref = useRef(null);

  // Ensure that the data does not contain any NaN or undefined values
  const sanitizedData = data.filter(
    point => point.value != null && !isNaN(point.value),
  );

  if (sanitizedData.length === 0) {
    return (
      <View>
        <CustomText className="text-red">No valid data available</CustomText>
      </View>
    );
  }

  return (
    <View>
      <View style={{width: responsiveWidth(90)}}>
        <BarChart
          data={sanitizedData}
          width={responsiveWidth(80)}
          height={responsiveHeight(40)}
          barWidth={20}
          frontColor={Colors.BlueCrayola}
          xAxisLabelTextStyle={{
            fontSize: 10,
            fontWeight: 'bold',
            color: Colors.White,
          }}
          yAxisTextStyle={{
            fontSize: 10,
            fontWeight: 'bold',
            color: Colors.White,
          }}
          xAxisColor={Colors.White}
          yAxisColor={Colors.White}
          showGradient
          gradientColor={Colors.primary}
          yAxisLabelWidth={30}
        />
      </View>
    </View>
  );
};

export default ChartComponent;
