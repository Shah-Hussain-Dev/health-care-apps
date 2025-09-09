import { StyleSheet, Text, View } from 'react-native'
import React, { Children } from 'react'
import ButtonIconHeader, { ButtonIconHeaderProps } from 'elements/Buttons/ButtonIconHeader'

import { responsiveHeight } from 'react-native-responsive-dimensions'
import { useTheme } from 'configs/theme/ThemeProvider'

type titleProp = {
    title: string,
    titleColor?: string,
    borderColor?:string,
    tintColor?:string,
    style?:any;
    children?: React.ReactNode
}

const Header = ({
    onPress,
    style,
    marginLeft,
    marginRight,
    borderColor,
    backgroundColor,
    showBackButton,
    children,
    icon = 'back',
    tintColor='black',
    title,
    titleColor="black",
  }: ButtonIconHeaderProps) => {
    const { theme } = useTheme();
    return (

        <View style={{
            ...styles.header,
            ...style
        }}>
            <ButtonIconHeader  onPress={onPress}  borderColor={borderColor} title={`${title}`} tintColor={ tintColor ? tintColor : theme.headingText} titleColor={titleColor} />
            <View>
                {children}
            </View>
        </View>

    )
}

export default Header

const styles = StyleSheet.create({

    header: {
        alignItems: 'flex-start',
        marginTop:responsiveHeight(-3)
    },
})