import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  Animated,
  Dimensions,
  StyleSheet,
  SafeAreaView,
  Image,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {IMAGE} from 'images/Image';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ThemeProp, useTheme} from 'configs/theme/ThemeProvider';

const {width, height} = Dimensions.get('window');

const HealthSnapshot = () => {
  const {theme} = useTheme();
  const styles = createStyle(theme);

  const vitalsData = [
    {
      icon: <MaterialCommunityIcons name="lungs" size={20} color="#FF5C5C" />,
      value: 18,
      unit: 'breaths/min',
      label: 'Respiratory Rate',
      status: 'Normal',
      cardStyle: styles.respiratoryCard,
      statusColor: '#10B981',
      statusBg: 'rgba(16, 185, 129, 0.2)',
      iconBg: '#2D1B2F',
    },
    {
      icon: (
        <MaterialCommunityIcons
          name="water-percent"
          size={20}
          color="#00CFFF"
        />
      ),
      value: 97,
      unit: '%',
      label: 'Oxygen Saturation',
      status: 'Warning',
      cardStyle: styles.oxygenCard,
      statusColor: '#F59E0B',
      statusBg: 'rgba(245, 158, 11, 0.2)',
      iconBg: '#0B2D3A',
    },
    {
      icon: (
        <MaterialCommunityIcons name="thermometer" size={20} color="#FFD600" />
      ),
      value: 98.6,
      unit: '°F',
      label: 'Temperature',
      status: 'Normal',
      cardStyle: styles.temperatureCard,
      statusColor: '#10B981',
      statusBg: 'rgba(16, 185, 129, 0.2)',
      iconBg: '#2D2A1B',
    },
    {
      icon: (
        <MaterialCommunityIcons name="blood-bag" size={20} color="#FF5C5C" />
      ),
      value: 90,
      unit: 'mg/dL',
      label: 'Glucose',
      status: 'Critical',
      cardStyle: styles.glucoseCard,
      statusColor: '#EF4444',
      statusBg: 'rgba(239, 68, 68, 0.2)',
      iconBg: '#2D1B1B',
    },
    {
      icon: (
        <MaterialCommunityIcons name="heart-pulse" size={20} color="#FF5C5C" />
      ),
      value: 120,
      unit: 'bpm',
      label: 'Heart Rate',
      status: 'Normal',
      cardStyle: styles.heartRateCard,
      statusColor: '#10B981',
      statusBg: 'rgba(16, 185, 129, 0.2)',
      iconBg: '#2D1B2F',
    },
    {
      icon: <MaterialCommunityIcons name="gauge" size={20} color="#A3FF00" />,
      value: '120/80',
      unit: 'mmHg',
      label: 'Blood Pressure',
      status: 'Warning',
      cardStyle: styles.bloodPressureCard,
      statusColor: '#F59E0B',
      statusBg: 'rgba(245, 158, 11, 0.2)',
      iconBg: '#1B2D1B',
    },
  ];


const anatomyTranslateY = useRef(new Animated.Value(height)).current;
const vitalsOpacity = useRef(vitalsData.map(() => new Animated.Value(0))).current;
const vitalsScale = useRef(vitalsData.map(() => new Animated.Value(0.8))).current;
    useEffect(() => {
    // Animate anatomy
    Animated.timing(anatomyTranslateY, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
    }).start(() => {
        // Animate vitals one by one
        const vitalsAnimationSequence = vitalsData.map((_, index) =>
        Animated.parallel([
            Animated.sequence([
            Animated.delay(index * 200),
            Animated.timing(vitalsOpacity[index], {
                toValue: 1,
                duration: 400,
                useNativeDriver: true,
            }),
            ]),
            Animated.sequence([
            Animated.delay(index * 200),
            Animated.spring(vitalsScale[index], {
                toValue: 1,
                friction: 6,
                tension: 80,
                useNativeDriver: true,
            }),
            ]),
        ])
        );

        Animated.stagger(150, vitalsAnimationSequence).start();
    });
    }, []);



  type VitalCardProps = {
    icon: React.ReactNode;
    value: number | string;
    unit: string;
    label: string;
    status: string;
    cardStyle: object;
    statusColor: string;
    statusBg: string;
    iconBg: string;
    animationIndex: number;
  };

  const VitalCard = ({
    icon,
    value,
    unit,
    label,
    status,
    cardStyle,
    statusColor,
    statusBg,
    iconBg,
    animationIndex,
  }: VitalCardProps) => (
<Animated.View
  style={[
    styles.vitalCard,
    cardStyle,
    {
    //   opacity: vitalsOpacity[animationIndex],
    //   transform: [{ scale: vitalsScale[animationIndex] }],
    },
  ]}
>
      <View style={{alignItems: 'center', gap: 10,justifyContent:'center'}}>
    
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <View style={[styles.iconContainer, {backgroundColor: iconBg}]}>
            {icon}
          </View>
          <View style={{alignItems: 'flex-start',gap:5}}>
    <Text style={styles.vitalLabel}>{label}</Text>
          <View style={styles.valueContainer}>
            <Text style={styles.vitalValue}>{value}</Text>
            <Text style={styles.vitalUnit}>{unit}</Text>
          </View>
             <View style={styles.vitalInfo}>
          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor: statusBg,
                borderColor: statusColor,
                borderWidth: 1,
              },
            ]}>
            <Text style={[styles.statusText, {color: statusColor}]}>
              {status}
            </Text>
          </View>
        </View>
          </View>
        </View>
     
      </View>
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Your Health Snapshot</Text>
        <Text style={styles.subtitle}>
          Stay on top of your wellness,{'\n'}one vital at a time
        </Text>
      </View>
      {/* Anatomy and Vitals */}
      <View style={{flex: 1, position: 'relative', overflow: 'visible'}}>
        {/* Anatomy in the background */}
   {/* Anatomy in the background */}
