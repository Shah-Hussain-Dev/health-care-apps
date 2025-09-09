import { Colors } from 'configs';
import React from 'react';
import { View, StyleSheet } from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import { responsiveWidth } from 'react-native-responsive-dimensions';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder'

const ShimmerPlaceHolder = createShimmerPlaceholder(LinearGradient)
const DoctorListLoading = ({ item = 4 }: { item: number }) => {
    const shimmerItems = Array.from({ length: item });
  
    return (
      <View>
        {shimmerItems.map((_, index) => (
            <View style={styles.shimmerCard} key={index}>
                <View style={styles.cardContent}>
                <ShimmerPlaceHolder style={styles.imageShimmer}   />
                <View style={styles.textShimmerContainer}>
                <ShimmerPlaceHolder style={styles.textShimmer}   />
                <ShimmerPlaceHolder style={styles.textShimmer}   />
                <ShimmerPlaceHolder style={styles.textShimmer}   />
                <ShimmerPlaceHolder style={styles.textShimmer}   />
                </View>
                </View>
                <ShimmerPlaceHolder style={styles.buttonShimmer}   />
            </View>
         
        ))}
      </View>
    );
  };

const styles = StyleSheet.create({
  shimmerCard: {
    width: responsiveWidth(93),
    alignSelf: 'center',
    borderRadius: 15,
    marginVertical: 10,
    borderWidth:1,
    padding:12,
    borderColor:Colors.borderColor,
    height: 200, // Adjust the height based on your card's height
  },
  cardContent: {
    flexDirection: 'row',
    // padding: 15,
    alignContent:'center'
  },
  imageShimmer: {
    width: 90,
    height: 110,
    borderRadius: 10,
  },
  textShimmerContainer: {
    flex: 1,
    marginLeft: 15,
    // justifyContent: 'space-between',
  },
  textShimmer: {
    height: 20,
    borderRadius: 20,
   marginBottom:10
  },
  textShimmerSmall: {
    height: 15,
    borderRadius: 5,
    marginTop: 10,
  },
  buttonShimmer:{
    flex: 1,
    marginTop: 10,
    width: "100%",
    borderRadius: 10,
    height:45
  }
});

export default DoctorListLoading;
