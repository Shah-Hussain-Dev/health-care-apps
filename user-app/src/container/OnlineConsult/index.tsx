import React, {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';
import {View, StyleSheet, FlatList, Text, TouchableOpacity, Pressable, ImageBackground} from 'react-native';
import scale from 'utils/scale';
import {getBottomSpace} from 'react-native-iphone-x-helper';
import {useNavigation} from '@react-navigation/native';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import Colors from 'configs/Colors';
import keyExtractor from 'utils/keyExtractor';
// import {useTheme} from 'configs/ChangeTheme';
import {Searchbar} from 'react-native-paper';
import Container from 'elements/Layout/Container';
import Loader from 'components/Loader/Loader';
import axios from 'axios';
import { DOCTOR_LIST, DOCTOR_SPECIALITY, height, Kiosk_Id } from 'configs/Const';
import DoctorsList from 'components/DoctorProfile/DoctorsList';
import {CustomText} from 'components/Text/CustomText';
import useCustomHeader from 'hooks/useCustomHeader';
import {responsiveFontSize, responsiveHeight} from 'react-native-responsive-dimensions';
import { DoctorList } from 'utils/types/doctorListTypes';
import NotFound from 'components/NotFound/NotFound';
import { LOTTIE } from 'assets/lottifies';
import HeaderGradient from 'components/HeaderGradient/HeaderGradient';
import { DoctorSpecialityType } from 'container/HomeDashboard/Sections/DoctorSpeciality/types';
import MiniLoader from 'components/Loader/MiniLoader';
import DoctorListLoading from 'components/LoadingShimmer/DoctorListLoading';
import ShimmerLoader from 'components/LoadingShimmer/ShimmerLoader';
import { useTheme } from 'configs/theme/ThemeProvider';
import { BACKGROUND_IMAGE } from 'images/Image/background';
type CategoryPropType = {
  name:string, id:number
}
const categoryTags = [
  {name: 'All', id:55},
  {name: 'Dentist', id: 1},
  {name: 'Cardiologist', id: 2},
  {name: 'Neurologist', id: 3},
  {name: 'Pediatrician', id: 4},
  {name: 'Orthopedic Surgeon', id: 5},
  {name: 'Dermatologist', id: 6},
  {name: 'Ophthalmologist', id: 7},
  {name: 'Psychiatrist', id: 8},
  {name: 'General Practitioner', id: 9},
  {name: 'Gynecologist', id: 10},
  {name: 'Oncologist', id: 11},
  {name: 'Urologist', id: 12},
  {name: 'Rheumatologist', id: 13},
  {name: 'Endocrinologist', id: 14},
  {name: 'Gastroenterologist', id: 15},
  {name: 'Nephrologist', id: 16},
  {name: 'Pulmonologist', id: 17},
  {name: 'Radiologist', id: 18},
  {name: 'Anesthesiologist', id: 19},
  {name: 'Otolaryngologist', id: 20},
];

const OnlineConsult = memo(() => {
  const [loading, setLoading] = useState(false);
  const [categorTagsList, setCategoryTagsList] = useState<CategoryPropType[]>(categoryTags);
  const [doctors, setDoctors] = useState<DoctorList[]>([]);
  const [refreshing, setRefreshing] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [doctorSpeciality, setDoctorSpeciality] = useState<DoctorSpecialityType[]>([]);

  const [selectedCategoryTag, setSelectedCategoryTag] = useState<string | null>("all"); // Change to a single tag
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setCategoryTagsList(categoryTags)
    setSearchQuery('')
    setTimeout(() => {
      getDoctorList();
      setRefreshing(false);
    }, 100);
  }, []);
  const {navigate, setOptions} = useNavigation();
  const {theme,isDarkMode} = useTheme();
  // useCustomHeader('Online Consults');

  useEffect(() => {
    getDoctorList();
    // getDoctorSpeciality()
  }, []);

  

 



  const getDoctorList = async () => {
    setLoading(true);
    try {
      const response = await axios.post(DOCTOR_LIST,{kiosk_id:Kiosk_Id});
     
      if(response?.data?.status?.status){

        setDoctors(response?.data?.data?.doctors);
        if (response?.data?.data?.doctors && response?.data?.data?.doctors.length) {
          const uniqueExpertise = new Set(); // Create a Set to track unique expertise
          const categories = [
            { id: 0, name: "All" }, // Ensure the key 'name' matches the expected format
            ...(response?.data?.data?.doctors.map((doctor: any) => {
              if (doctor && !uniqueExpertise.has(doctor.expertise)) { // Check for uniqueness
                uniqueExpertise.add(doctor.expertise); // Add expertise to the Set
                return {
                  id: doctor.id,
                  name: doctor.expertise, // Changed 'title' to 'name'
                };
              }
              return null;
            }).filter(Boolean) || []) // Filter out any null values
          ];
          setDoctorSpeciality(categories);
        
        }
      }
    
      // setLoading(false);
    } catch (error) {
      // console.log('Error', error.message);
      // setLoading(false);
    } finally{
      setLoading(false);
    }
  };


  const renderItem = useCallback(({item}) => {
    return <DoctorsList {...item} showButton={true} />
  }, []);

  const handleCategoryTagPress = (tag:string) => {
    setSelectedCategoryTag(tag.toLowerCase()); // Set the selected tag
  };

  const filteredDoctors = useMemo(() => {
    if (!searchQuery && selectedCategoryTag === "all") return doctors;
    return doctors.filter((doctor) => {
      if (!doctor || !doctor.name) return false;
      const doctorName = doctor.name.toLowerCase().trim();
      const query = searchQuery.toLowerCase().trim();
      if (query && doctorName.indexOf(query) === -1) return false;
      if (selectedCategoryTag && selectedCategoryTag !== "all") {
        return doctor.expertise?.toLowerCase().trim().includes(selectedCategoryTag);
      }
      return true;
    });
  }, [doctors, searchQuery, selectedCategoryTag]);

  const renderCategoryTags = useCallback(({ item }: { item: DoctorSpecialityType }) => {
    return (
      <Pressable
        className={`mx-1 px-5 py-2 rounded-full `}
        style={selectedCategoryTag === item?.name?.toLowerCase() ? {backgroundColor: Colors.Malachite,borderWidth:1,borderColor:'transparent'} : {backgroundColor: 'transparent',borderWidth:1,borderColor:theme.borderColor}}
        onPress={() => handleCategoryTagPress(item?.name)}
      >
        <CustomText variant='normal' className={` ${selectedCategoryTag === item?.name?.toLowerCase() ? 'text-white' : 'text-slate-500'}`} style={{fontSize:responsiveFontSize(1.5),lineHeight:responsiveFontSize(2)}}>
          {item?.name}
        </CustomText>
      </Pressable>
    );
  }, [selectedCategoryTag]);

  return (
     
    <View style={[styles.container,{backgroundColor:isDarkMode? Colors.Black:Colors.White}]}>
       <ImageBackground
             blurRadius={10}
            source={isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1}
            style={{flex:1,paddingTop:responsiveHeight(3)}}
              
            >
      <HeaderGradient title='Online Consult'>
      <View className="px-4 py-3 mt-3 flex-row ">
        <Searchbar
          placeholder="Search"
          elevation={1}
          style={{backgroundColor: 'white',width:"100%"}}
          onChangeText={setSearchQuery}
          value={searchQuery}
        />
      </View>
      </HeaderGradient>
     
      <View className="mb-3 mt-4">
        {
          loading ?  <View className=' mx-2'>
            <ShimmerLoader  item={5} styles={{height:40,borderRadius:99,width:80}} />
          </View>:
        
        <FlatList
          data={doctorSpeciality}
          renderItem={renderCategoryTags}
          keyExtractor={keyExtractor}
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mx-2"
          initialNumToRender={10}
          maxToRenderPerBatch={10}
        />
      }
      </View>
      {
        loading ? <DoctorListLoading item={4}/> :
    
      <FlatList
        data={filteredDoctors}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        showsVerticalScrollIndicator={false}
        className="mx-2"
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        contentContainerStyle={{
          paddingBottom: getBottomSpace() + scale(16),

        }}
        refreshing={refreshing}
        
        onRefresh={onRefresh}
        ListEmptyComponent={() => (
          <View style={{marginTop:responsiveHeight(-10)}}>
          <NotFound
            title="Doctor Not Found."
            subTitle="You can find the other doctors"
            btnEnable={false}
            iconUrl={LOTTIE.data_not_found}
      />
          </View>
        )}
      />
}
      {/* <Loader loading={loading} /> */}
      </ImageBackground>
    </View>

  );
});

export default OnlineConsult;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  frame: {
    paddingBottom: scale(24),
  },
  item: {
    marginTop: scale(16),
    marginHorizontal: 20,
    borderWidth: 1,
    borderColor: '#dedede',
  }, 
});
