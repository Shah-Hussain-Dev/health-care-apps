import {
  Image,
  TextInput,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
  FlatList,
  ScrollView,
  ImageBackground,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {QuestionAnswerProps} from './types/QuestionTypes';
import {CustomText} from 'components/Text/CustomText';
import {ICON} from 'images/Icon';
import Icon from 'react-native-vector-icons/MaterialIcons';

import {
  responsiveWidth,
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import MultiSelect from 'react-native-multiple-select';
import {Colors} from 'configs';
import {useDispatch} from 'react-redux';
import {setAnswer} from 'redux/reducers/healthAssessmentSlice';
import NoDataFound from 'components/NotFound/NoDataFound';
import {Searchbar} from 'react-native-paper';
import RBSheet from 'react-native-raw-bottom-sheet';
import {useTheme} from 'configs/theme/ThemeProvider';
import {BlurView} from '@react-native-community/blur';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import {XCircleIcon} from 'react-native-heroicons/solid';
import Ionicons from "react-native-vector-icons/Ionicons"
// const items = [
//   // name key is must. It is to show the text in front
//   {id: 1, name: 'Diabetes'},
//   {id: 2, name: 'Heart Conditions'},
//   {id: 3, name: 'Asthma'},
//   {id: 4, name: 'Hypertension'},
//   {id: 5, name: 'Cholesterol'},
//   {id: 6, name: 'Obesity'},
//   {id: 7, name: 'Arthritis'},
//   {id: 9, name: 'Kidney Disease'},
//   {id: 10, name: 'Stroke'},
//   {id: 11, name: 'Alzheimer’s Disease'},
//   {id: 12, name: 'Parkinson’s Disease'},
//   {id: 13, name: 'Multiple Sclerosis'},
//   {id: 14, name: 'Epilepsy'},
//   {id: 15, name: 'Chronic Obstructive Pulmonary Disease (COPD)'},
//   {id: 16, name: 'Anemia'},
//   {id: 17, name: 'Gout'},
//   {id: 18, name: 'Liver Disease'},
//   {id: 19, name: 'Thyroid Disorders'},
//   {id: 20, name: 'Sleep Apnea'},
// ];
type CommonQuestionType = {
  id: number;
  title: string;
};

const Question7 = ({question, answer}: QuestionAnswerProps) => {
  const [selectedItems, setSelectedItems] = useState<CommonQuestionType[]>([]); // State to store selected item IDs
  const [inputValue, setInputValue] = useState<string>('');
  const refRBSheet: React.MutableRefObject<any> = useRef<undefined>();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [miniLoader, setMiniLoader] = useState<boolean>(false);
  const [filterList, setFilterList] = useState<any[]>([]);
  const [filteredItems, setFilteredItems] = useState<CommonQuestionType[]>(
    question?.options,
  ); // State for filtered items
  const {theme, isDarkMode} = useTheme();

  const toggleSelectItem = (data: CommonQuestionType) => {
    // Check if the item is already selected
    setSelectedItems(prevSelected => {
      // Ensure prevSelected is always an array
      const currentSelected = prevSelected || [];
      const isSelected = currentSelected.some(item => item.id === data.id);
      if (isSelected) {
        // If selected, remove it
        return currentSelected.filter(item => item.id !== data.id);
      } else {
        // If not selected, add it
        const formatterData = [...currentSelected, data]?.map(item => ({
          id: item?.id,
          answer: item?.title, // Assuming title is the answer
        }));

        // Dispatch the updated selected items
        dispatch(
          setAnswer({
            question_id: question.id,
            answers_id: formatterData,
            type: 'multi',
          }),
        );
        return [...currentSelected, data]; // Return the new state
      }
    });
  };

  const openModal = () => {
    setIsModalOpen(true);
  };
  const showModal = (): void => {
    refRBSheet.current.open();
    // setSelectedItems([]);
  };
  const hideModal = (): void => {
    refRBSheet.current.close();
    setSearchQuery('');
  };

  useEffect(() => {
    const filteredData = question?.options.filter(item =>
      item?.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );
    setFilteredItems(filteredData); // Update filtered items
  }, [searchQuery]);
  const renderItem = ({item}: any) => {
    return (
      <Pressable
        key={item.id}
        style={[
          styles.renderItemList,
          selectedItems.includes(item)
            ? {
                backgroundColor: Colors.MalachiteOpacity,
                borderWidth: 2,
                borderColor: Colors.Malachite,
              }
            : {borderWidth: 0, backgroundColor: theme.glassBackground},
        ]}
        onPress={() => toggleSelectItem(item)}>
        <View className="flex-row items-center justify-between w-full px-2 py-3">
          <View className="flex-row items-center gap-2">
            {/* <View className="bg-slate-300 h-16 w-16 rounded-xl items-center justify-center"></View> */}
            <CustomText
              variant="normal"
              fontWeight="semibold"
              style={{
                color: selectedItems.includes(item)
                  ? Colors.Malachite
                  : theme.headingText,
              }}>
              {item?.title}
            </CustomText>
          </View>
          {selectedItems.includes(item) && (
            <Icon
              name="radio-button-checked"
              size={30}
              color={Colors.Malachite}
            />
          )}
        </View>
      </Pressable>
    );
  };

  return (
    <View className="w-full">
      <View className="items-center justify-center">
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
          source={ICON.medicalConditions}
          resizeMode="contain"
          style={{
            width: responsiveWidth(100),
            height: responsiveHeight(30),
            resizeMode: 'contain',
          }}
        />
      </View>
      {/* {selectedItems?.length > 0 && (
        <View className="flex-row justify-between mt-5 mb-5">
          <View>
            <CustomText
              variant="normal"
              fontWeight="semibold"
              style={{
                fontSize: responsiveFontSize(2),
                color: Colors.Malachite,
              }}>
              Selected Conditions
            </CustomText>
          </View>
        </View>
      )} */}

      {/* <View className="flex-row flex-wrap gap-4 items-center  mb-5">
        {selectedItems?.length > 0 &&
          selectedItems?.map(item => (
            <TouchableOpacity
              key={item.id+"selected"}
              style={[
                styles.selectedItemList,
                {
                  borderWidth: 2,
                  borderColor: Colors.Malachite,
                  backgroundColor: Colors.MalachiteOpacity,
                },
              ]}
              onPress={() => toggleSelectItem(item)}>
              <CustomText
                variant="normal"
                style={{
                  textAlign: 'center',
                  fontSize: responsiveFontSize(1.8),
                  color: Colors.Malachite,
                }}
                fontWeight="semibold"
                onPress={() => toggleSelectItem(item)}>
                {item.title}
              </CustomText>
              <Pressable
                onPress={() => toggleSelectItem(item)}
                className="absolute -top-2 bg-red-100 rounded-full -right-2">
                <XCircleIcon size={20} color={Colors.Red} />
              </Pressable>
            </TouchableOpacity>
          ))}
      </View> */}
      <View className="flex-row justify-between  mb-5">
        <Pressable>
          <CustomText
            variant="normal"
            fontWeight="semibold"
            style={{fontSize: responsiveFontSize(2), color: theme.headingText}}>
            Most Common
          </CustomText>
        </Pressable>
        <Pressable onPress={showModal}>
          <CustomText
            variant="normal"
            style={{fontSize: responsiveFontSize(2), color: theme.headingText}}
            fontWeight="semibold">
            See All
          </CustomText>
        </Pressable>
      </View>
      <View className="flex-row flex-wrap gap-4  items-center justify-center  ">
        {question?.options?.slice(0, 12).map(item => (
          <TouchableOpacity
            className={theme.bgClass}
            key={item.id}
            style={[
              styles.itemContainer,
              selectedItems?.includes(item)
                ? {borderWidth: 2,borderColor: Colors.Malachite,backgroundColor:Colors.MalachiteOpacity } : {borderWidth: 0,borderColor: Colors.Malachite,backgroundColor:theme.glassBackground}
            ]}
            onPress={() => toggleSelectItem(item)}>
            <CustomText
              variant="normal"
              fontWeight="semibold"
              style={{color:selectedItems?.includes(item) ? Colors.Malachite: theme.headingText}}>
              {item.title}
            </CustomText>
           {/* {
           selectedItems?.includes(item) ?   <Ionicons size={20} color={Colors.Dark} name='close-sharp' style={{position:'absolute',top:6,right:6}}/>:null
           } */}
          </TouchableOpacity>
        ))}
      </View>

      <RBSheet
        ref={refRBSheet}
        animationType="slide"
        height={responsiveHeight(70)}
        closeOnDragDown={true}
        closeOnPressMask={true}
        closeOnPressBack={true}
        onOpen={() => setIsModalOpen(true)}
        onClose={() => setIsModalOpen(false)}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          draggableIcon: {
            backgroundColor: theme.headingText,
          },
          container: {
            elevation: 20,
            borderTopRightRadius: 20,
            borderTopLeftRadius: 20,
            backgroundColor: theme.background,
            // marginBottom: 8,
            // width: '97%',
            alignSelf: 'center',
          },
        }}>
        {/* <BlurView style={{}} blurAmount={10} blurType="light" /> */}
        <ImageBackground
          source={
            isDarkMode
              ? BACKGROUND_IMAGE.bg_full_black
              : BACKGROUND_IMAGE.light_b_1
          }
          style={{flex: 1, paddingTop: responsiveHeight(5)}}
          blurRadius={10}
          className=" ">
          <View style={{flex: 1, padding: 16}}>
            <CustomText
              fontWeight="semibold"
              style={{
                color: theme.headingText,
                fontSize: responsiveFontSize(2),
                textAlign: 'center',
                marginBottom: 18,
                // fontWeight: 'bold',
              }}>
              Select Conditions
            </CustomText>
            <Searchbar
              inputStyle={{
                color: theme.headingText,
                fontSize: responsiveFontSize(2),
              }}
              placeholder="Search"
              placeholderTextColor={theme.headingText}
              onChangeText={text => setSearchQuery(text)}
              style={[styles.searchInput, {backgroundColor: theme.background}]}
              value={searchQuery}
              iconColor={Colors.primary}
            />

            {!miniLoader ? (
              <FlatList
                showsVerticalScrollIndicator={false}
                data={filteredItems} // Use the filtered data here
                renderItem={renderItem}
                keyExtractor={(item, index) => item.id.toString()}
                maxToRenderPerBatch={10}
                ListEmptyComponent={() => (
                  <NoDataFound title="Search Not found!." />
                )}
              />
            ) : (
              <View
                style={{
                  height: 250,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <ActivityIndicator size={'large'} color={Colors?.primary} />
              </View>
            )}
          </View>
        </ImageBackground>
      </RBSheet>
    </View>
  );
};

export default Question7;

const styles = StyleSheet.create({
  itemContainer: {
    // backgroundColor: '#fff',
    width: responsiveWidth(42), // Fixed width for each item
    paddingVertical: responsiveHeight(3),
    paddingHorizontal:responsiveWidth(2),
    borderRadius: 10,
    margin: 4,
    alignItems: 'center',
  },
  selectedItemList: {
    width: responsiveWidth(42), // Fixed width for each item
    paddingVertical: responsiveHeight(1),
    paddingHorizontal: 10,
    borderRadius: 10,
    margin: 4,
    alignItems: 'center',
  },
  renderItemList: {
    // backgroundColor: '#fff',
    // width: "45%", // Fixed width for each item
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 16,
    margin: 4,
    marginBottom: 10,
    // alignItems: 'center',
  },
  searchInput: {
    marginBottom: 16,
    // backgroundColor: '#fff',
    // elevation:5,
    // color:Colors.Dark
  },
});
