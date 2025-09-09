import {Colors} from 'configs';
import Fonts from 'configs/Fonts';
import {StyleSheet} from 'react-native';
import {responsiveWidth} from 'react-native-responsive-dimensions';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  cardContainer: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    position: 'relative',
    flex: 1,
    // height: responsiveHeight(80),
  },
  card: {
    backgroundColor: '#fff',
    borderLeftColor: Colors.primary,
    borderLeftWidth: 6,
    width: '90%',
    borderRadius: 4,
    elevation: 4,
    height: 'auto',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    alignSelf: 'center',
    padding: 15,
  },
  subHeading: {
    fontSize: 12,
    color: Colors.Gray,
    marginVertical: 3,
  },
  time: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.BlueCrayola,
  },
  distance: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.Dark,
  },
  iconContainer: {
    backgroundColor: Colors.primary,
    borderRadius: 100,
    height: 60,
    width: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reportIcon: {
    height: 40,
    width: 40,
    tintColor: '#ffffff',
  },
  address: {
    height: 25,
    width: 25,
    tintColor: 'gray',
  },
  cardContent: {
    marginLeft: 20,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(3),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  contentLabel: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: 'bold',
    fontFamily: Fonts.Regular,
  },
  subLabel: {
    color: Colors.Gray,
  },
  shimmerCard: {
    width: responsiveWidth(93),
    alignSelf: 'center',
    borderRadius: 15,
    marginVertical: 10,
    borderWidth: 1,
    padding: 12,
    borderColor: Colors.borderColor,
    height: 200, // Adjust the height based on your card's height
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
    marginBottom: 10,
  },
  textShimmerSmall: {
    height: 15,
    borderRadius: 5,
    marginTop: 10,
  },
  buttonShimmer: {
    flex: 1,
    marginTop: 10,
    width: '100%',
    borderRadius: 10,
    height: 45,
  },
});
