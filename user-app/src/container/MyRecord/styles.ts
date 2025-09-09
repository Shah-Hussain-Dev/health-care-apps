import {customStyles} from 'configs/Const';
import Colors from 'configs/Colors';
import {StyleSheet} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  linearGradient: {
    width: '100%',
    height: '100%',
    transform: [{rotate: '288deg'}],
  },
  reportContainer: {
    borderTopLeftRadius: customStyles.borderRadiusLayout,
    borderTopRightRadius: customStyles.borderRadiusLayout,
  },
  dayButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.DarkJungleGreenOpacity,
    borderColor: 'black',
    margin: 5,
    borderRadius: 50,
  },
  selectedDayButton: {
    backgroundColor: Colors.BlueCrayola,
  },
  dayText: {
    fontSize: responsiveFontSize(1.4),
  },
  selectedDayText: {
    color: 'white',
    fontWeight: 'bold',
  },
  selectedDateText: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
  },
  blur: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
