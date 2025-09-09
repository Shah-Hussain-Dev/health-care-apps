import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import React from 'react'

import { Colors } from 'configs'
import { responsiveWidth } from 'react-native-responsive-dimensions'


const MiniLoader = () => {
    return (
        <View style={styles.miniLoader}>
            <ActivityIndicator animating={true} size={"large"} color={Colors.primary} />
        </View>
    )
}

export default MiniLoader

const styles = StyleSheet.create({
    miniLoader: {
        // backgroundColor: '#fff',
        // borderWidth: 1,
        width: responsiveWidth(20),
        height: responsiveWidth(20),
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        // elevation: 4,
        // borderRadius: 12
    }
})