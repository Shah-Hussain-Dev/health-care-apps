import React, {
  useCallback,
  Dispatch,
  SetStateAction,
  useRef,
  useState,
} from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  TextInput,
  TouchableOpacity,
  Dimensions,
  Keyboard,
} from 'react-native';
import Text from 'elements/Text';
import { Colors, Constants } from 'configs';
import Theme from 'style/Theme';
import fillNumberLength from 'utils/convert/fillNumberLength';
import Layout from 'elements/Layout/Layout';
import Animated, { FadeInDown } from 'react-native-reanimated';

interface InputCodeOtpProps {
  style?: ViewStyle;
  codeLength?: number;
  code: string;
  setCode: Dispatch<SetStateAction<string>>;
}

const InputCodeOtp = ({
  style,
  codeLength = 6,
  code,
  setCode,
}: InputCodeOtpProps) => {
  const screenWidth = Dimensions.get('window').width;
  const boxSize = screenWidth / (codeLength + 3);
  const fontSize = boxSize * 0.6;
  const [paddingBottom, setPaddingBottom] = useState();
  const _code = fillNumberLength(code, codeLength);
  const inputRef: any = useRef();

  const renderInputBox = useCallback(() => {
    let arrBox = [];
    for (let i = 0; i < _code.length; i++) {
      arrBox.push(
        <Layout
          key={i.toString()}
          style={[
            styles.box,
            i !== codeLength - 1 && styles.space,
            _code.charAt(i) !== '#' && styles.alreadyEnter,
            { width: boxSize, height: boxSize },
          ]}>
          {_code.charAt(i) !== '#' && (
            <Text size={fontSize} semiBold center style={{ marginTop: 4 }}>
              {_code.charAt(i)}
            </Text>
          )}
        </Layout>,
      );
    }
    return arrBox;
  }, [_code, boxSize, fontSize, codeLength]);

  const onChangeText = useCallback(
    (text: string) => {
      const numericText = text.replace(/[^0-9]/g, '');
      if (text.length === codeLength) {
        Keyboard.dismiss();
      }
      const truncatedText = numericText.slice(0, codeLength);

      setCode(truncatedText);
    },
    [codeLength],
  );

  return (
    <Animated.View entering={FadeInDown.duration(1000).springify()}>
      <TouchableOpacity
        style={[styles.container, style]}
        onPress={() => inputRef.current.focus()}>
        {renderInputBox()}

        <TextInput
          autoFocus
          onFocus={() => setPaddingBottom(50)}
          value={code}
          onChangeText={onChangeText}
          style={[
            styles.fakeInput,
            { fontSize: fontSize * 0.8, paddingBottom: paddingBottom },
          ]}
          ref={inputRef}
          keyboardType={'numeric'}
        />
      </TouchableOpacity>
    </Animated.View>
  );
};

export default InputCodeOtp;

const styles = StyleSheet.create({
  container: {
    ...Theme.flexRow,
    alignSelf: 'center',
  },
  box: {
    borderColor: Colors.DarkJungleGreen,
    borderWidth: 1,
    borderRadius: 12,
    ...Theme.center,
  },
  space: {
    marginRight: 8,
  },
  fakeInput: {
    fontSize: 0, // Set font size to 0 to hide the cursor in the TextInput
    position: 'absolute',
    right: -Constants.width * 2,
  },
  alreadyEnter: {
    borderColor: Colors.Malachite,
  },
});
