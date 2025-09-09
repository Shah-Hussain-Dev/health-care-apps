// styles.js
import { isTablet } from '@/utils/utils';
import { Dimensions, StyleSheet } from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveFontSize as rf,
  responsiveHeight as rh,
  responsiveWidth as rw,
} from 'react-native-responsive-dimensions';
const dimensions = {
  width: Dimensions.get('window').width,
  height: Dimensions.get('window').height,
};

const customStyles = StyleSheet.create({
  // Typography
  heading: {
    fontSize: rf(3), // ≈ 24-28px
    fontWeight: '700',
    color: '#111827',
  },
  subheading: {
    fontSize: rf(2.4),
    fontWeight: '600',
    color: '#1F2937',
  },
  text: {
    fontSize: rf(2),
    fontWeight: '400',
    color: '#374151',
  },
  caption: {
    fontSize: rf(1.6),
    fontWeight: '300',
    color: '#6B7280',
  },

  // Buttons
  button: {
    height: rh(6),
    borderRadius: rw(2),
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: rw(5),
  },
  buttonText: {
    fontSize: rf(2),
    fontWeight: '600',
    color: '#FFFFFF',
  },

  // Input fields
  input: {
    height: rh(6),
    borderRadius: rw(1.5),
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingHorizontal: rw(4),
    fontSize: rf(2),
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },

  // Card
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: rw(2),
    padding: rh(2),
    marginVertical: rh(1),
    elevation: 3, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  // Container
  container: {
    flex: 1,
    padding: rw(5),
    backgroundColor: '#F9FAFB',
  },

  // Row
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Center
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Separator
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: rh(1),
  },

  // Avatar
  avatar: {
    width: rw(20),
    height: rw(20),
    borderRadius: rw(10),
    resizeMode: 'cover',
  },

  // Modal sheet
  modalSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: rw(5),
    borderTopRightRadius: rw(5),
    padding: rh(2),
    minHeight: rh(30),
  },

  // Shadow utility
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  max: {
    flex: 1,
  },
  buttonHolder: {
    height: 100,
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  title: {
    fontSize: responsiveFontSize(isTablet ? 2.2 : 3
    ),
    fontWeight: '700',
    textAlign: 'center',
    color: '#000',
    marginBottom: responsiveHeight(1.5),
  },
  // button: {
  //   paddingHorizontal: 20,
  //   paddingVertical: 10,
  //   backgroundColor: '#0093E9',
  //   borderRadius: 25,
  // },
  // buttonText: {
  //   color: '#fff',
  // },
  fullView: {
    width: dimensions.width,
    height: dimensions.height - 100,
  },
  remoteContainer: {
    width: '100%',
    height: 150,
    position: 'absolute',
    top: 5,
  },
  remote: {
    width: 150,
    height: 150,
    marginHorizontal: 2.5,
  },
  noUserText: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    color: '#0093E9',
  },
  padding: {
    paddingHorizontal: 2.5,
  },
});

export default customStyles;

export const COLORS = {
    primary:"#009cd5",
    mutedText:"#dedede",
    background: "#f5f5f5",
    text: "#333333",
    border: "#eeeeee",
    black:"#000"
}
