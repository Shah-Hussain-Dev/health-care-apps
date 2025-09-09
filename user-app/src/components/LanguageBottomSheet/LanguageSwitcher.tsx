// src/components/LanguageSwitcher.tsx
import React, {forwardRef, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {useTranslation} from 'react-i18next';
import {changeLanguage} from '../../i18n/i18n';
import { responsiveHeight } from 'react-native-responsive-dimensions';
import { useTheme } from 'configs/theme/ThemeProvider';
import GlassBlurView from 'components/GlassBlurView/GlassBlurView';
import { Colors } from 'configs';

const {width} = Dimensions.get('window');

const LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', gradient: ['#667eea', '#764ba2'] },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', gradient: ['#f093fb', '#f5576c'] },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳', gradient: ['#4facfe', '#00f2fe'] },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳', gradient: ['#43e97b', '#38f9d7'] },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳', gradient: ['#fa709a', '#fee140'] },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳', gradient: ['#a8edea', '#fed6e3'] },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳', gradient: ['#ffecd2', '#fcb69f'] },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳', gradient: ['#a18cd1', '#fbc2eb'] },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳', gradient: ['#fad0c4', '#ffd1ff'] },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳', gradient: ['#ffeaa7', '#fab1a0'] },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🇮🇳', gradient: ['#a29bfe', '#6c5ce7'] },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', flag: '🇮🇳', gradient: ['#fd79a8', '#e84393'] },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া', flag: '🇮🇳', gradient: ['#00cec9', '#55a3ff'] },
];

const LanguageItem = ({ item, isSelected, onPress }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.9)).current;
  const {theme} = useTheme();

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 0.95,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0.9,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Animated.View
      style={{
        transform: [{ scale: scaleAnim }],
        opacity: opacityAnim,
      }}
    >
      <TouchableOpacity
        activeOpacity={1}
        style={[
          styles.modernItem,
          {
            backgroundColor: isSelected
              ? Colors.primary
              : theme.background,
            borderColor: isSelected ? Colors.primary : theme.background,
            borderWidth: isSelected ? 2 : 1,
            // borderStyle:isSelected ? 'solid':'solid',
          },
        ]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <View style={styles.languageContent}>
          <View style={styles.flagContainer}>
            <Text style={styles.modernFlag}>{item.flag}</Text>
          </View>
          
          <View style={styles.textContainer}>
            <Text
              style={[
                styles.primaryLanguageName,
                { 
                  color: isSelected ? Colors.White : theme.text,
                  fontWeight: isSelected ? '800' : '600'
                },
              ]}
            >
              {item.name}
            </Text>
            <Text
              style={[
                styles.nativeLanguageName,
                { 
                  color: isSelected 
                    ? Colors.White 
                    : theme.labelInActive,
                
                },
              ]}
            >
              {item.nativeName}
            </Text>
          </View>

          <View style={styles.selectionIndicator}>
            {isSelected && (
              <Animated.View
                style={[
                  styles.checkmark,
                  // { backgroundColor: Colors.White }
                ]}
              >
                <FeatherIcon
                  name="check-circle"
                  size={responsiveHeight(3)}
                  color={Colors.White}
                />
                {/* <Text style={[styles.checkmarkText,{color:theme.headingText}]}></Text> */}
              </Animated.View>
            )}
          </View>
        </View>

        {/* {isSelected && (
          <View 
            style={[
              styles.selectedBorder,
              { backgroundColor: theme.borderColor }
            ]} 
          />
        )} */}
      </TouchableOpacity>
    </Animated.View>
  );
};

export const LanguageSwitcher = forwardRef<RBSheet>((props, ref) => {
  const { t, i18n } = useTranslation();
  const { theme,isDarkMode } = useTheme();

  const handleSelectLanguage = async (code: string) => {
    await changeLanguage(code);
    setTimeout(() => {
      (ref as any)?.current?.close?.();
    }, 300);
  };

  const renderItem = ({ item, index }) => {
    const isSelected = i18n.language === item.code;

    return (
      <LanguageItem
        item={item}
        isSelected={isSelected}
        onPress={() => handleSelectLanguage(item.code)}
        theme={theme}
      />
    );
  };

  const renderSeparator = () => <View style={styles.separator} />;

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <View style={[styles.headerIconContainer, ]}>
        <Text style={styles.headerIcon}>🌍</Text>
      </View>
      <Text
        style={[
          styles.modernTitle,
          { color: theme.text },
        ]}
      >
        {t('common.change_language')}
      </Text>
      <Text
        style={[
          styles.subtitle,
          { color: `${theme.subText}` },
        ]}
      >
        Choose your preferred language
      </Text>
    </View>
  );

  return (
    <RBSheet
      ref={ref}
      height={responsiveHeight(80)}
      openDuration={300}
      closeOnDragDown
      dragFromTopOnly
      closeOnPressMask
      customStyles={{
        wrapper: {
          backgroundColor: 'rgba(0,0,0,0.6)',
        },
        container: {
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          backgroundColor:!isDarkMode ?  "rgba(0,0,0,0.2)" :  "rgba(0,0,0,0.8)",
          // display:'none',
          paddingTop: 12,
        },
        draggableIcon: {
          // backgroundColor: `${theme.primary}60`,
          width: 60,
          height: 6,
          borderRadius: 10,
          // marginTop: 8,
          // marginBottom: 8,
        },
      }}
    >
      <GlassBlurView 
        // blurAmount={80} 
        style={styles.container} 
        // tintColor="rgba(0,0,0,0.3)"
      >
        <FlatList
          data={LANGUAGES}
          renderItem={renderItem}
          keyExtractor={(item) => item.code}
          ListHeaderComponent={renderHeader}
          ItemSeparatorComponent={renderSeparator}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          bounces
        />
      </GlassBlurView>
    </RBSheet>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  headerContainer: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingBottom: 32,
  },
  headerIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerIcon: {
    fontSize: responsiveHeight(5),
  },
  modernTitle: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '400',
    letterSpacing: -0.2,
  },
  listContainer: {
    paddingBottom: 24,
  },
  separator: {
    height: 12,
  },
  modernItem: {
    borderRadius: 20,
    marginHorizontal: 4,
    overflow: 'hidden',
    // shadowColor: '#000',
    // shadowOpacity: 0.15,
    // shadowRadius: 12,
    // shadowOffset: { width: 0, height: 4 },
    // elevation: 8,
  },
  languageContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 20,
  },
  flagContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  modernFlag: {
    fontSize: 24,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  primaryLanguageName: {
    fontSize: 18,
    lineHeight: 22,
    letterSpacing: -0.3,
  },
  nativeLanguageName: {
    fontSize: 14,
    marginTop: 2,
    letterSpacing: -0.1,
  },
  selectionIndicator: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  selectedBorder: {
    position: 'absolute',
    bottom: 0,
    left: 20,
    right: 20,
    height: 3,
    borderRadius: 2,
  },
});