import React, {memo} from 'react';
import {View, StyleSheet, Image, ScrollView, Animated} from 'react-native';
import Text from 'elements/Text';
import {Colors} from 'configs';
import Theme from 'style/Theme';
import ButtonIcon from 'elements/Buttons/ButtonIcon';
import scale from 'utils/scale';
import Dots from './Dots';
import ProfileItem from './ProfileItem';
import LinearColors from 'elements/LinearColors';
import ButtonText from 'elements/Buttons/ButtonText';
import {ICON} from 'images/Icon';
import Container from 'elements/Layout/Container';
import Layout from 'elements/Layout/Layout';
import {Divider} from 'react-native-paper';
import { CustomText } from 'components/Text/CustomText';

interface AboutProps {
  doctorProfile: any;
}

const About = memo(({doctorProfile}: AboutProps) => {
  const scrollX = React.useRef(new Animated.Value(0)).current;
  const handleReadMore = React.useCallback(() => {}, []);

  return (
    <Container style={styles.container}>
      <CustomText lineHeight={20} size={17} bold marginLeft={16} marginTop={20}>
        Basic Information
      </CustomText>
      <ProfileItem icon={'doctor'} title={'About me'}>
        <CustomText
          marginTop={14}
          bold
          marginLeft={18}
          lineHeight={24}
          size={14}
          marginBottom={10}>
          Name : {doctorProfile.name}
        </CustomText>
        <Divider />
        <CustomText
          marginTop={14}
          bold
          marginLeft={18}
          lineHeight={24}
          size={14}
          marginBottom={10}>
          Designation : {doctorProfile.description}
        </CustomText>
        <Divider />
        <CustomText
          marginTop={14}
          bold
          marginLeft={18}
          lineHeight={24}
          size={14}
          marginBottom={10}>
          Email : {doctorProfile.email}
        </CustomText>
        <Divider />
        <CustomText
          marginTop={14}
          bold
          marginLeft={18}
          lineHeight={24}
          size={14}
          marginBottom={10}>
          Experience : {doctorProfile.experience} Years
        </CustomText>
        <Divider />
        <Text
          marginTop={14}
          bold
          marginLeft={18}
          lineHeight={24}
          size={14}
          marginBottom={10}>
          Expertise : {doctorProfile.expertise}
        </Text>
        <Divider />
        <Text
          marginTop={14}
          bold
          marginLeft={18}
          lineHeight={24}
          size={14}
          marginBottom={10}>
          Registration Number : {doctorProfile.registration_number}
        </Text>
        <Divider />
        <View style={styles.flexRow}>
          <ButtonIcon
            style={styles.iconPhone}
            icon={'typeCall'}
            disabled={true}
          />
          <Text
            marginLeft={12}
            bold
            size={15}
            lineHeight={18}
            color={Colors.DodgerBlue}>
            {doctorProfile.mobile}
          </Text>
        </View>
      </ProfileItem>
      <Layout style={styles.box}></Layout>
    </Container>
  );
});

export default About;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  box: {
    marginTop: 16,
    borderRadius: 16,
    paddingBottom: 24,
    marginHorizontal: 16,
    overflow: 'hidden',
  },
  topBox: {
    ...Theme.flexRowSpace,
    paddingTop: 16,
    paddingHorizontal: 24,
  },
  rounded: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: Colors.OysterBay,
    ...Theme.center,
  },
  buttonEdit: {
    width: 24,
    height: 24,
    backgroundColor: Colors.DodgerBlue,
  },
  images: {
    width: scale(348),
    height: scale(200),
  },
  iconPhone: {
    backgroundColor: Colors.RedNeonFuchsia,
    width: 24,
    height: 24,
    borderRadius: 8,
  },
  flexRow: {
    ...Theme.flexRow,
    marginTop: 16,
    marginLeft: 24,
  },
  contentIcon: {
    width: 40,
    height: 40,
    backgroundColor: Colors.Red,
    ...Theme.center,
    borderRadius: 16,
    marginRight: 16,
  },
  setRow: {
    ...Theme.flexRow,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  viewLanguage: {
    ...Theme.flexRow,
    marginLeft: 24,
    marginTop: 8,
  },
  schoolPhoto: {
    width: 56,
    height: 56,
    borderRadius: 56,
    marginRight: 8,
  },
  viewEducation: {
    ...Theme.flexRow,
    marginLeft: 24,
    marginTop: 8,
  },
  itemAward: {
    marginTop: 24,
    marginLeft: 24,
  },
  bottomButton: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
});
