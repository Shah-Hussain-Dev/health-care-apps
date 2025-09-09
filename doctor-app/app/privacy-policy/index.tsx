import { COLORS } from "@/styles/styles";
import { isTablet } from "@/utils/utils";
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from "expo-router";
import { ArrowLeft, CheckCircle, Eye, FileText, Lock, Shield, Users } from "lucide-react-native";
import React from "react";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get('window');

export default function PrivacyPolicyScreen() {
  const navigation = useNavigation();
  
  const principleIcons = [Shield, Eye, Lock, Users, FileText];
  
  const ppData1 = [
    'We are thoughtful about the personal information we ask you to provide and the personal information that we collect about you through the operation of our services.',
    'We store personal information for only as long as we have a reason to keep it.',
    'We aim to make it as simple as possible for you to control what information on your website is shared publicly (or kept private), indexed by search engines, and permanently deleted.',
    'We help protect you from overreaching government demands for your personal information.',
    'We aim for full transparency on how we gather, use, and share your personal information.',
  ];
  
  const ppData2 = [
    'Information provided on website.',
    'User login and user centric services',
    'Analyst login and services',
  ];
  
  const ppData3 = [
    {
      title: 'Basic Account Information',
      description: 'We ask for basic information from you in order to set up your account.',
      icon: '👤',
    },
    {
      title: 'Public Profile Information',
      description: 'If you have an account with us, we collect the information that you provide for your public profile.',
      icon: '🌐',
    },
    {
      title: 'Health History',
      description: 'If you store your health records on our platform, you provide your health, demographic and historical information relating to your health.',
      icon: '🏥',
    },
    {
      title: 'Transaction and Billing Information',
      description: 'If you buy something from us you will provide additional personal and payment information that is required to process the transaction and your payment.',
      icon: '💳',
    },
    {
      title: 'Content Information',
      description: 'Depending on the Services you use, you may also provide us with information about you in draft and published content.',
      icon: '📝',
    },
  ];
  
  const ppData4 = [
    {
      title: 'Log Information',
      description: 'Like most online service providers, we collect information that web browsers, mobile devices, and servers typically make available, such as the browser type, IP address, unique device identifiers.',
      icon: '📊',
    },
    {
      title: 'Usage Information',
      description: 'We may determine the approximate location of your device from your IP address. We collect and use this information to calculate how many people visit our Services.',
      icon: '📍',
    },
    {
      title: 'Stored Information',
      description: 'If you store your health records on our platform, you provide your health, demographic and historical information relating to your health.',
      icon: '💾',
    },
    {
      title: 'Interactions with Other Users\' Sites',
      description: 'We collect some information about your interactions with other users\' sites while you are logged in to your account with us.',
      icon: '🤝',
    },
  ];

  const ppData5 = [
    'To provide our Services for example, to show you your health history, book doctor appointments, etc.',
    'To further develop and improve our Services–for example by adding new features that we think our users will enjoy.',
    'To monitor and analyse trends and better understand how users interact with our Services.',
    'To monitor and prevent any problems with our Services, protect the security of our Services.',
    'To communicate with you, for example through an email, about offers and promotions.',
    'To personalize your experience using our Services, provide content recommendations.',
  ];

  const ppData6 = [
    {
      title: 'Subsidiaries, Employees, and Independent Contractors',
      description: 'We may disclose information about you to our subsidiaries, our employees, and individuals who are our independent contractors.',
      icon: '🏢',
    },
    {
      title: 'Third Party Vendors',
      description: 'We may share information about you with third party vendors who need to know information about you in order to provide their services.',
      icon: '🤝',
    },
    {
      title: 'Legal Requests',
      description: 'We may disclose information about you in response to a subpoena, court order, or other governmental request.',
      icon: '⚖️',
    },
    {
      title: 'To Protect Rights, Property, and Others',
      description: 'We may disclose information about you when we believe disclosure is reasonably necessary to protect rights.',
      icon: '🛡️',
    },
    {
      title: 'Business Transfers',
      description: 'In connection with any merger, sale of company assets, or acquisition of all or a portion of our business.',
      icon: '🔄',
    },
    {
      title: 'With Your Consent',
      description: 'We may share and disclose information with your consent or at your direction.',
      icon: '✅',
    },
  ];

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
            <Shield color="#FFFFFF" size={responsiveHeight(3)} />
            <Text style={styles.header}>Privacy Policy</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        <View style={styles.contentContainer}>
          
          {/* Hero Section */}
          <View style={styles.heroSection}>
            <Text style={styles.heroTitle}>Your Privacy Matters</Text>
            <Text style={styles.heroSubtitle}>
              This Privacy Policy helps you understand what information we collect, 
              why we collect it, and how you can manage your data.
            </Text>
          </View>

          {/* Fundamental Principles Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIconContainer}>
                <Shield color={COLORS.primary} size={responsiveHeight(2.5)} />
              </View>
              <Text style={styles.cardTitle}>Our Fundamental Principles</Text>
            </View>
            
            <View style={styles.principlesList}>
              {ppData1.map((item, index) => (
                <View style={styles.principleItem} key={index}>
                  <View style={styles.principleIconContainer}>
                    <CheckCircle color="#10B981" size={responsiveHeight(2)} />
                  </View>
                  <Text style={styles.principleText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Services Covered */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIconContainer}>
                <FileText color={COLORS.primary} size={responsiveHeight(2.5)} />
              </View>
              <Text style={styles.cardTitle}>Services Covered</Text>
            </View>
            
            <View style={styles.servicesList}>
              {ppData2.map((item, index) => (
                <View style={styles.serviceItem} key={index}>
                  <View style={styles.serviceNumber}>
                    <Text style={styles.serviceNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.serviceText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Information We Collect */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Information We Collect</Text>
            <Text style={styles.sectionDescription}>
              We only collect information about you if we have a reason to do so—for example, 
              to provide our Services, to communicate with you, or to make our Services better.
            </Text>
          </View>

          {/* Information You Provide */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIconContainer}>
                <Users color={COLORS.primary} size={responsiveHeight(2.5)} />
              </View>
              <Text style={styles.cardTitle}>Information You Provide to Us</Text>
            </View>
            <Text style={styles.cardSubtitle}>
              It's probably no surprise that we collect information that you provide to us.
            </Text>

            <View style={styles.infoGrid}>
              {ppData3.map((item, index) => (
                <View style={styles.infoCard} key={index}>
                  <View style={styles.infoCardHeader}>
                    <Text style={styles.infoIcon}>{item.icon}</Text>
                    <Text style={styles.infoCardTitle}>{item.title}</Text>
                  </View>
                  <Text style={styles.infoCardDescription}>{item.description}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Information We Collect Automatically */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIconContainer}>
                <Eye color={COLORS.primary} size={responsiveHeight(2.5)} />
              </View>
              <Text style={styles.cardTitle}>Information We Collect Automatically</Text>
            </View>
            <Text style={styles.cardSubtitle}>
              We also collect some information automatically to improve our services.
            </Text>

            <View style={styles.infoGrid}>
              {ppData4.map((item, index) => (
                <View style={styles.infoCard} key={index}>
                  <View style={styles.infoCardHeader}>
                    <Text style={styles.infoIcon}>{item.icon}</Text>
                    <Text style={styles.infoCardTitle}>{item.title}</Text>
                  </View>
                  <Text style={styles.infoCardDescription}>{item.description}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Purposes for Using Information */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIconContainer}>
                <Lock color={COLORS.primary} size={responsiveHeight(2.5)} />
              </View>
              <Text style={styles.cardTitle}>How We Use Your Information</Text>
            </View>
            <Text style={styles.cardSubtitle}>
              We use information about you for the purposes listed below:
            </Text>

            <View style={styles.purposesList}>
              {ppData5.map((item, index) => (
                <View style={styles.purposeItem} key={index}>
                  <View style={styles.purposeNumber}>
                    <Text style={styles.purposeNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.purposeText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* How We Share Information */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIconContainer}>
                <Users color={COLORS.primary} size={responsiveHeight(2.5)} />
              </View>
              <Text style={styles.cardTitle}>How We Share Information</Text>
            </View>
            <Text style={styles.cardSubtitle}>
              We do not sell our users' private personal information. Here's how we may share it:
            </Text>

            <View style={styles.infoGrid}>
              {ppData6.map((item, index) => (
                <View style={styles.infoCard} key={index}>
                  <View style={styles.infoCardHeader}>
                    <Text style={styles.infoIcon}>{item.icon}</Text>
                    <Text style={styles.infoCardTitle}>{item.title}</Text>
                  </View>
                  <Text style={styles.infoCardDescription}>{item.description}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            {/* <Text style={styles.footerText}>
              Last updated: {new Date().toLocaleDateString()}
            </Text> */}
            <Text style={styles.footerSubtext}>
              If you have any questions about this Privacy Policy, please contact us.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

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
  container: {
    flex: 1,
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
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.5),
    color: '#6b7280',
    marginBottom: responsiveHeight(1.5),
    lineHeight: responsiveHeight(2.2),
  },
  sectionCard: {
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: isTablet ? responsiveWidth(3) : responsiveWidth(5),
    marginVertical: responsiveHeight(1),
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  sectionTitle: {
    fontSize: isTablet ? responsiveFontSize(1.6) : responsiveFontSize(2.2),
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: responsiveHeight(0.5),
  },
  sectionDescription: {
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.5),
    color: '#6b7280',
    lineHeight: responsiveHeight(2.2),
  },
  principlesList: {
    marginTop: responsiveHeight(1),
  },
  principleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: responsiveHeight(1.5),
  },
  principleIconContainer: {
    marginTop: responsiveHeight(0.2),
    marginRight: responsiveWidth(3),
  },
  principleText: {
    flex: 1,
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.5),
    lineHeight: responsiveHeight(2.2),
    color: '#374151',
  },
  servicesList: {
    marginTop: responsiveHeight(1),
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(1.2),
  },
  serviceNumber: {
    width: responsiveHeight(3),
    height: responsiveHeight(3),
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: responsiveWidth(3),
  },
  serviceNumberText: {
    fontSize: isTablet ? responsiveFontSize(1.1) : responsiveFontSize(1.4),
    fontWeight: '600',
    color: '#ffffff',
  },
  serviceText: {
    flex: 1,
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.5),
    color: '#374151',
    fontWeight: '500',
  },
  infoGrid: {
    marginTop: responsiveHeight(1),
  },
  infoCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: isTablet ? responsiveWidth(2.5) : responsiveWidth(4),
    marginBottom: responsiveHeight(1.2),
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  infoCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(0.8),
  },
  infoIcon: {
    fontSize: isTablet ? responsiveFontSize(1.6) : responsiveFontSize(2),
    marginRight: responsiveWidth(2.5),
  },
  infoCardTitle: {
    fontSize: isTablet ? responsiveFontSize(1.3) : responsiveFontSize(1.6),
    fontWeight: '600',
    color: '#1f2937',
    flex: 1,
  },
  infoCardDescription: {
    fontSize: isTablet ? responsiveFontSize(1.1) : responsiveFontSize(1.4),
    lineHeight: responsiveHeight(2),
    color: '#6b7280',
  },
  purposesList: {
    marginTop: responsiveHeight(1),
  },
  purposeItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: responsiveHeight(1.5),
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: isTablet ? responsiveWidth(2) : responsiveWidth(3),
  },
  purposeNumber: {
    width: responsiveHeight(2.5),
    height: responsiveHeight(2.5),
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: responsiveWidth(3),
    marginTop: responsiveHeight(0.2),
  },
  purposeNumberText: {
    fontSize: isTablet ? responsiveFontSize(1) : responsiveFontSize(1.2),
    fontWeight: '600',
    color: '#ffffff',
  },
  purposeText: {
    flex: 1,
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.5),
    lineHeight: responsiveHeight(2.2),
    color: '#374151',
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