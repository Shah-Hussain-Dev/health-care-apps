// BottomSheet.tsx
import React, { forwardRef, ReactNode } from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import { ViewStyle } from 'react-native';
import { responsiveHeight } from 'react-native-responsive-dimensions';
import { Colors } from 'configs';

interface BottomSheetProps {
  children: ReactNode;
  height?: number;
  animationType?:string;
  closeOnDragDown?: boolean;
  closeOnPressMask?: boolean;
  closeOnPressBack?: boolean;
  wrapperStyle?: ViewStyle;
  draggableIconStyle?: ViewStyle;
  containerStyle?: ViewStyle;
  width?:  string;
  borderRadius?:number;
  borderTopLeftRadius?: number;
  borderTopRightRadius?: number;
  borderBottomLeftRadius?: number;
  borderBottomRightRadius?: number;
}

const BottomSheet = forwardRef<RBSheet, BottomSheetProps>((props, ref) => {
  const {
    children,
    height = 90,
    closeOnDragDown = true,
    closeOnPressMask = true,
    closeOnPressBack = true,
    wrapperStyle,
    animationType,
    width = "97%",
    draggableIconStyle,
    containerStyle,
    borderTopLeftRadius = 10,
    borderTopRightRadius = 10,
    borderBottomLeftRadius = 10,
    borderBottomRightRadius = 10,
  } = props;

  return (
    <RBSheet
      ref={ref}
      animationType="slide"
      height={responsiveHeight(height)}
      closeOnDragDown={true}
      closeOnPressMask={true}
      closeOnPressBack={true}
      customStyles={{
        wrapper: {
          backgroundColor: 'rgba(0,0,0,0.5)',
          ...wrapperStyle,
        },
        draggableIcon: {
          backgroundColor: Colors.Gray,
          ...draggableIconStyle,
        },
        container: {
          elevation: 20,
          borderTopLeftRadius,
          borderTopRightRadius,
          borderBottomLeftRadius,
          borderBottomRightRadius,
          // marginBottom: 8,
          width: width,
          alignSelf: 'center',
          ...containerStyle,
        },
      }}
    >
      {children}
    </RBSheet>
  );
});

export default BottomSheet;
