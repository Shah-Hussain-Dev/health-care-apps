import { useNavigation } from '@react-navigation/native';
import { StackNavigation } from 'navigation';
import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { ChevronRightIcon } from 'react-native-heroicons/solid';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

const HealthATMServicesList = ({item}) => {
    const {navigate} = useNavigation<StackNavigation>();
    return (
      <>
        <View
          className="justify-between py-2 flex-row items-center bg-black/30 dark:bg-white/30  rounded-lg  mb-3"
          style={{elevation: 4}}>
          <TouchableOpacity
            className="flex-row items-center gap-3 py-3 pl-4 flex-1"
            onPress={() => navigate('MedicalServiceDetails', {item})}>
            <View>
              <Image
                source={{uri: item?.icon_url}}
                style={{height: 50, width: 50}}
                resizeMode="contain"
              />
            </View>
            <View className="flex-1 ">
              <Text
                className="text-slate-800  "
                style={{fontSize: responsiveFontSize(2)}}>
                {item.name}
              </Text>
              <Text
                className="text-slate-500"
                numberOfLines={2}
                style={{fontSize: responsiveFontSize(1.3)}}>
                {item.description}
              </Text>
              {/* <Text className="h-[1px] bg-slate-200 my-1"></Text> */}
              {/* <Text
                className="text-slate-500  "
                style={{fontSize: responsiveFontSize(1.5)}}>
                {' '}
                Parameters Includes : {item?.parameter?.length}
              </Text> */}
            </View>
          </TouchableOpacity>
          <ChevronRightIcon
            size={20}
            color={'grey'}
            style={{marginRight: 5}}
            onPress={() =>  navigate('MedicalServiceDetails', {item})}
          />
        
        </View>
      </>
    );
  };

export default HealthATMServicesList