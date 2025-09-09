import { useEffect, useState } from 'react';
import { Dimensions, ScaledSize } from 'react-native';

type OrientationType = 'portrait' | 'landscape' | 'square';

const getOrientation = ({ width, height }: ScaledSize): OrientationType => {
  if (width < height) return 'portrait';
  if (width > height) return 'landscape';
  return 'square';
};

export default function useOrientation(): OrientationType {
  const [orientation, setOrientation] = useState<OrientationType>(
    getOrientation(Dimensions.get('window'))
  );

  useEffect(() => {
    const onChange = ({ window }: { window: ScaledSize }) => {
      setOrientation(getOrientation(window));
    };

    const subscription = Dimensions.addEventListener('change', onChange);

    return () => {
      // For RN >= 0.65
      if ('remove' in subscription) {
        subscription.remove();
      } else {
        // For RN < 0.65
        // @ts-ignore
        Dimensions.removeEventListener('change', onChange);
      }
    };
  }, []);

  return orientation;
}
