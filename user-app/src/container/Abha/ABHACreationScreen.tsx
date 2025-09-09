
// 2. New ABHACreationScreen.tsx (Intermediate Screen)
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  ImageBackground,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {responsiveWidth, responsiveHeight} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigation } from 'navigation';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import {ThemeProps, useTheme} from 'configs/theme/ThemeProvider';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import { styles } from 'utils/helpers';
import { Colors } from 'configs';
const ABHACreationScreen = () => {
  const navigation = useNavigation<StackNavigation>();
  const {theme, isDarkMode} = useTheme();
  const styles = createStyles(theme);
  const handleUsingCreation = () => {
    navigation.navigate('CreateABHAFlow');
  };
  const creationMethods = [
    {
      id: 'using_creation',
      title: 'Using Creation',
      description:()=>(
        <Text>Create a new ABHA number using Aadhaar based authentication. Please ensure that Aadhaar is linked to a Mobile Number as an OTP authentication will follow. If you do not have a Mobile Number linked, visit the nearest <Text style={{color:'#10B981',fontWeight:'bold'}}>ABDM participating facility </Text>and seek assistance.</Text>

      ),
      icon: 'add-circle-outline',
      primary: true,
    },
    {
      id: 'using_aadhaar',
      title: 'Using Aadhaar',
      description: ()=><Text>Create ABHA using your Aadhaar number with OTP verification</Text>,
      icon: 'credit-card',
      primary: false,
    },
    // {
    //   id: 'using_mobile',
    //   title: 'Using Mobile Number',
    //   description: 'Create ABHA using your mobile number with OTP verification',
    //   icon: 'phone',
    //   primary: false,
    // },
  ];

  return (
    <SafeAreaView style={styles.container}>
        <ImageBackground
                source={
                  isDarkMode
                    ? BACKGROUND_IMAGE.bg_full_black
                    : BACKGROUND_IMAGE.light_b_1
                }
                style={{flex: 1}}
                blurRadius={10}
                className=" px-2 pt-4">
      {/* Header */}
       <View className="px-2 py-4">
          <View
            style={{
              alignItems: 'flex-start',
            }}>
            <ButtonIconHeader
              title={"Abha Creation"}
              tintColor={theme.headingText}
              titleColor={theme.headingText}
              borderColor={theme.headingText}
            />
          </View>
        </View>

      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        
        {/* Header Section */}
        <View style={styles.headerSection}>
          <LinearGradient
              colors={[theme.glassBackground, Colors.BlueCrayola]}
            style={styles.headerIconContainer}>
            <Icon name="health-and-safety" size={30} color="#FFFFFF" />
          </LinearGradient>
          <Text style={styles.mainTitle}>Create Your ABHA ID</Text>
          <Text style={styles.mainSubtitle}>
            Choose your preferred method to create a new ABHA health ID
          </Text>
        </View>

        {/* Creation Methods */}
        <View style={styles.methodsContainer}>
          {creationMethods.map((method, index) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.methodCard,
                method.primary && styles.primaryMethodCard,
                
              ]}
              // onPress={method.id === 'using_creation' ? handleUsingCreation : undefined}
              activeOpacity={0.8}>
              
              {method.primary && (
                <LinearGradient
                      colors={[theme.background, Colors.BlueCrayola]}
                  style={styles.methodCardGradient}>
                  <View style={styles.methodContent}>
                    <View style={styles.methodHeader}>
                      {/* <View style={styles.methodIconContainer}>
                        <Icon name={method.icon} size={24} color="#FFFFFF" />
                      </View> */}
                      <View style={styles.methodTextContainer}>
                        <Text style={[styles.methodTitle, styles.primaryMethodTitle]}>
                          {method.title}
                        </Text>
                        {index === 0 && (
                          <View style={styles.recommendedBadge}>
                            <Text style={styles.recommendedText}>Recommended</Text>
                          </View>
                        )}
                      </View>
                    </View>
                    <Text style={[styles.methodDescription, styles.primaryMethodDescription]}>
                      {method.description()}
                    </Text>
                  </View>
                </LinearGradient>
              )}

              {!method.primary && (
                <View style={styles.methodContent}>
                  <View style={styles.methodHeader}>
                    <View style={[styles.methodIconContainer, styles.secondaryIconContainer]}>
                      <Icon name={method.icon} size={24} color="#4F46E5" />
                    </View>
                    <View style={styles.methodTextContainer}>
                      <Text style={styles.methodTitle}>{method.title}</Text>
                    </View>
                  </View>
                  <Text style={styles.methodDescription}>{method.description()}</Text>
                </View>
              )}

              {/* Selection Indicator */}
              {index === 0 && (
                <View style={styles.selectionIndicator}>
                  <Icon name="check-circle" size={20} color="#059669" />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Info Section */}
        <View style={styles.infoSection}>
          <View style={styles.infoHeader}>
            <Icon name="info-outline" size={20} color="#4F46E5" />
            <Text style={styles.infoTitle}>Important Information</Text>
          </View>
          <View style={styles.infoPoints}>
            <View style={styles.infoPoint}>
              <Icon name="circle" size={8} color="#6B7280" style={{ marginTop: 4 }} />
              <Text style={styles.infoPointText}>
                ABHA number is a 14-digit health ID for all Indians
              </Text>
            </View>
            <View style={styles.infoPoint}>
              <Icon name="circle" size={8} color="#6B7280" style={{ marginTop: 4 }}/>
              <Text style={styles.infoPointText}>
                It will help link your health records across hospitals
              </Text>
            </View>
            <View style={styles.infoPoint}>
              <Icon name="circle" size={8} color="#6B7280" style={{ marginTop: 4 }}/>
              <Text style={styles.infoPointText}>
                Keep your mobile number active for verification
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Next Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleUsingCreation}
          activeOpacity={0.8}>
          <LinearGradient
            colors={[Colors.primary, Colors.BlueCrayola]}
            style={styles.nextButtonGradient}>
            <Text style={styles.nextButtonText}>Next</Text>
            <Icon name="arrow-forward" size={20} color="#FFFFFF" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
      </ImageBackground>
    </SafeAreaView>
    
  );
};



