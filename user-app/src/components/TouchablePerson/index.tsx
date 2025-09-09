import React, {memo, useState} from 'react';
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import Text from 'elements/Text';
import {Colors} from 'configs';
import scale from 'utils/scale';
import {dataPerson} from 'type/healthyQuestion';
import {ICON} from 'images/Icon';
import Layout from 'elements/Layout/Layout';
import Theme from 'style/Theme';
import Line from 'elements/Layout/Line';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import MiniLoader from 'components/Loader/MiniLoader';
import AnimatedLottieView from 'lottie-react-native';
import {LOTTIE} from 'assets/lottifies';
import {AVATAR} from 'images/Avatar';
import {Avatar} from 'react-native-paper';
import Fonts from 'configs/Fonts';

interface TouchablePersonProps {
  data: Array<dataPerson>;
  isYou: boolean;
  isLoading: boolean;
  onPress: (item: dataPerson) => void;
  style: ViewStyle;
}

const TouchablePerson = memo((props: TouchablePersonProps) => {
  return (
    <Layout>
      {props.isLoading ? (
        <View style={styles.loadingContainer}>
          <MiniLoader />
        </View>
      ):
      <View className="mx-4 my-4">
      {props.data &&
        props.data.map((item: dataPerson, index: number) => {
          return (
            <View style={[styles.frameTouch]} key={index}>
              <TouchableOpacity
                style={styles.touch2}
                onPress={() => props.onPress(item)}>
                {item?.photo ? (
                  <Avatar.Image
                    size={responsiveWidth(16)}
                    source={{uri: item.photo}}
                  />
                ) : (
                  <Avatar.Image
                    size={responsiveWidth(16)}
                    source={AVATAR.dummy2}
                  />
                )}
              </TouchableOpacity>
              <Text
                size={responsiveFontSize(1.4)}
                lineHeight={scale(22)}
                bold
                center
                marginTop={scale(4)} style={{fontFamily:Fonts.SemiBold,}}>
                {item.name}
              </Text>
            </View>
          );
        })}
    </View>
      }
     
    </Layout>
  );
});

export default TouchablePerson;

const styles = StyleSheet.create({
  frameImg: {},
  img: {
    width: scale(32),
    height: scale(32),
    marginRight: scale(16),
    marginLeft: scale(8),
  },
  title: {
    fontSize: scale(14),
    textAlign: 'center',
    marginTop: responsiveHeight(2),
    fontWeight: 'bold',
  },

  frameFlat: {
    flexDirection: 'row',
    paddingHorizontal: responsiveWidth(5),
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexWrap: 'wrap',
  },
  frameTouch: {
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#dedede',
    borderRadius: 10,
    marginBottom: responsiveHeight(3),
  },

  touch1: {
    width: scale(72),
    height: scale(72),
    borderRadius: scale(16),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.DodgerBlue,
  },
  touch2: {
    width: responsiveWidth(18),
    height: responsiveWidth(18),
    borderRadius: responsiveWidth(9),
    justifyContent: 'center',
    alignItems: 'center',

    borderWidth: 1,
    borderColor: '#dedede',
    marginHorizontal: responsiveWidth(1.2),
  },
  contentHeaderIcon: {
    tintColor: Colors.TiffanyBlue,
    backgroundColor: Colors.TiffanyBlueOpacity,
    borderRadius: 4,
  },
  contentHeader: {
    ...Theme.flexRow,
    paddingHorizontal: 24,
    paddingBottom: 16,
    flexDirection: 'row',
    padding: scale(16),
    alignItems: 'center',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginVertical: responsiveHeight(2),
  },
});
