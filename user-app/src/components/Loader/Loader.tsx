import { Colors } from "configs";
import React, { useState } from "react";
import { ActivityIndicator, StyleSheet, Button, Text, View } from "react-native";
import Modal from "react-native-modal";
import LottieView from 'lottie-react-native';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
import { LOTTIE } from "assets/lottifies";
interface LoaderProps{
  loading: boolean;
  icon?: string;
  height?: number;
  width?: number;
}
function Loader({ loading,icon,width,height }:LoaderProps) {
  const [isModalVisible, setModalVisible] = useState(false);

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  let styleWidth  =  width ? {width:responsiveWidth(width)} : {width:responsiveWidth(50)}
  let styleHeight  =  height ? { height:responsiveHeight(height)}:{height:responsiveHeight(25)}

  return (
    <View style={{ flex: 1, }}>
      <Modal isVisible={loading} animationIn={"fadeIn"}>
        <View style={[styles.loadingContainer,styleWidth,styleHeight]}>
         {icon &&<>
          <LottieView source={icon} autoPlay loop style={{ height: responsiveHeight(25),width:responsiveHeight(20),marginBottom:40 }} />
          <View style={styles.loadingImageContainer}>
            <Text style={styles.text}>Yolo AI is analyzing your image...</Text>
          </View>
         </> }
         {!icon &&  <>
          <LottieView source={LOTTIE.heartBeat} autoPlay loop style={{ height: responsiveHeight(25),width:responsiveHeight(25), marginBottom:30}} />
          <View style={styles.loadingTextContainer}>
            <Text style={styles.loadingText}>Loading...</Text>
          </View>
         </>
          }
        </View>
      </Modal>
    </View>
  );
}

export default Loader;

const styles = StyleSheet.create({
  loadingContainer: { justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    alignSelf: 'center',
    elevation: 4,
    borderRadius: 10,
    position: 'relative'
  },
  loadingTextContainer: {
    position: 'absolute', bottom:2,
    padding:15,
    // paddingBottom:30,
    marginTop:10,
  },
  loadingImageContainer: {
    position: 'absolute', bottom:10,
    padding:15,
    // marginTop:10,
  },
  
  loadingText: {
    fontSize: responsiveFontSize(2),
    color: Colors.Gray,
  },
  text: {
    fontSize: responsiveFontSize(1.7),
    color: Colors.Gray,
    textAlign: 'center',
  }
});