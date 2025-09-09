import React, { memo, useCallback } from 'react';
import {
  View,
  StyleSheet,
  Image,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';
import Text from 'elements/Text';
import Theme from 'style/Theme';
import { Colors, Routes } from 'configs';
import { useNavigation } from '@react-navigation/native';
import Layout from 'elements/Layout/Layout';
import { useTheme } from 'configs/ChangeTheme'
import { BellAlertIcon } from 'react-native-heroicons/outline';
import { Badge } from 'react-native-paper';
import { StackNavigation } from 'navigation';

interface IconNotificationProps {
  style?: ViewStyle;
}

const IconNotification = memo((props: IconNotificationProps) => {
  const { navigate } = useNavigation<StackNavigation>();
  const onGoToNotification = useCallback(() => {
    navigate("Notification");
  }, [navigate]);
  const { theme } = useTheme();
  return (
    <TouchableOpacity
      style={[
        styles.container,
        props.style,
        { backgroundColor: theme.backgroundItem },
      ]}

      activeOpacity={0.54}>
      {/* <Layout
        style={{
          paddingHorizontal: 4,
          backgroundColor: Colors.RedNeonFuchsia,
          height: 18,
          ...Theme.center,
          paddingTop: 3,
          borderRadius: 100,
          position: 'absolute',
          top: -7,
          right: -7,
        }}>
        <Text white size={11} color={Colors.White}>
          3
        </Text>
      </Layout>
      <Image
        source={require('images/Icon/ic_notification.png')}
        style={Theme.icons}
      /> */}
      <TouchableOpacity style={styles.notifications} onPress={onGoToNotification}>
        <BellAlertIcon size={24} color={Colors.primary} />
        <Badge  style={styles.notificationBadge}>3</Badge>
      </TouchableOpacity>
    </TouchableOpacity>
  );
});

export default IconNotification;

const styles = StyleSheet.create({
  container: {
    width: 40,
    height: 40,
    borderRadius: 12,
    ...Theme.center,
    minWidth: 16,
    ...Theme.shadow,
  },
  notifications: { padding: 6, borderRadius: 7, },
  notificationBadge: { position: 'absolute', right: -13, top: -5,backgroundColor:Colors.Red,color:Colors.White }
});
