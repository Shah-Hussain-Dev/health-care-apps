import React, { useRef, useEffect } from "react";
import {
  ViewStyle,
  TouchableWithoutFeedback,
  View,
  StyleSheet,
  Animated,
} from "react-native";
import { Colors } from "configs";
import scale from "utils/scale";

interface Props {
  style?: ViewStyle;
  enable?: boolean;
  backgroundActive?: string;
  backgroundInactive?: string;
  circleActiveColor?: string;
  circleInActiveColor?: string;
  onPress?: () => void;
}

export default (props: Props) => {
  const transX = useRef(new Animated.Value(props.enable ? 0 : 19)).current;
  const {
    style,
    enable,
    backgroundActive,
    backgroundInactive,
    circleActiveColor,
    circleInActiveColor,
    onPress,
  } = props;

  const colorToggle = enable ? circleActiveColor : circleInActiveColor;
  const viewToggle = enable
    ? { backgroundColor: backgroundActive }
    : { backgroundColor: backgroundInactive };

  const _onPress = () => {
    Animated.spring(transX, {
      toValue: enable ? 0 : 19,
      duration: 300,
      useNativeDriver: false,
    }).start();

    onPress && onPress();
  };

  useEffect(() => {
    transX.setValue(props.enable ? 0 : 19);
  }, [enable]);

  return (
    <TouchableWithoutFeedback onPress={_onPress}>
      <View style={[styles.container, viewToggle, style, { borderWidth: 1 }]}>
        <Animated.View
          style={[
            styles.circleToggle,
            { backgroundColor: colorToggle },
            { transform: [{ translateX: transX }] },
          ]}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    width: scale(40),
    height: scale(25),
    borderRadius: scale(50),
    justifyContent: "center",
    borderColor: Colors.Red,
  },
  circleToggle: {
    width: scale(18),
    margin: scale(2),
    height: scale(18),
    borderRadius: scale(28),
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: 'rgba(0, 0, 0, 0.15)',
  },
});
