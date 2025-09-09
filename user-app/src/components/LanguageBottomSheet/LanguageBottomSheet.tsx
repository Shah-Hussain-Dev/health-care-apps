import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import {useTranslation} from 'react-i18next';
import Entypo from 'react-native-vector-icons/Entypo'; // Or 'react-native-vector-icons/Entypo'

const {width, height} = Dimensions.get('window');

interface LanguageItem {
  code: string;
  label: string;
  country: string;
}

const LANGUAGES: LanguageItem[] = [
  {code: 'en', label: 'English', country: '🇺🇸 United States'},
  {code: 'hi', label: 'हिन्दी', country: '🇮🇳 India'},
  {code: 'es', label: 'Español', country: '🇪🇸 Spain'},
  {code: 'fr', label: 'Français', country: '🇫🇷 France'},
  {code: 'de', label: 'Deutsch', country: '🇩🇪 Germany'},
];

interface Props {
  isVisible: boolean;
  onClose: () => void;
}

const LanguageBottomSheet: React.FC<Props> = ({isVisible, onClose}) => {
  const {i18n} = useTranslation();

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    onClose();
  };

  const renderItem = ({item}: {item: LanguageItem}) => {
    const isSelected = i18n.language === item.code;

    return (
      <TouchableOpacity
        style={[
          styles.itemContainer,
          isSelected && {backgroundColor: '#e3f2fd'},
        ]}
        onPress={() => handleLanguageChange(item.code)}>
        <Text style={styles.country}>{item.country}</Text>
        <Text style={styles.language}>{item.label}</Text>
        {isSelected && (
          <Entypo name="check" size={20} color="green" style={styles.checkIcon} />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      style={styles.modal}>
      <View style={styles.sheet}>
        <Text style={styles.title}>🌐 Select Language</Text>
        <FlatList
          data={LANGUAGES}
          keyExtractor={item => item.code}
          renderItem={renderItem}
          contentContainerStyle={{paddingBottom: 20}}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 20,
    maxHeight: height * 0.5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  itemContainer: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  country: {
    fontSize: 16,
    flex: 1,
  },
  language: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  checkIcon: {
    marginLeft: 10,
  },
});

export default LanguageBottomSheet;
