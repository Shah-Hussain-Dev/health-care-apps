import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {BasicReportType} from 'type/reports/basicReportType';
import {CustomText} from 'components/Text/CustomText';
import CircularProgress from 'react-native-circular-progress-indicator';
import { Colors } from 'configs';
import { TouchableHighlightComponent } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigation } from 'navigation';
import moment from 'moment';
import { formatTimestamp } from 'utils/time/formatDate';
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from 'react-native-heroicons/solid';
import { getValueColor } from 'utils/reportColorMapping/reportColorMapping';
import { responsiveFontSize, responsiveWidth } from 'react-native-responsive-dimensions';

type Props = {
  data: BasicReportType;
};

 
  
const BasicReportCard = ({data}: Props) => {
    const progressColor = getValueColor(data.healthscore);
    const titleColor = getValueColor(data.healthscore);
   const {navigate} =  useNavigation<StackNavigation>();
 
  return (
    <TouchableOpacity className="bg-white  my-2 mx-4 py-4 px-2" style={{elevation:4,borderLeftColor:titleColor,borderLeftWidth:4,borderRadius:5}}  onPress={()=>navigate("ShowReport",{item:data})}>
      <View className="flex-row items-center justify-between " >
        <View className='pl-2 flex-1 pr-2'>
        <CustomText variant="normal"  color={Colors.BlueCrayola}>Basic Health Report </CustomText>
        <CustomText variant="small"  color={Colors.Dark} className='my-2'>{data.parameters?.length} Parameters Included </CustomText>
       
        <CustomText variant="small" color={Colors.Gray}>{formatTimestamp(data?.timeStamp)} </CustomText>
        <TouchableOpacity onPress={()=>navigate("ShowReport",{item:data})}  className=' flex-row items-center py-1 mt-1 ' style={{}} >
        <CustomText lineHeight={responsiveFontSize(2)} variant="small" color={Colors.BlueCrayola}>View Insights</CustomText>
        <ArrowRightIcon size={12} color={Colors.BlueCrayola} style={{marginLeft:4}}/>
        </TouchableOpacity>
        </View>
        <View className='flex-row  items-center '>
          <CircularProgress
            value={data?.healthscore}
            radius={35}
            progressValueColor={titleColor}
            duration={1200}
            
            inActiveStrokeOpacity={0.5}
            activeStrokeColor={getValueColor(data?.healthscore)} // Set activeStrokeColor using getValueColor

            // strokeColorConfig={colorMapping}
            title={'Score'}
            titleColor={titleColor}
            titleStyle={{ fontWeight: 'bold' }}
          />
          <ChevronRightIcon size={20} color={Colors.Gray} style={{marginLeft:4}}/>
        </View>
      </View>
     
    </TouchableOpacity>
  );
};

export default BasicReportCard;

const styles = StyleSheet.create({});
