import {
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  View,
  Pressable,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import {QuestionAnswerProps} from './types/QuestionTypes';
import {CustomText} from 'components/Text/CustomText';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors} from 'configs';
import {setAnswer} from 'redux/reducers/healthAssessmentSlice';
import {useDispatch} from 'react-redux';
import {ICON} from 'images/Icon';
import {useTheme} from 'configs/theme/ThemeProvider';

type CommonQuestionType = {
  id: number;
  name: string;
};

// const commonAllergies:CommonQuestionType[] = [
//   { id: 1, name: "Pollen" },
//   { id: 2, name: "Dust mites" },
//   { id: 3, name: "Pet dander" },
//   { id: 4, name: "Mold" },
//   { id: 5, name: "Peanuts" },
//   { id: 6, name: "Tree nuts (e.g., walnuts, almonds)" },
//   { id: 7, name: "Milk" },
//   { id: 8, name: "Eggs" },
//   { id: 9, name: "Shellfish (e.g., shrimp, lobster)" },
//   { id: 10, name: "Fish (e.g., salmon, tuna)" },
//   { id: 11, name: "Wheat" },
//   { id: 12, name: "Soy" },
//   { id: 30, name: "Certain plants (e.g., poison ivy, poison oak)" },
//   { id: 13, name: "Insect stings (e.g., bees, wasps)" },
//   { id: 14, name: "Latex" },{ id: 26, name: "Cockroach allergens" },
//   { id: 15, name: "Penicillin (antibiotics)" },
//   { id: 16, name: "Fragrances" },
//   { id: 17, name: "Smoke (e.g., tobacco, wood)" },
//   { id: 18, name: "Animal fur or hair" },
//   { id: 19, name: "Grass" },
//   { id: 20, name: "Ragweed" },
//   { id: 21, name: "Perfumes and colognes" },

//   { id: 22, name: "Cleaning products" },
//   { id: 23, name: "Nickel (metal allergy)" },
//   { id: 24, name: "Cosmetics (e.g., makeup, lotions)" },
//   { id: 25, name: "Chlorine" },

//   { id: 27, name: "Red dye" },
//   { id: 28, name: "Aspartame (artificial sweetener)" },
//   { id: 29, name: "Hair dyes" },

// ];

