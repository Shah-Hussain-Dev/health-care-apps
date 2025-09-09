import {BackHandler, StatusBar, StyleSheet, Text, View} from 'react-native'
import React, {useEffect, useLayoutEffect} from 'react'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { WebView } from 'react-native-webview';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import { responsiveHeight } from 'react-native-responsive-dimensions';
import { useTheme } from 'configs/theme/ThemeProvider';


// Define the param list type
type WebViewParamList = {
    CustomWebView: {
        source: string;
        name: string;
        showNavHeader?: boolean;
    };
};
const WebViewWrapper = () => {
    const { params } = useRoute<RouteProp<WebViewParamList, 'CustomWebView'>>();
    const { setOptions} = useNavigation();
    const {theme} = useTheme();
    useEffect(() => {
        const backAction = () => {
            // return true disables the default back action
            return true;
        };

        const backHandler = BackHandler.addEventListener(
            "hardwareBackPress",
            backAction
        );

        return () => backHandler.remove();
    }, []);

    return (
        <>
            <View className=' justify-center items-start' style={{backgroundColor: theme.glassBackground,paddingTop:responsiveHeight(3),paddingBottom:responsiveHeight(1)}}>
                {
                    params?.showNavHeader !== false &&   <ButtonIconHeader
                        title={params?.name}
                        marginLeft={15}
                        borderColor={Colors.Dark}
                        // style={{marginBottom:20}}
                        // tintColor={theme.text}
                    />
                }

            </View>
            <StatusBar backgroundColor={"transparent"} barStyle={'dark-content'}/>
            <WebView source={{ uri: params?.source }} style={{ flex: 1,}} />
        </>
    );

}

export default WebViewWrapper

const styles = StyleSheet.create({})