const createStyles =(theme:ThemeProps)=>
 StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  backBtn: {
    padding: 8,
    borderRadius: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 30,
 
    
  },
  headerIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  mainTitle: {
    fontSize: 18,
    fontWeight:'800',
    color:theme.headingText,
    textAlign: 'center',
    marginBottom: 8,
  },
  mainSubtitle: {
    fontSize: 14,
    color:theme.subText,
    textAlign: 'center',
    lineHeight: 22,
  },
  methodsContainer: {
    marginBottom: 32,
  },
  methodCard: {
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor:theme.borderTransparent,
    backgroundColor: theme.glassBackground,
    position: 'relative',
    overflow: 'hidden',
  },
  primaryMethodCard: {
    borderColor:Colors.primary,
  },

  methodCardGradient: {
    padding: 20,
  },
  methodContent: {
    padding: 20,
  },
  methodHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  methodIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  secondaryIconContainer: {
    backgroundColor: '#F0F9FF',
  },
  methodTextContainer: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.headingText,
    marginBottom: 12,
   
  },
  primaryMethodTitle: {
    color: '#FFFFFF',
  },
  recommendedBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    alignSelf: 'flex-start',
  
  },
  recommendedText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#10B981',
    textAlign: 'center',
    
  },
  methodDescription: {
    fontSize: 14,
    color: theme.subText,
    lineHeight: 20,
    
  },
  primaryMethodDescription: {
    color: '#E0E7FF',
  },
  selectionIndicator: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  infoSection: {
    backgroundColor:theme.glassBackground,
    borderRadius: 12,
    borderWidth: 1,
    borderRightColor: theme.borderColor,
    borderTopColor: theme.borderColor,
    borderBottomColor: theme.borderColor,
    padding: 16,
    borderLeftWidth: 4,

    borderLeftColor: '#4F46E5',
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.headingText,
    marginLeft: 8,
  },
  infoPoints: {
    gap: 8,
  },
  infoPoint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 8,
  },
  infoPointText: {
    fontSize: 14,
    color: theme.subText,
    
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
   
  },
  nextButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  nextButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginRight: 8,
  },
});

export default ABHACreationScreen;