import React, { useEffect } from 'react';
import {
  ScrollView as DefaultScrollView,
  ViewStyle,
  PressableStateCallbackType,
  ScrollViewProps,
  ColorValue,
} from 'react-native';
import {useTheme} from 'configs/ChangeTheme'
import { useScrollToTop } from '@react-navigation/native';

interface Props extends ScrollViewProps {
  children?:
    | React.ReactNode
    | ((state: PressableStateCallbackType) => React.ReactNode);
  style?: ViewStyle;
  contentStyle?: ViewStyle;
  backgroundColor?: ColorValue | string;
}

const Content = (props: Props) => {
  const {theme} = useTheme();
  const ref = React.useRef<DefaultScrollView>(null);
  useScrollToTop(ref);

  const goToTopClickAction = () => {
    ref.current?.scrollTo({
      y: 0,
      animated: true,
    });
  };
  goToTopClickAction();

  return (
    <DefaultScrollView
      ref={ref}
      bounces
      style={[
        {backgroundColor: props.backgroundColor || theme.background},
        props.style,
      ]}>
      {props.children}
    </DefaultScrollView>
  );
};
export default Content;
