import { View, Text, Image, Pressable, TouchableOpacity } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { ICON } from 'images/Icon'
import { CustomText } from 'components/Text/CustomText'

import Fonts from 'configs/Fonts'
import { PlusIcon } from 'react-native-heroicons/solid'
import { Colors } from 'configs'
import FastImage from 'react-native-fast-image'
import { useTranslation } from 'react-i18next'
type Props = {
  accessTokenForDietPlanner: string | null
  navigateDietScreen: (accessToken: string) => void
  handleSmartDiet: () => void
}



const SmartDietPlan = ({accessTokenForDietPlanner,navigateDietScreen,handleSmartDiet}:Props) => {
  const {t} = useTranslation();
  return (
    <View style={{marginBottom: 5}}>
       <LinearGradient
                  colors={[
                    'rgba(247,234,163,1)',
                    'rgba(236,180,238,0.56)',
                    'rgba(163,203,247,1)',
                  ]}
                  start={{x: -0.029, y: 0.129}}
                  end={{x: 1, y: 1}}
                  locations={[0, 0.464, 1.007]}
                  className=" bg-blue-100  self-center"
                  style={{
                    borderRadius: 10,
                    width: responsiveWidth(95),
                    height: responsiveHeight(20),
                    shadowColor: 'rgba(0, 0, 0, 0.6)',
                    shadowOffset: {
                      width: 0,
                      height: 13,
                    },
                    shadowOpacity: 0.55,
                    shadowRadius: 14.86,
                    elevation: 18,
                  }}>
                  <View
                    className=" py-2 pl-3 "
                    style={{borderTopRightRadius: 10, borderTopLeftRadius: 10}}>
                    <CustomText
                      fontWeight="semibold"
                      className="text-lg text-slate-700"
                      style={{
                        fontSize: responsiveFontSize(2),
                      }}>
                     {
                        t('sections.smart_diet_plan')
                     }
                    </CustomText>
                  </View>
                  <View className="flex-1 flex-row items-center  justify-between px-4 pb-4">
                    {accessTokenForDietPlanner !== null ? (
                      <TouchableOpacity
                        className="bg-white/30  gap-x-1 flex-row px-4  items-center rounded-full "
                        // onPress={checkUserRegisteredForSmartDietPlan}
                        onPress={() =>
                          navigateDietScreen(accessTokenForDietPlanner)
                        }>
                        <Text
                          style={{
                            fontSize: responsiveFontSize(1.8),
                            fontFamily: Fonts.SemiBold,
                            color: Colors.Gray,
                            lineHeight: responsiveFontSize(2.5),
                          }}>
                         {t('sections.smart_diet_plan')}
                        </Text>
                      </TouchableOpacity>
                    ) : (
                      <Pressable
                        className="bg-white/30 px-2 py-3 gap-x-1 flex-row   items-center rounded-full "
                        // onPress={checkUserRegisteredForSmartDietPlan}
                        onPress={handleSmartDiet}>
                        <PlusIcon size={20} color={Colors.Dark} />
                        <CustomText
                          style={{
                            fontSize: responsiveFontSize(1.4),
                            color: Colors.Dark,
                            lineHeight: responsiveFontSize(2.5),
                          }}>
                          { t('sections.add_diet_plan')}
                        </CustomText>
                      </Pressable>
                    )}
                    <FastImage
                      source={ICON.dietPlan}
                      style={{
                        height: responsiveHeight(40),
                        width: responsiveWidth(40),
                        marginBottom: 30,
                      }}
                      resizeMode={FastImage.resizeMode.contain}
                    />
                  </View>
                </LinearGradient>
    </View>
  )
}

export default SmartDietPlan