<Animated.View
  style={[
    StyleSheet.absoluteFill,
    { zIndex: 0, transform: [{ translateY: anatomyTranslateY }] },
  ]}
>
  <Image
    source={IMAGE.anatomy}
    style={{
      height: responsiveHeight(80),
      width: responsiveWidth(100),
      resizeMode: 'contain',
      alignSelf: 'center',
    }}
  />
</Animated.View>
      <View style={{ zIndex: 10 }}>
  {vitalsData.map((vital, idx) => (
    <VitalCard key={vital.label} {...vital} animationIndex={idx} />
  ))}
</View>
      </View>
    </SafeAreaView>
  );
};

export default HealthSnapshot;

const createStyle = (theme: ThemeProp) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      marginTop: 10,
      marginBottom: 10,
      alignItems: 'center',
    },
    title: {
      fontSize: 26,
      fontWeight: 'bold',
      color: '#FFFFFF',
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 15,
      color: '#94A3B8',
      lineHeight: 22,
      textAlign: 'center',
    },
    anatomyFigure: {
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1,
      paddingBottom: 20,
    },
    vitalCard: {
      position: 'absolute',
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.glassBackground,
      borderWidth: 1,
      borderColor: theme.borderTransparent,
      borderRadius: 16,
      padding: 10,
      zIndex: 10,
      minWidth: responsiveWidth(45),
    },
    respiratoryCard: {
      top: 20,
      right: 10,
    },
    oxygenCard: {
      top: 80,
      left: 10,
    },
    temperatureCard: {
      top: 160,
      right: 10,
    },
    glucoseCard: {
      top: 220,
      left: 10,
    },
    heartRateCard: {
      top: 280,
      right: 10,
    },
    bloodPressureCard: {
      top: 350,
      left: 10,
    },
    iconContainer: {
      width: responsiveWidth(10),
      height: responsiveWidth(10),
      borderRadius: 22,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 10,
    },
    vitalInfo: {
      flexShrink: 1,
      justifyContent: 'center',
      alignItems: 'flex-start',
      gap: 5,
    },
    valueContainer: {
      flexDirection: 'row',
      alignItems: 'baseline',
      marginBottom: 2,
    },
    vitalValue: {
      fontSize: responsiveFontSize(2),
      fontWeight: 'bold',
      color: '#FFFFFF',
      marginRight: 4,
    },
    vitalUnit: {
      fontSize: 13,
      color: theme.subText,
    },
    vitalLabel: {
      fontSize: 12,
      color: theme.headingText,
      textAlign:'center'
    },
    statusBadge: {
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 10,
    //   marginLeft: 8,
      borderWidth: 1,
    },
    statusText: {
      fontSize: 12,
      fontWeight: '600',
    },
  });
