import { isTablet } from '@/utils/utils';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft, Clock, Facebook, Globe2, Headset, Heart, Instagram, Linkedin, Mail, MessageCircleIcon, Phone, Send, Twitter } from 'lucide-react-native';
import React from 'react';
import { Dimensions, Linking, ScrollView, StyleSheet, Text, ToastAndroid, TouchableOpacity, View } from 'react-native';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';

const { width } = Dimensions.get('window');

type ContactUsProps = {
  title: string;
  type: 'mail' | 'number' | 'website';
  icon: React.ReactNode;
  description: string;
  category: 'support' | 'social' | 'contact';
  color?: string;
};

const Colors = {
  primary: '#3498db',
  background: '#f8fafc',
  cardBackground: '#ffffff',
  text: '#1f2937',
  textSecondary: '#6b7280',
  border: '#e5e7eb',
  success: '#10b981',
  info: '#3b82f6',
  warning: '#f59e0b',
};

const ICON_SIZE = isTablet ? responsiveHeight(2.5) : responsiveHeight(3);

const ContactUsData: ContactUsProps[] = [
  { 
    title: 'Customer Service', 
    type: 'mail', 
    icon: <Mail color="#ffffff" size={ICON_SIZE} />, 
    description: 'support@yolohealth.in',
    category: 'support',
    color: '#3b82f6'
  },
  { 
    title: 'WhatsApp Support', 
    type: 'number', 
    icon: <MessageCircleIcon color="#ffffff" size={ICON_SIZE} />, 
    description: '+91-8655607539',
    category: 'support',
    color: '#10b981'
  },
  { 
    title: 'Call Us', 
    type: 'number', 
    icon: <Phone color="#ffffff" size={ICON_SIZE} />, 
    description: '+91-9168586666',
    category: 'contact',
    color: '#f59e0b'
  },
  { 
    title: 'Official Website', 
    type: 'website', 
    icon: <Globe2 color="#ffffff" size={ICON_SIZE} />, 
    description: 'https://yolohealth.in/',
    category: 'contact',
    color: '#6366f1'
  },
  { 
    title: 'Facebook', 
    type: 'website', 
    icon: <Facebook color="#ffffff" size={ICON_SIZE} />, 
    description: 'https://www.facebook.com/YoloHealthIn',
    category: 'social',
    color: '#1877f2'
  },
  { 
    title: 'Instagram', 
    type: 'website', 
    icon: <Instagram color="#ffffff" size={ICON_SIZE} />, 
    description: 'https://www.instagram.com/yolohealthin',
    category: 'social',
    color: '#e4405f'
  },
  { 
    title: 'Twitter', 
    type: 'website', 
    icon: <Twitter color="#ffffff" size={ICON_SIZE} />, 
    description: 'https://twitter.com/YoloHealth_In',
    category: 'social',
    color: '#1da1f2'
  },
  { 
    title: 'LinkedIn', 
    type: 'website', 
    icon: <Linkedin color="#ffffff" size={ICON_SIZE} />, 
    description: 'https://www.linkedin.com/company/yolo-health/about',
    category: 'social',
    color: '#0a66c2'
  },
];

