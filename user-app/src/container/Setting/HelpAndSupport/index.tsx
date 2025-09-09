import React, {useEffect, useMemo, useState} from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {useNavigation} from '@react-navigation/native';
import {TextInput, View, Text, Pressable, ImageBackground} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/Ionicons';
import {Colors} from 'configs';
import axios from 'axios';
import Faq from './Faq';
import ContactUs from './ContactUs';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import {FAQ_API_URL, height} from 'configs/Const';
import Fonts from 'configs/Fonts';
import HeaderGradient from 'components/HeaderGradient/HeaderGradient';
import {Searchbar} from 'react-native-paper';
import useLoadTheme from 'hooks/useLoadTheme';
import {useTheme} from 'configs/theme/ThemeProvider';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import Header from 'components/Header/Header';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import { useTranslation } from 'react-i18next';

const Tab = createMaterialTopTabNavigator();

const HelpAndSupport = () => {
  const {setOptions} = useNavigation();
  const [isSelected, setIsSelected] = useState<string>('faq');
  const [search, setSearch] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [tempfaqs, setTempFaqs] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const {theme, isDarkMode} = useTheme();
  const {t} = useTranslation();
  useEffect(() => {
    getFaqs();
  }, []);

  const getFaqs = async () => {
    setLoading(true);
    try {
      const res = await axios.get(FAQ_API_URL);
      const accountDelete = {
        id: 201,
        question: 'How do I delete my account?',
        answer:
          'Deleting an account is a permanent action and cannot be reversed. In case you want to use YoloHealth service again, you will need to create a new account which will have no previous data. In order to proceed deleting your account, you can click below.',
        category: 'Account',
        link: true,
      };

      setFaqs([...res?.data?.data, accountDelete]);
      setTempFaqs([...res?.data?.data, accountDelete]);
    } catch (error) {
      // console.log('Error: ' + error);
    } finally {
      setLoading(false);
    }
  };
  const filteredFaqs = useMemo(() => {
    if (!search && isSelected === 'faq') return faqs;
    return faqs.filter(item => {
      if (!item || !item.category) return false;
      const categoryName = item.category.toLowerCase().trim();
      const query = search.toLowerCase().trim();
      if (query && categoryName.indexOf(query) === -1) return false;
      if (query && item.question.toLowerCase().trim().indexOf(query) !== -1)
        return true;
      return true;
    });
  }, [faqs, search, isSelected]);

  const filterFaq = (text: string) => {
    setTempFaqs(filteredFaqs);
  };

  return (
    <ImageBackground
      blurRadius={10}
      source={
        isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1
      }
      style={{
        paddingTop: responsiveHeight(6),
        height: responsiveHeight(110),
        paddingBottom: responsiveHeight(5),
      }}>
      <CustomStatusBar isBlurred={false} isDarkMode={isDarkMode} />
      <Header
        style={{marginLeft: 15}}
        title={t('navigation.help_support')}
        titleColor={theme.headingText}
        tintColor={theme.headingText}
        borderColor={theme.headingText}
      />
      {/* <HeaderGradient  title='Help & Support' style={{borderRadius:0}} borderRadius={false}> */}
      {/* <View className="px-4 py-4 mt-3 flex-row ">
        <Searchbar
          placeholder="Search"

          elevation={1}
          style={{backgroundColor: 'white',width:"100%"}}
          onChangeText={(text) => {
            setSearch(text);
            setIsSearching(text !== '');
            filterFaq(text);
          }}
          value={search}
        />
      </View> */}
      {/* </HeaderGradient> */}
      <View
        style={{
          marginTop: 10,
          flex: 1,
          height: responsiveHeight(100),
          backgroundColor:'transparent'
        }}>
        <Tab.Navigator
       
          screenOptions={({route}) => ({
            tabBarLabel: route.name,
            tabBarPressColor: Colors.lightPrimary,
            tabBarActiveTintColor: Colors.primary,
            tabBarInactiveTintColor: theme.headingText,
            
            swipeEnabled:false,
            tabBarIndicatorStyle: {backgroundColor: Colors.primary},
            tabBarLabelStyle: {
              fontSize: responsiveFontSize(1.8),
              fontFamily: Fonts.Regular,
              textTransform: 'uppercase',
             
            },
           
            
            tabBarStyle:{
              backgroundColor:theme.glassBackground,
              elevation:0
            }
          })}
          
          >
            
          {/* <Tab.Screen name="FAQ">
            {(props) => <Faq {...props} setFaqs={setFaqs} faqs={faqs} setIsSearching={setIsSearching} isSearching={isSearching} tempfaqs={tempfaqs} setTempFaqs={setTempFaqs} />}
          </Tab.Screen> */}
          <Tab.Screen name={t('navigation.faq')}>
            {props => <Faq {...props} faqs={filteredFaqs} />}
          </Tab.Screen>
          <Tab.Screen name={t('navigation.contact_us')} component={ContactUs} />
        </Tab.Navigator>
      </View>
    </ImageBackground>
  );
};

export default HelpAndSupport;
