import { useLayoutEffect } from 'react';
import { StatusBar, View } from 'react-native';
import { Colors } from 'configs';
import { useNavigation } from '@react-navigation/native';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import React from 'react';
import { useTheme } from 'configs/theme/ThemeProvider';

const useCustomHeader = (title: string,isBlurred?:boolean) => {
  const navigation = useNavigation();
  const {isDarkMode}=useTheme();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: null,
      headerBackground: () => (
       <>
        <StatusBar
        backgroundColor={isBlurred 
          ? (isDarkMode ? 'rgba(0, 0, 0, 0.4)' : 'rgba(255, 255, 255, 0.4)') 
          : 'transparent'}
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        translucent={true}
      />
        <View style={{ flex: 1, backgroundColor: Colors.White, paddingTop:20 }} />
       </>
      ),
      headerLeft: () => (
       <>
             
        <ButtonIconHeader
          title={title}
          marginLeft={15}
        />
       </>
      ),
    });
  }, [navigation, title]);
};

export default useCustomHeader;