const HelpSupportScreen = () => {
  const navigation = useNavigation();

  const openLink = async (item: ContactUsProps) => {
    try {
      const isSupported = await Linking.canOpenURL(item?.description);
      if (isSupported) {
        if (item.type === 'website') {
          await Linking.openURL(item?.description);
        }
      } else if (item.type === 'mail') {
        await Linking.openURL(`mailto:${item?.description}`);
      } else if (item.type === 'number') {
        if (item.title.includes('WhatsApp')) {
          await Linking.openURL(`whatsapp://send?phone=${item?.description.replace(/[^0-9]/g, '')}`);
        } else {
          await Linking.openURL(`tel:${item?.description}`);
        }
      } else {
        ToastAndroid.show('Link is not able to open', ToastAndroid.SHORT);
      }
    } catch {
      ToastAndroid.show('Failed to open link', ToastAndroid.SHORT);
    }
  };

  const supportItems = ContactUsData.filter(item => item.category === 'support');
  const contactItems = ContactUsData.filter(item => item.category === 'contact');
  const socialItems = ContactUsData.filter(item => item.category === 'social');

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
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
            <Headset color="#FFFFFF" size={responsiveHeight(3)} />
            <Text style={styles.header}>Contact Us</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroIconContainer}>
            <Heart color="#ffffff" size={responsiveHeight(4)} />
          </View>
          <Text style={styles.heroTitle}>We'd Love to Hear from You!</Text>
          <Text style={styles.heroSubtitle}>
            Get in touch with our team for support, feedback, or any questions you may have.
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickActionCard} onPress={() => openLink(supportItems[0])}>
              <LinearGradient
                colors={['#3b82f6', '#1d4ed8']}
                style={styles.quickActionGradient}
              >
                <Mail color="#ffffff" size={responsiveHeight(2.5)} />
                <Text style={styles.quickActionText}>Email Us</Text>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickActionCard} onPress={() => openLink(supportItems[1])}>
              <LinearGradient
                colors={['#10b981', '#059669']}
                style={styles.quickActionGradient}
              >
                <MessageCircleIcon color="#ffffff" size={responsiveHeight(2.5)} />
                <Text style={styles.quickActionText}>WhatsApp</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIconContainer, { backgroundColor: '#dbeafe' }]}>
              <Headset color="#3b82f6" size={responsiveHeight(2.5)} />
            </View>
            <Text style={styles.sectionTitle}>Customer Support</Text>
          </View>
          
          {supportItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.contactCard} 
              activeOpacity={0.8} 
              onPress={() => openLink(item)}
            >
              <View style={[styles.cardIconContainer, { backgroundColor: item.color }]}>
                {item.icon}
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDescription}>{item.description}</Text>
                <View style={styles.cardBadge}>
                  <Text style={styles.cardBadgeText}>Tap to contact</Text>
                </View>
              </View>
              <View style={styles.cardArrow}>
                <Send color={Colors.textSecondary} size={responsiveHeight(2)} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIconContainer, { backgroundColor: '#f3e8ff' }]}>
              <Globe2 color="#8b5cf6" size={responsiveHeight(2.5)} />
            </View>
            <Text style={styles.sectionTitle}>Contact Information</Text>
          </View>
          
          {contactItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.contactCard} 
              activeOpacity={0.8} 
              onPress={() => openLink(item)}
            >
              <View style={[styles.cardIconContainer, { backgroundColor: item.color }]}>
                {item.icon}
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDescription}>{item.description}</Text>
                <View style={styles.cardBadge}>
                  <Text style={styles.cardBadgeText}>Visit now</Text>
                </View>
              </View>
              <View style={styles.cardArrow}>
                <Send color={Colors.textSecondary} size={responsiveHeight(2)} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Social Media */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIconContainer, { backgroundColor: '#fef3c7' }]}>
              <Heart color="#f59e0b" size={responsiveHeight(2.5)} />
            </View>
            <Text style={styles.sectionTitle}>Follow Us</Text>
          </View>
          <Text style={styles.sectionSubtitle}>Stay connected on social media</Text>
          
          <View style={styles.socialGrid}>
            {socialItems.map((item, index) => (
              <TouchableOpacity 
                key={index} 
                style={styles.socialCard} 
                activeOpacity={0.8} 
                onPress={() => openLink(item)}
              >
                <LinearGradient
                  colors={[item.color || Colors.primary, item.color || Colors.primary]}
                  style={styles.socialCardGradient}
                >
                  <View style={styles.socialIconContainer}>
                    {item.icon}
                  </View>
                  <Text style={styles.socialCardTitle}>{item.title}</Text>
                  <Text style={styles.socialCardDescription}>Follow us</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Business Hours Card */}
        <View style={styles.businessHoursCard}>
          <View style={styles.businessHoursHeader}>
            <Clock color="#6366f1" size={responsiveHeight(2.5)} />
            <Text style={styles.businessHoursTitle}>Business Hours</Text>
          </View>
          <View style={styles.businessHoursContent}>
            <View style={styles.businessHoursRow}>
              <Text style={styles.businessHoursDay}>Monday - Friday</Text>
              <Text style={styles.businessHoursTime}>9:00 AM - 6:30 PM</Text>
            </View>
            {/* <View style={styles.businessHoursRow}>
              <Text style={styles.businessHoursDay}>Saturday</Text>
              <Text style={styles.businessHoursTime}>9:00 AM - 4:00 PM</Text>
            </View> */}
            {/* <View style={styles.businessHoursRow}>
              <Text style={styles.businessHoursDay}>Sunday</Text>
              <Text style={styles.businessHoursTime}>Closed</Text>
            </View> */}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>YoloHealth Team</Text>
          <Text style={styles.footerSubtext}>
            We're here to help you on your health journey
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerGradient: {
    paddingBottom: responsiveHeight(1),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: isTablet ? responsiveWidth(3) : responsiveWidth(4),
    paddingVertical: isTablet ? responsiveHeight(1.5) : responsiveHeight(2),
    paddingTop: isTablet ? responsiveHeight(3) : responsiveHeight(5),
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: responsiveHeight(4),
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: responsiveHeight(3),
    paddingHorizontal: responsiveWidth(4),
  },
  heroIconContainer: {
    width: responsiveHeight(8),
    height: responsiveHeight(8),
    borderRadius: 40,
    backgroundColor: '#f59e0b',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: responsiveHeight(2),
    shadowColor: '#f59e0b',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  heroTitle: {
    fontSize: isTablet ? responsiveFontSize(2.2) : responsiveFontSize(2.8),
    fontWeight: '800',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: responsiveHeight(1),
  },
  heroSubtitle: {
    fontSize: isTablet ? responsiveFontSize(1.3) : responsiveFontSize(1.6),
    lineHeight: responsiveHeight(2.5),
    color: Colors.textSecondary,
    textAlign: 'center',
    maxWidth: '90%',
  },
  quickActionsContainer: {
    paddingHorizontal: responsiveWidth(4),
    marginBottom: responsiveHeight(2),
  },
  quickActionsGrid: {
    flexDirection: 'row',
    gap: responsiveWidth(3),
  },
  quickActionCard: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  quickActionGradient: {
    paddingVertical: responsiveHeight(2.5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionText: {
    fontSize: isTablet ? responsiveFontSize(1.3) : responsiveFontSize(1.6),
    fontWeight: '600',
    color: '#ffffff',
    marginTop: responsiveHeight(0.8),
  },
  section: {
    paddingHorizontal: responsiveWidth(4),
    marginBottom: responsiveHeight(3),
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(1.5),
  },
  sectionIconContainer: {
    width: responsiveHeight(4),
    height: responsiveHeight(4),
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: responsiveWidth(3),
  },
  sectionTitle: {
    fontSize: isTablet ? responsiveFontSize(1.6) : responsiveFontSize(2.2),
    fontWeight: '700',
    color: Colors.text,
    marginBottom: responsiveHeight(1),
  },
  sectionSubtitle: {
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.5),
    color: Colors.textSecondary,
    marginBottom: responsiveHeight(1.5),
    marginLeft: responsiveWidth(1),
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: isTablet ? responsiveWidth(3) : responsiveWidth(4),
    marginBottom: responsiveHeight(1.5),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: 'transparent',
  },
  cardIconContainer: {
    width: responsiveHeight(5),
    height: responsiveHeight(5),
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: responsiveWidth(4),
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: isTablet ? responsiveFontSize(1.4) : responsiveFontSize(1.8),
    fontWeight: '600',
    color: Colors.text,
    marginBottom: responsiveHeight(0.3),
  },
  cardDescription: {
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.5),
    color: Colors.textSecondary,
    marginBottom: responsiveHeight(0.5),
  },
  cardBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(0.3),
    borderRadius: 12,
  },
  cardBadgeText: {
    fontSize: isTablet ? responsiveFontSize(1) : responsiveFontSize(1.2),
    color: '#64748b',
    fontWeight: '500',
  },
  cardArrow: {
    marginLeft: responsiveWidth(2),
  },
  socialGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: responsiveWidth(3),
  },
  socialCard: {
    width: (width - responsiveWidth(11)) / 2,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
    marginBottom: responsiveHeight(1.5),
  },
  socialCardGradient: {
    paddingVertical: responsiveHeight(2),
    paddingHorizontal: responsiveWidth(3),
    alignItems: 'center',
  },
  socialIconContainer: {
    marginBottom: responsiveHeight(1),
  },
  socialCardTitle: {
    fontSize: isTablet ? responsiveFontSize(1.3) : responsiveFontSize(1.6),
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: responsiveHeight(0.3),
  },
  socialCardDescription: {
    fontSize: isTablet ? responsiveFontSize(1.1) : responsiveFontSize(1.3),
    color: 'rgba(255, 255, 255, 0.8)',
  },
  businessHoursCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    marginHorizontal: responsiveWidth(4),
    padding: isTablet ? responsiveWidth(3) : responsiveWidth(4),
    marginBottom: responsiveHeight(2),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  businessHoursHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(1.5),
  },
  businessHoursTitle: {
    fontSize: isTablet ? responsiveFontSize(1.5) : responsiveFontSize(1.9),
    fontWeight: '600',
    color: Colors.text,
    marginLeft: responsiveWidth(2),
  },
  businessHoursContent: {
    gap: responsiveHeight(0.8),
  },
  businessHoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  businessHoursDay: {
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.5),
    color: Colors.text,
    fontWeight: '500',
  },
  businessHoursTime: {
    fontSize: isTablet ? responsiveFontSize(1.2) : responsiveFontSize(1.5),
    color: Colors.textSecondary,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: responsiveHeight(3),
    paddingHorizontal: responsiveWidth(4),
  },
  footerText: {
    fontSize: isTablet ? responsiveFontSize(1.4) : responsiveFontSize(1.7),
    fontWeight: '600',
    color: Colors.text,
    marginBottom: responsiveHeight(0.5),
  },
  footerSubtext: {
    fontSize: isTablet ? responsiveFontSize(1.1) : responsiveFontSize(1.3),
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});

export default HelpSupportScreen;