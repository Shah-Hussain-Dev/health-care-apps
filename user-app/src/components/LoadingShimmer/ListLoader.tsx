import { Colors } from 'configs';
import { useTheme } from 'configs/theme/ThemeProvider';
import React from 'react';
import { View, StyleSheet } from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import { responsiveWidth } from 'react-native-responsive-dimensions';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

const ShimmerPlaceHolder = createShimmerPlaceholder(LinearGradient);

interface ListLoaderProps {
  item: number;
  imageSize?: number;
  imageStyle?: object;
  textShimmerCount?: number;
  textShimmerStyle?: object;
  cardStyle?: object;
  cardContentStyle?: object;
  textShimmerContainerStyle?: object;
}

const ListLoader = ({
  item = 4,
  imageSize = 90,
  imageStyle = {},
  textShimmerCount = 3,
  textShimmerStyle = {},
  cardStyle = {},
  cardContentStyle = {},
  textShimmerContainerStyle = {},
}: ListLoaderProps) => {
  const shimmerItems = Array.from({ length: item });
  const {theme} = useTheme();
  return (
    <View>
      {shimmerItems.map((_, index) => (
        <View style={[styles.shimmerCard, cardStyle,{backgroundColor:theme.glassBackground}]} key={index}>
          <View style={[styles.cardContent, cardContentStyle]}>
            <ShimmerPlaceHolder
              style={[styles.imageShimmer, { width: imageSize, height: imageSize }, imageStyle]}
            />
            <View style={[styles.textShimmerContainer, textShimmerContainerStyle,]}>
              {Array.from({ length: textShimmerCount }).map((_, i) => (
                <ShimmerPlaceHolder
                  key={i}
                  style={[styles.textShimmer, textShimmerStyle]}
                />
              ))}
            </View>
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  shimmerCard: {
    width: responsiveWidth(93),
    alignSelf: 'center',
    borderRadius: 10,
    marginVertical: 10,
    // borderWidth: 1,
    padding: 12,
    // borderColor: Colors.borderColor,
  },
  cardContent: {
    flexDirection: 'row',
    alignContent: 'center',
  },
  imageShimmer: {
    borderRadius: 10,
  },
  textShimmerContainer: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
    marginTop:5
    // width:'100%'
  },
  textShimmer: {
    height: 15,
    borderRadius: 20,
    marginBottom: 10,
  },
});

export default ListLoader;