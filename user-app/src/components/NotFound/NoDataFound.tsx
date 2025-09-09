import {View, Text, Image, StyleSheet} from 'react-native';
import React from 'react';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ICON} from 'images/Icon';
import Fonts from 'configs/Fonts';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {Colors} from 'configs';
import {PlusIcon} from 'react-native-heroicons/solid';

type Props = {
  title: string;
  showButton?: boolean;
  onPress?:()=>void;
};

const NoDataFound = ({title, showButton,onPress}: Props) => {
  return (
    <View className="mt-3  flex-1 items-center justify-center ">
      <Image
        source={ICON.noresult}
        style={{width: responsiveWidth(50), height: responsiveHeight(20)}}
        resizeMode="contain"
      />
      <Text
        className="text-red-500 mt-2 text-center "
        style={{
          fontSize: responsiveFontSize(1.7),
          maxWidth: responsiveWidth(80),
          fontFamily: Fonts.Regular,
          lineHeight: responsiveFontSize(3),
        }}>
        {title}
      </Text>
      {showButton ? (
        <TouchableOpacity
          onPress={onPress}
          // onPress={() => }
          style={styles.addButton}>
          <PlusIcon size={17} color={Colors.Malachite} />
          <Text style={styles.addButtonText}> Add New</Text>
        </TouchableOpacity>
      ) : null}
      
    </View>
  );
};

export default NoDataFound;
const styles = StyleSheet.create({
  addButton: {
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 50,
    borderColor: Colors.Malachite,
    borderWidth: 1,
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 20,
    alignItems: 'center',
  },
  addButtonText: {
    color: Colors.Malachite,
    fontSize: responsiveFontSize(1.7),
    lineHeight: responsiveFontSize(2.5),
    fontFamily: Fonts.Regular,
  },
});