const Question9 = ({question, answer}: QuestionAnswerProps) => {
  const [selectedItems, setSelectedItems] = useState<CommonQuestionType[]>([]); // State to store selected item IDs
  let commonAllergies = question?.options;
  const dispatch = useDispatch();
  const {theme} = useTheme();
  const toggleSelectItem = (data: CommonQuestionType) => {
    setSelectedItems(prevSelected => {
      const newSelected = prevSelected.some(item => item.id === data.id)
        ? prevSelected.filter(item => item.id !== data.id)
        : [...prevSelected, data];

      const formatterData = newSelected.map(item => ({
        id: item.id,
        answer: item.title, // Assuming title is the answer
      }));

      // Dispatch the updated selected items
      dispatch(
        setAnswer({
          question_id: question.id,
          answers_id: formatterData,
          type: 'multi',
        }),
      );

      return newSelected; // Return newSelected so that the state updates correctly
    });
  };

  const sliceData1 = commonAllergies.slice(1, 6);
  const sliceData2 = commonAllergies.slice(6, 11);
  const sliceData3 = commonAllergies.slice(11, 15);
  const sliceData4 = commonAllergies.slice(16, 21);
  const sliceData5 = commonAllergies.slice(21, 26);
  const sliceData6 = commonAllergies.slice(26, 31);

  return (
    <View style={styles.container}>
      <View className="items-center justify-center ">
        <CustomText
          variant="heading"
          fontWeight="semibold"
          style={{
            fontSize: responsiveFontSize(2.5),
            color: theme.headingText,
            textAlign: 'center',
          }}>
          {question.text}
        </CustomText>
        <CustomText
          variant="heading"
          style={{
            fontSize: responsiveFontSize(2),
            color: theme.subText,
            textAlign: 'center',
          }}>
          {question.subText}
        </CustomText>
      </View>
      <View className="flex justify-center items-center mb-6">
        <Image
          source={ICON.virus}
          resizeMode="contain"
          style={{
            width: responsiveWidth(100),
            height: responsiveHeight(30),
            resizeMode: 'contain',
          }}
        />
      </View>
      <ScrollView
        horizontal
        contentContainerStyle={{
          gap: 10,
          marginVertical: responsiveHeight(4),
          flexGrow: 1,
          flexWrap: 'wrap',
          flexDirection: 'column',
          justifyContent: 'center',
          marginTop: 0,
        }}
        showsHorizontalScrollIndicator={false}>
        <View style={styles.gridContainer}>
          {sliceData1.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.itemContainer,
                selectedItems.includes(item)
                  ? {
                      borderWidth: 2,
                      borderColor: Colors.Malachite,
                      backgroundColor: Colors.MalachiteOpacity,
                    }
                  : {borderWidth: 0, backgroundColor: theme.glassBackground},
              ]}
              onPress={() => toggleSelectItem(item)}>
              <CustomText
                variant="normal"
                style={{
                  color: selectedItems.includes(item)
                    ? Colors.Malachite
                    : theme.headingText,
                }}>
                {item.title}
              </CustomText>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.gridContainer}>
          {sliceData2.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.itemContainer,
                selectedItems.includes(item)
                  ? {
                      borderWidth: 2,
                      borderColor: Colors.Malachite,
                      backgroundColor: Colors.MalachiteOpacity,
                    }
                  : {borderWidth: 0, backgroundColor: theme.glassBackground},
              ]}
              onPress={() => toggleSelectItem(item)}>
              <CustomText
                variant="normal"
                style={{
                  color: selectedItems.includes(item)
                    ? Colors.Malachite
                    : theme.headingText,
                }}>
                {item.title}
              </CustomText>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.gridContainer}>
          {sliceData3.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.itemContainer,
                selectedItems.includes(item)
                  ? {
                      borderWidth: 2,
                      borderColor: Colors.Malachite,
                      backgroundColor: Colors.MalachiteOpacity,
                    }
                  : {borderWidth: 0, backgroundColor: theme.glassBackground},
              ]}
              onPress={() => toggleSelectItem(item)}>
              <CustomText
                variant="normal"
                style={{
                  color: selectedItems.includes(item)
                    ? Colors.Malachite
                    : theme.headingText,
                }}>
                {item.title}
              </CustomText>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.gridContainer}>
          {sliceData4.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.itemContainer,
                selectedItems.includes(item)
                  ? {
                      borderWidth: 2,
                      borderColor: Colors.Malachite,
                      backgroundColor: Colors.MalachiteOpacity,
                    }
                  : {borderWidth: 0, backgroundColor: theme.glassBackground},
              ]}
              onPress={() => toggleSelectItem(item)}>
              <CustomText
                variant="normal"
                style={{
                  color: selectedItems.includes(item)
                    ? Colors.Malachite
                    : theme.headingText,
                }}>
                {item.title}
              </CustomText>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.gridContainer}>
          {sliceData5.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.itemContainer,
                selectedItems.includes(item)
                  ? {
                      borderWidth: 2,
                      borderColor: Colors.Malachite,
                      backgroundColor: Colors.MalachiteOpacity,
                    }
                  : {borderWidth: 0, backgroundColor: theme.glassBackground},
              ]}
              onPress={() => toggleSelectItem(item)}>
              <CustomText
                variant="normal"
                style={{
                  color: selectedItems.includes(item)
                    ? Colors.Malachite
                    : theme.headingText,
                }}>
                {item.title}
              </CustomText>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.gridContainer}>
          {sliceData6.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.itemContainer,
                selectedItems.includes(item)
                  ? {
                      borderWidth: 2,
                      borderColor: Colors.Malachite,
                      backgroundColor: Colors.MalachiteOpacity,
                    }
                  : {borderWidth: 0, backgroundColor: theme.glassBackground},
              ]}
              onPress={() => toggleSelectItem(item)}>
              <CustomText
                variant="normal"
                style={{
                  color: selectedItems.includes(item)
                    ? Colors.Malachite
                    : theme.headingText,
                }}>
                {item.title}
              </CustomText>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default Question9;

const styles = StyleSheet.create({
  container: {
    // padding: 16, // Add padding to the container
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16, // Space between header and scroll view
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  itemContainer: {
    // backgroundColor: '#fff',
    width: 'auto', // Fixed width for each item
    paddingVertical: responsiveHeight(2),
    paddingHorizontal: 14,
    borderRadius: 16,
    margin: 4,
  },
});
