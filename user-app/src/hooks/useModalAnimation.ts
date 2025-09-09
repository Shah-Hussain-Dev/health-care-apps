import { useSharedValue, useDerivedValue, withTiming } from 'react-native-reanimated';
import { useState } from 'react';
import { Constants } from 'configs';

const useModalAnimation = () => {
  const [visible, setVisible] = useState(false);
  const animation = useSharedValue(0);
  const transY = useDerivedValue(() => {
    return withTiming(animation.value, {
      duration: 500,
    });
  });

  const open = () => {
    setVisible(true);
    animation.value = Constants.height;
  };

  const close = () => {
    animation.value = 0;
    setTimeout(() => {
      setVisible(false);
    }, 500);
  };

  return {
    open,
    close,
    transY,
    visible,
  };
};

export default useModalAnimation;
