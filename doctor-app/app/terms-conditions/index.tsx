import { COLORS } from '@/styles/styles';
import { termsData } from '@/utils/data';
import { isTablet } from '@/utils/utils';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from 'expo-router';
import { AlertCircle, ArrowLeft, Building, CheckCircle, FileText, Globe, Scale, Shield, Users } from "lucide-react-native";
import React from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export const termsAndConditionsData = {
  title: 'Use of YoloHealth website and platform.',
  desc: 'Please read and accept these terms and conditions carefully to use the website and registering on YoloHealth platform. If you disagree with these terms and conditions or any part of these terms and conditions, you must not use this website. This website uses cookies. By using this website and agreeing to these terms and conditions, you consent to our use of cookies in accordance with the terms of privacy policy.',
  title2: 'License to use website and platform.',
  desc2: 'Unless otherwise stated, YoloHealth and/or its licensors own the intellectual property rights in the website and material on the website. Subject to the license below, all these intellectual property rights are reserved. You may view, download for caching purposes only, and print pages from the website for your own personal use, subject to the restrictions set out below and elsewhere in these terms and conditions.',
  title3: 'Your privacy is critically important to us. At YoloHealth, we have a few fundamental principles:'
};

const tncData1 = [
  { title: 'Republish material from this website (including republication on another website)', icon: '🚫' },
  { title: 'Sell, rent or sub-license material from the website', icon: '💰' },
  { title: 'Show any material from the website in public', icon: '📺' },
  { title: 'Reproduce, duplicate, copy or otherwise exploit material on this website for a commercial purpose', icon: '📄' },
  { title: 'Edit or otherwise modify any material on the website', icon: '✏️' },
  { title: 'Redistribute material from this website (except for content specifically and expressly made available for redistribution)', icon: '📤' },
];

const tncData2 = [
  { title: "To the extent that the website is provided free-of-charge, for any direct loss", icon: '💸' },
  { title: "For any indirect, special or consequential loss", icon: '⚠️' },
  { title: "For any business losses, loss of revenue, income, profits or anticipated savings, loss of contracts or business relationships, loss of reputation or goodwill, or loss or corruption of information or data", icon: '📊' },
];

const tncData3 = [
  { title: "Death or personal injury caused by YoloHealth negligence", icon: '🏥' },
  { title: "Fraud or fraudulent misrepresentation on the part of YoloHealth", icon: '⚖️' },
  { title: "Matter which it would be illegal or unlawful for YoloHealth to exclude or limit, or to attempt or purport to exclude or limit, its liability", icon: '📋' },
];

const TermsConditionsScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Enhanced Header with Gradient */}
      <LinearGradient
        colors={["#89CFF0", "#7F9CF5"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.headerGradient}
      >
        <View style={styles.headerRow}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()} 
            activeOpacity={0.8}
          >
            <ArrowLeft color="#FFFFFF" size={responsiveHeight(2.5)} />
          </TouchableOpacity>
          <View style={styles.headerTitleContainer}>
            <Scale color="#FFFFFF" size={responsiveHeight(3)} />
            <Text style={styles.header}>Terms & Conditions</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.contentContainer}>
          
          {/* Hero Section */}
          <View style={styles.heroSection}>
            <Text style={styles.heroTitle}>Terms & Conditions</Text>
            <Text style={styles.heroSubtitle}>
              Please read these terms and conditions carefully before using our platform.
              Your use of YoloHealth constitutes acceptance of these terms.
            </Text>
          </View>

          {/* Website Usage Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIconContainer}>
                <Globe color={COLORS.primary} size={responsiveHeight(2.5)} />
              </View>
              <Text style={styles.cardTitle}>{termsAndConditionsData.title}</Text>
            </View>
            <Text style={styles.cardDescription}>
              {termsAndConditionsData.desc}
            </Text>
          </View>

          {/* License Section */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIconContainer}>
                <FileText color={COLORS.primary} size={responsiveHeight(2.5)} />
              </View>
              <Text style={styles.cardTitle}>{termsAndConditionsData.title2}</Text>
            </View>
            <Text style={styles.cardDescription}>
              {termsAndConditionsData.desc2}
            </Text>
          </View>

          {/* Prohibited Activities */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={[styles.cardIconContainer, { backgroundColor: '#fee2e2' }]}>
                <AlertCircle color="#dc2626" size={responsiveHeight(2.5)} />
              </View>
              <Text style={styles.cardTitle}>Prohibited Activities</Text>
            </View>
            <Text style={styles.cardSubtitle}>You must not:</Text>
            
            <View style={styles.prohibitedGrid}>
              {tncData1.map((item, index) => (
                <View style={styles.prohibitedCard} key={index}>
                  <View style={styles.prohibitedHeader}>
                    <Text style={styles.prohibitedIcon}>{item.icon}</Text>
                    <View style={styles.prohibitedNumber}>
                      <Text style={styles.prohibitedNumberText}>{index + 1}</Text>
                    </View>
                  </View>
                  <Text style={styles.prohibitedText}>{item.title}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Dynamic Terms Sections */}
          {termsData?.sections && Object.entries(termsData.sections).map(([key, section], index) => (
            <View style={styles.card} key={key}>
              <View style={styles.cardHeader}>
                <View style={styles.cardIconContainer}>
                  {index % 4 === 0 && <Shield color={COLORS.primary} size={responsiveHeight(2.5)} />}
                  {index % 4 === 1 && <Users color={COLORS.primary} size={responsiveHeight(2.5)} />}
                  {index % 4 === 2 && <Building color={COLORS.primary} size={responsiveHeight(2.5)} />}
                  {index % 4 === 3 && <FileText color={COLORS.primary} size={responsiveHeight(2.5)} />}
                </View>
                <Text style={styles.cardTitle}>{section.title}</Text>
              </View>
              
              {/* Render all data fields dynamically */}
              {Object.entries(section).map(([dataKey, dataValue]) => {
                if (dataKey !== 'title' && dataValue) {
                  return (
                    <Text key={dataKey} style={styles.cardDescription}>
                      {dataValue}
                    </Text>
                  );
                }
                return null;
              })}
            </View>
          ))}

          {/* Limitation of Liability */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={[styles.cardIconContainer, { backgroundColor: '#fef3c7' }]}>
                <AlertCircle color="#d97706" size={responsiveHeight(2.5)} />
              </View>
              <Text style={styles.cardTitle}>Limitation of Liability</Text>
            </View>
            <Text style={styles.cardSubtitle}>
              YoloHealth will not be liable:
            </Text>
            
            <View style={styles.liabilityGrid}>
              {tncData2.map((item, index) => (
                <View style={styles.liabilityCard} key={index}>
                  <View style={styles.liabilityHeader}>
                    <Text style={styles.liabilityIcon}>{item.icon}</Text>
                    <Text style={styles.liabilityNumber}>{String.fromCharCode(97 + index)}.</Text>
                  </View>
                  <Text style={styles.liabilityText}>{item.title}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Exceptions to Limitations */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={[styles.cardIconContainer, { backgroundColor: '#dcfce7' }]}>
                <CheckCircle color="#16a34a" size={responsiveHeight(2.5)} />
              </View>
              <Text style={styles.cardTitle}>Exceptions to Limitations</Text>
            </View>
            <Text style={styles.cardSubtitle}>
              The limitations of liability set out above shall not apply to liability for:
            </Text>
            
            <View style={styles.exceptionsGrid}>
              {tncData3.map((item, index) => (
                <View style={styles.exceptionCard} key={index}>
                  <View style={styles.exceptionHeader}>
                    <Text style={styles.exceptionIcon}>{item.icon}</Text>
                    <View style={styles.exceptionBullet}>
                      <CheckCircle color="#16a34a" size={responsiveHeight(1.5)} />
                    </View>
                  </View>
                  <Text style={styles.exceptionText}>{item.title}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Important Notice */}
          <View style={styles.noticeCard}>
            <View style={styles.noticeHeader}>
              <AlertCircle color="#dc2626" size={responsiveHeight(2.5)} />
              <Text style={styles.noticeTitle}>Important Notice</Text>
            </View>
            <Text style={styles.noticeText}>
              By using YoloHealth platform, you acknowledge that you have read, understood, 
              and agree to be bound by these terms and conditions. If you do not agree to these terms, 
              please discontinue use of our services immediately.
            </Text>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            {/* <Text style={styles.footerText}>
              Last updated: {new Date().toLocaleDateString()}
            </Text> */}
            <Text style={styles.footerSubtext}>
              For questions about these terms, please contact our support team.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  headerGradient: {
    paddingBottom: responsiveHeight(1),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: isTablet ? responsiveWidth(3) : responsiveWidth(4),
    paddingVertical: isTablet ? responsiveHeight(1.5) : responsiveHeight(2),
  },
  backButton: {
    marginRight: isTablet ? responsiveWidth(2) : responsiveWidth(3),
    padding: isTablet ? responsiveWidth(1) : responsiveWidth(2),
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  header: {
    fontSize: isTablet ? responsiveFontSize(1.8) : responsiveFontSize(2.5),
    fontWeight: '700',
    color: '#FFFFFF',
    marginLeft: responsiveWidth(2),
  },
  scrollContent: {
    flexGrow: 1,
  },
  contentContainer: {
    paddingHorizontal: isTablet ? responsiveWidth(3) : responsiveWidth(4),
    paddingBottom: responsiveHeight(5),
  },
  heroSection: {
    paddingVertical: responsiveHeight(3),
    paddingHorizontal: responsiveWidth(2),
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: isTablet ? responsiveFontSize(2.2) : responsiveFontSize(2.8),
    fontWeight: '800',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: responsiveHeight(1),
  },
  heroSubtitle: {
    fontSize: isTablet ? responsiveFontSize(1.3) : responsiveFontSize(1.6),
    lineHeight: responsiveHeight(2.5),
    color: '#6b7280',
    textAlign: 'center',
    maxWidth: '90%',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: isTablet ? responsiveWidth(3) : responsiveWidth(5),
    marginVertical: responsiveHeight(1),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(1.5),
  },
  cardIconContainer: {
    width: responsiveHeight(4.5),
    height: responsiveHeight(4.5),
    borderRadius: 12,
    backgroundColor: '#e0f2fe',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: responsiveWidth(3),
  },
  cardTitle: {
    fontSize: isTablet ? responsiveFontSize(1.5) : responsiveFontSize(2),
    fontWeight: '700',
    color: '#1f2937',
    flex: 1,
  },
  cardSubtitle: {
    fontSize: isTablet ? responsiveFontSize(1.3) : responsiveFontSize(1.6),
    fontWeight: '600',
    color: '#374151',
    marginBottom: responsiveHeight(1.2),
  },
  cardDescription: {
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.5),
    lineHeight: responsiveHeight(2.2),
    color: '#6b7280',
    marginBottom: responsiveHeight(1),
  },
  prohibitedGrid: {
    marginTop: responsiveHeight(1),
  },
  prohibitedCard: {
    backgroundColor: '#fef2f2',
    borderRadius: 12,
    padding: isTablet ? responsiveWidth(2.5) : responsiveWidth(4),
    marginBottom: responsiveHeight(1.2),
    borderLeftWidth: 4,
    borderLeftColor: '#dc2626',
  },
  prohibitedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(0.8),
  },
  prohibitedIcon: {
    fontSize: isTablet ? responsiveFontSize(1.6) : responsiveFontSize(2),
    marginRight: responsiveWidth(2),
  },
  prohibitedNumber: {
    width: responsiveHeight(2.5),
    height: responsiveHeight(2.5),
    borderRadius: 12,
    backgroundColor: '#dc2626',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 'auto',
  },
  prohibitedNumberText: {
    fontSize: isTablet ? responsiveFontSize(1) : responsiveFontSize(1.2),
    fontWeight: '600',
    color: '#ffffff',
  },
  prohibitedText: {
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.4),
    lineHeight: responsiveHeight(2),
    color: '#991b1b',
    fontWeight: '500',
  },
  liabilityGrid: {
    marginTop: responsiveHeight(1),
  },
  liabilityCard: {
    backgroundColor: '#fffbeb',
    borderRadius: 12,
    padding: isTablet ? responsiveWidth(2.5) : responsiveWidth(4),
    marginBottom: responsiveHeight(1.2),
    borderLeftWidth: 4,
    borderLeftColor: '#d97706',
  },
  liabilityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(0.8),
  },
  liabilityIcon: {
    fontSize: isTablet ? responsiveFontSize(1.6) : responsiveFontSize(2),
    marginRight: responsiveWidth(2),
  },
  liabilityNumber: {
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.4),
    fontWeight: '600',
    color: '#92400e',
    marginLeft: 'auto',
  },
  liabilityText: {
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.4),
    lineHeight: responsiveHeight(2),
    color: '#92400e',
  },
  exceptionsGrid: {
    marginTop: responsiveHeight(1),
  },
  exceptionCard: {
    backgroundColor: '#f0fdf4',
    borderRadius: 12,
    padding: isTablet ? responsiveWidth(2.5) : responsiveWidth(4),
    marginBottom: responsiveHeight(1.2),
    borderLeftWidth: 4,
    borderLeftColor: '#16a34a',
  },
  exceptionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(0.8),
  },
  exceptionIcon: {
    fontSize: isTablet ? responsiveFontSize(1.6) : responsiveFontSize(2),
    marginRight: responsiveWidth(2),
  },
  exceptionBullet: {
    marginLeft: 'auto',
  },
  exceptionText: {
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.4),
    lineHeight: responsiveHeight(2),
    color: '#166534',
  },
  noticeCard: {
    backgroundColor: '#fef2f2',
    borderRadius: 16,
    padding: isTablet ? responsiveWidth(3) : responsiveWidth(5),
    marginVertical: responsiveHeight(2),
    borderWidth: 2,
    borderColor: '#fca5a5',
  },
  noticeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(1),
  },
  noticeTitle: {
    fontSize: isTablet ? responsiveFontSize(1.5) : responsiveFontSize(1.8),
    fontWeight: '700',
    color: '#dc2626',
    marginLeft: responsiveWidth(2),
  },
  noticeText: {
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.5),
    lineHeight: responsiveHeight(2.2),
    color: '#991b1b',
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: responsiveHeight(3),
    marginTop: responsiveHeight(2),
  },
  footerText: {
    fontSize: isTablet ? responsiveFontSize(1.1) : responsiveFontSize(1.3),
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: responsiveHeight(0.5),
  },
  footerSubtext: {
    fontSize: isTablet ? responsiveFontSize(1) : responsiveFontSize(1.2),
    color: '#9ca3af',
    textAlign: 'center',
  },
});

export default TermsConditionsScreen;