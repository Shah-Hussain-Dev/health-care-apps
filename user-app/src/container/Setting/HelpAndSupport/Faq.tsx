import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
  Platform,
} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import {List} from 'react-native-paper';
import axios from 'axios';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors, Routes} from 'configs';
import MiniLoader from 'components/Loader/MiniLoader';
import {
  TrashIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  QuestionMarkCircleIcon,
  MagnifyingGlassIcon,
} from 'react-native-heroicons/solid';
import Fonts from 'configs/Fonts';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from 'navigation';
import useLoadTheme from 'hooks/useLoadTheme';
import {CustomText} from 'components/Text/CustomText';
import {useTheme} from 'configs/theme/ThemeProvider';
import {BACKGROUND_IMAGE} from 'images/Image/background';

type Props = {
  faqs: any[];
  tempfaqs: any[];
  setFaqs: React.Dispatch<React.SetStateAction<any[]>>;
  setTempFaqs: React.Dispatch<React.SetStateAction<any[]>>;
  setIsSearching: React.Dispatch<React.SetStateAction<boolean>>;
  isSearching: boolean;
};

const Faq = ({faqs}: Props) => {
  const {theme, toggleTheme, isDarkMode} = useTheme();
  const {navigate} = useNavigation<StackNavigation>();
  const [loading, setLoading] = useState<boolean>(false);
  const [category, setCategory] = useState<string>('');
  const [searchResults, setSearchResults] = useState<[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [filteredFaqs, setFilteredFaqs] = useState(faqs);
  const [expandedItems, setExpandedItems] = useState<{[key: number]: boolean}>({});
  const animatedValues = useRef<{[key: number]: Animated.Value}>({});

  useEffect(() => {
    if (activeCategory === 'All') {
      setFilteredFaqs(faqs);
    } else {
      setFilteredFaqs(faqs.filter(item => item?.category === activeCategory));
    }
  }, [faqs, activeCategory]);

  const filterCategory = ['All', ...new Set(faqs.map(item => item.category))];

  const filterFaqsByCategory = category => {
    setActiveCategory(category);
  };

  const toggleExpansion = (index: number) => {
    const isExpanded = expandedItems[index];
    
    if (!animatedValues.current[index]) {
      animatedValues.current[index] = new Animated.Value(0);
    }

    setExpandedItems(prev => ({
      ...prev,
      [index]: !isExpanded
    }));

    Animated.timing(animatedValues.current[index], {
      toValue: isExpanded ? 0 : 1,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const FaqCard = ({item, index}) => {
    const isExpanded = expandedItems[index];
    const animatedValue = animatedValues.current[index] || new Animated.Value(0);
    
    const cardStyle = {
      transform: [
        {
          scale: animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [1, 1.01],
          }),
        },
      ],
      shadowOpacity: animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0.1, 0.2],
      }),
    };

    return (
      <Animated.View style={[styles.cardContainer, cardStyle]}>
        <TouchableOpacity
          onPress={() => toggleExpansion(index)}
          style={[
            styles.questionContainer,
            {
              backgroundColor:theme.glassBackground,
              borderColor: theme.borderTransparent,
              borderTopRightRadius:16,
              borderTopLeftRadius:16,
              borderBottomLeftRadius: isExpanded ? 0:16,
              borderBottomRightRadius: isExpanded ? 0:16,

            }
          ]}
          activeOpacity={0.8}
        >
          <View style={styles.questionContent}>
            <View style={styles.iconContainer}>
              <QuestionMarkCircleIcon 
                size={24} 
                color={isDarkMode ? Colors.primary : Colors.primary} 
              />
            </View>
            <CustomText
              variant="normal"
              style={[
                styles.questionText,
                { color: isDarkMode ? Colors.White : Colors.Black }
              ]}
              numberOfLines={isExpanded ? 0 : 2}
            >
              {item?.question}
            </CustomText>
            <View style={styles.chevronContainer}>
              {isExpanded ? (
                <ChevronUpIcon size={20} color={Colors.primary} />
              ) : (
                <ChevronDownIcon size={20} color={Colors.primary} />
              )}
            </View>
          </View>
        </TouchableOpacity>
        
        {isExpanded && (
          <Animated.View
            style={[
              styles.answerContainer,
              {
                backgroundColor: theme.glassBackground,
                opacity: animatedValue,
              }
            ]}
          >
            <View style={styles.answerContent}>
              <CustomText
                variant="normal"
                style={[
                  styles.answerText,
                  { color: isDarkMode ? Colors.White80 : Colors.Black80 }
                ]}
              >
                {item?.answer}
              </CustomText>
              
              {item?.link && (
                <TouchableOpacity
                  onPress={() => navigate('DeleteAccount')}
                  style={styles.deleteButton}
                  activeOpacity={0.8}
                >
                  <TrashIcon color={Colors.White} size={18} />
                  <Text style={styles.deleteButtonText}>Delete account</Text>
                </TouchableOpacity>
              )}
            </View>
          </Animated.View>
        )}
      </Animated.View>
    );
  };

  return (
    <ImageBackground
      source={
        isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1
      }
      style={styles.container}
      blurRadius={8}
    >
      {/* Header Section */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <MagnifyingGlassIcon size={28} color={Colors.primary} />
          <CustomText style={styles.headerTitle}>
            Frequently Asked Questions
          </CustomText>
        </View>
        <CustomText style={[styles.headerSubtitle,{color:theme.headingText}]}>
          Find answers to common questions
        </CustomText>
        
      </View>

      {/* Category Filter */}
      <View className='h-12'>
            <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryScrollContainer}
        style={styles.categoryContainer}
      >
        {filterCategory.map((item, index) => (
          <TouchableOpacity
            onPress={() => filterFaqsByCategory(item)}
            style={[
              styles.categoryChip,
              {
                backgroundColor: activeCategory === item 
                  ? Colors.primary :
                 theme?.glassBackground,
                borderColor: activeCategory === item ? Colors.primary : 'transparent',
              }
            ]}
            key={index}
            activeOpacity={0.8}
          >
            <CustomText
              variant="normal"
              style={[
                styles.categoryChipText,
                {
                  color: activeCategory === item 
                    ? Colors.White 
                    : isDarkMode 
                      ? Colors.White70 
                      : Colors.Black70
                }
              ]}
            >
              {item}
            </CustomText>
          </TouchableOpacity>
        ))}
      </ScrollView>
      </View>

      {/* FAQ List */}
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollContainer}
      >
        {/* No Data Found Message */}
        {filteredFaqs.length === 0 && !loading && (
          <View style={styles.noDataContainer}>
            <QuestionMarkCircleIcon size={64} color={Colors.Gray} />
            <CustomText style={styles.noDataText}>
              No FAQs found for this category
            </CustomText>
            <CustomText style={styles.noDataSubtext}>
              Try selecting a different category or check back later
            </CustomText>
          </View>
        )}

        {/* FAQ Cards */}
        {filteredFaqs.map((item, index) => (
          <FaqCard key={index} item={item} index={index} />
        ))}
        
        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    height: responsiveHeight(100),
    flex: 1,
  },
  headerContainer: {
    paddingTop: responsiveHeight(2),
    paddingHorizontal: responsiveWidth(5),
    paddingBottom: responsiveHeight(1.5),
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(0.5),
  },
  headerTitle: {
    fontSize: responsiveFontSize(2.5),
    fontFamily: Fonts.Bold,
    color: Colors.primary,
    marginLeft: responsiveWidth(3),
    flex: 1,
  },
  headerSubtitle: {
    fontSize: responsiveFontSize(1.6),
    marginLeft: responsiveWidth(9),
  },
  categoryContainer: {
    marginBottom: responsiveHeight(1),
   


  },
  categoryScrollContainer: {
    paddingHorizontal: responsiveWidth(5),
    alignItems: 'center',
    flexDirection:'row',

  },
  categoryChip: {
    marginRight: responsiveWidth(3),
    paddingVertical: responsiveHeight(0.8),
    paddingHorizontal: responsiveWidth(4),
    borderRadius: 25,
    borderWidth: 1,
    
  },
  categoryChipText: {
    fontSize: responsiveFontSize(1.4),
    // fontFamily: Fonts.Medium,
  },
  scrollContainer: {
    flex: 1,
    marginTop:20
  },
  scrollContent: {
    paddingHorizontal: responsiveWidth(5),
  },
  cardContainer: {
    marginBottom: responsiveHeight(1.2),
    
    overflow: 'hidden',
    // ...Platform.select({
    //   ios: {
    //     shadowColor: '#000',
    //     shadowOffset: {width: 0, height: 4},
    //     shadowOpacity: 0.1,
    //     shadowRadius: 8,
    //   },
    //   android: {
    //     elevation: 4,
    //   },
    // }),
  },
  questionContainer: {
    borderWidth: 1,

    padding: responsiveWidth(3.5),
  },
  questionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: responsiveWidth(3),
    marginTop: responsiveHeight(0.2),
  },
  questionText: {
    flex: 1,
    fontSize: responsiveFontSize(1.7),
    fontFamily: Fonts.Medium,
    lineHeight: responsiveFontSize(2.4),
  },
  chevronContainer: {
    marginLeft: responsiveWidth(2),
    marginTop: responsiveHeight(0.2),
  },
  answerContainer: {
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  answerContent: {
    padding: responsiveWidth(3.5),
    paddingTop: responsiveWidth(3.5),
  },
  answerText: {
    fontSize: responsiveFontSize(1.5),
    fontFamily: Fonts.Regular,
    lineHeight: responsiveFontSize(2.2),
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.Red,
    paddingVertical: responsiveHeight(1.2),
    paddingHorizontal: responsiveWidth(4),
    borderRadius: 8,
    marginTop: responsiveHeight(2),
    alignSelf: 'flex-start',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  deleteButtonText: {
    color: Colors.White,
    fontSize: responsiveFontSize(1.6),
    fontFamily: Fonts.Medium,
    marginLeft: responsiveWidth(2),
  },
  noDataContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: responsiveHeight(10),
  },
  noDataText: {
    color: Colors.Gray,
    fontSize: responsiveFontSize(2),
    fontFamily: Fonts.Medium,
    marginTop: responsiveHeight(2),
    textAlign: 'center',
  },
  noDataSubtext: {
    color: Colors.Gray,
    fontSize: responsiveFontSize(1.4),
    fontFamily: Fonts.Regular,
    marginTop: responsiveHeight(1),
    textAlign: 'center',
    opacity: 0.7,
  },
  bottomSpacing: {
    height: responsiveHeight(2),
  },
});

export default Faq;