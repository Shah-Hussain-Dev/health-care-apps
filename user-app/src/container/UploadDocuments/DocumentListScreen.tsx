import Header from 'components/Header/Header';
import {Colors} from 'configs';
import {ThemeProp, useTheme} from 'configs/theme/ThemeProvider';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import React, {useState, useEffect, useRef, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Pdf from "react-native-pdf";
import { WebView } from "react-native-webview";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  ActivityIndicator,
  RefreshControl,
  Alert,
  ImageBackground,
  Animated,
  BackHandler,
  Share,
  Modal,
  Image, Dimensions,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/MaterialIcons';
import UploadBottomSheet from './UploadDocuments';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import {apiCallWithHeader} from 'utils/api/apiCall';
import {UPLOADED_REPORTS_LIST} from 'configs/Const';
import {useQuery} from '@tanstack/react-query';
import {CustomText} from 'components/Text/CustomText';
import { BackspaceIcon } from 'react-native-heroicons/outline';
import { getReportList } from 'configs/Data';
import set from 'react-native-reanimated';


const folders = [
  {
    id: 'test-reports',
    name: 'Test Reports',
    icon: 'assignment',
    category:"test-reports",
    color: '#2196F3',
    description: 'Blood tests, lab results, pathology reports',
  },
  {
    id: 'prescriptions',
    name: 'Prescriptions',
    icon: 'local-pharmacy',
    category:"prescriptions",
    color: '#4CAF50',
    description: 'Doctor prescriptions, medication lists',
  },
  {
    id: 'scans-imaging',
    name: 'Scans & Imaging',
    category:"scans-imaging",
    icon: 'medical-services',
    color: '#9C27B0',
    description: 'X-rays, MRI, CT scans, ultrasounds',
  },
  {
    id: 'insurance',
    name: 'Insurance',
    category:"insurance",
    icon: 'security',
    color: '#F44336',
    description: 'Insurance cards, claim documents',
  },
  {
    id: 'vaccination',
    name: 'Vaccination Records',
    category:"vaccination",
    icon: 'vaccines',
    color: '#FF9800',
    description: 'Vaccination certificates, immunization records',
  },
  {
    id: 'medical-history',
    name: 'Medical History',
    category:"medical-history",
    icon: 'medical-information',
    color: '#7ADAA5',
    description: 'Past medical records, discharge summaries',
  },
  {
    id: 'others',
    name: 'Others',
    icon: 'assignment',
    category:"others",
    color: '#E67514',
    description: 'Other health documents',
  },
];
const DocumentListScreen = () => {
  const {theme, isDarkMode} = useTheme();
  const {t} = useTranslation();
  const uploadBottomSheetRef = useRef(null);

  const [currentView, setCurrentView] = useState('folders'); // 'folders' or 'documents'
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [selectedDocument, setSelectedDocument] = useState(null);
  // const [documents, setDocuments] = useState([]);
    const [menuVisible, setMenuVisible] = useState(false);
  const [imageVisible, setImageVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [slideAnimation] = useState(new Animated.Value(0));
  const styles = createStyles(theme);
  // Sample data organized by folders
  // 🔹 Fetch reports using TanStack Query
  const {
    data: documents = [],
    isLoading,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ['reportList'],
    queryFn: getReportList,
    refetchOnMount: 'always',
  });
  // console.log("documents",documents)

  const getDocumentsByFolder = (category: string) => {
     return documents.filter(doc => doc.category === category);
  };
  // useEffect(() => {
  //   loadDocuments();
  // }, []);
  useEffect(() => {
    const backAction = () => {
      if (currentView === "documents") {
        setCurrentView("folders");
        setSelectedFolder(null);
        return true; // ✅ Prevent default behavior (exit app)
      }
      return false; // ✅ Allow default behavior (exit app)
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, [currentView]);
  useEffect(() => {
    // Animate view transition
    Animated.timing(slideAnimation, {
      toValue: currentView === 'folders' ? 0 : 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [currentView]);

  // Pull-to-refresh
  const onRefresh = async () => {
    await refetch();
  };
  const handleShare = async (document) => {
    try {
       await Share.share({
         message:document.file_path,
        url: document.file_path, // iOS uses this
        title: document.title,
      });
    } catch (error) {
      console.log("Error sharing: ", error);
    }
    setMenuVisible(false);
  };
  const getFilteredFolders = () => {
    if (!searchQuery.trim()) {
      // show only folders with documents
      return folders.filter(folder =>
          documents.some(doc => doc.category === folder.category),
      );
    }

    // when searching → apply both filters
    return folders.filter(folder => {
      const matchesSearch =
        folder.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        folder.description.toLowerCase().includes(searchQuery.toLowerCase());

      const hasDocs = documents.some(doc => doc.category === folder.category);

      return matchesSearch && hasDocs;
    });
  };

  const getFilteredDocuments = () => {
    if (!selectedFolder) return [];
    let filtered = getDocumentsByFolder(selectedFolder.category);
    if (searchQuery.trim()) {
      filtered = filtered.filter(doc =>
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }
    return filtered;
  };

  const handleUploadSuccess = () => {
    refetch(); // Refresh after upload
  };

  const handleFolderPress = folder => {

    setSelectedFolder(folder);
    setCurrentView('documents');
    setSearchQuery('');
  };

  const handleBackPress = () => {
    setCurrentView('folders');
    setSelectedFolder(null);
    setSearchQuery('');
  };

  const formatDate = dateString => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleDocumentPress = document => {
    console.log("document-------",document)
    Alert.alert(document.title, 'Choose an action', [
      {text: 'View', onPress: () => console.log('View document:', document.id)},
      {
        text: 'Share',
        onPress: () => handleShare(document),
      },
      // {text: 'Delete', onPress: () => null, style: 'destructive'},
      {text: 'Cancel', style: 'cancel'},
    ]);
  };


  const openUploadSheet = (category = null) => {
    uploadBottomSheetRef.current?.open();
  };

  const renderFolderCard = ({item}) => {
    const documentCount = getDocumentsByFolder(item.category).length;

    return (
      <TouchableOpacity
        style={styles.folderCard}
        onPress={() => handleFolderPress(item)}
        activeOpacity={0.7}>
        <View style={styles.folderHeader}>
          <View
            style={[styles.folderIcon, {backgroundColor: `${item.color}15`}]}>
            <Icon name={item.icon} size={32} color={item.color} />
          </View>
          <View style={styles.folderInfo}>
            <CustomText style={styles.folderTitle}>{item.name}</CustomText>
            <CustomText style={styles.folderDescription} numberOfLines={2}>
              {item.description}
            </CustomText>
          </View>
          <View style={styles.folderMeta}>
            <CustomText style={styles.documentCount}>
              {documentCount}
            </CustomText>
            <CustomText style={styles.documentCountLabel}>
              {documentCount === 1 ? 'document' : 'documents'}
            </CustomText>
          </View>
        </View>

        <View style={styles.folderFooter}>
          <View
            style={[
              styles.folderProgress,
              {backgroundColor: `${item.color}10`},
            ]}>
            <View
              style={[
                styles.folderProgressBar,
                {
                  backgroundColor: item.color,
                  width: `${Math.min(100, (documentCount / 10) * 100)}%`,
                },
              ]}
            />
          </View>
          <Icon name="chevron-right" size={20} color={theme.subText} />
        </View>
      </TouchableOpacity>
    );
  };

  const renderDocumentCard = ({item}) => {
    const categoryColor = selectedFolder?.color || '#607D8B';

    return (
      <TouchableOpacity
        style={styles.documentCard}
        onPress={() => {
          if(item.file_path){
             setMenuVisible(true)
          setSelectedDocument(item)
          }
        }}
        activeOpacity={0.7}>
        <View style={styles.cardHeader}>
          <View
            style={[
              styles.documentIcon,
              {backgroundColor: `${categoryColor}15`},
            ]}>
            <Icon
              name={item.file_type === 'pdf' ? 'picture-as-pdf' : 'image'}
              size={24}
              color={categoryColor}
            />
          </View>
          <View style={styles.documentInfo}>
            <CustomText style={styles.documentTitle} numberOfLines={2}>
              {item.title}
            </CustomText>
            <CustomText style={styles.documentDate}>
              {formatDate(item.uploaded_at)}
            </CustomText>
          </View>
          <TouchableOpacity
            style={styles.moreButton}
          onPress={() => {
          if(item.file_path){
             setMenuVisible(true)
          setSelectedDocument(item)
          }
        }}>
            <Icon name="more-vert" size={20} color={theme.subText} />
          </TouchableOpacity>
        </View>

        <View style={styles.cardFooter}>
          <CustomText style={styles.fileInfo}>
            {item.file_type.toUpperCase()}
          </CustomText>
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmptyFolders = () => (
    <View style={styles.emptyState}>
      <Icon name="folder-open" size={80} color="#D1D5DB" />
      <CustomText style={styles.emptyTitle}>Upload Your Reports</CustomText>
      <CustomText style={styles.emptySubtitle}>
        Organize your health documents in secure folders for easy access
      </CustomText>
      <TouchableOpacity
        style={styles.uploadButton}
        onPress={() => openUploadSheet()}>
        <Icon name="add" size={20} color="#fff" />
        <CustomText style={styles.uploadButtonText}>
          Upload First Document
        </CustomText>
      </TouchableOpacity>
    </View>
  );

  const renderEmptyDocuments = () => (
    <View style={styles.emptyState}>
      <Icon name="description" size={80} color="#D1D5DB" />
      <CustomText style={styles.emptyTitle}>
        No Documents in {selectedFolder?.name}
      </CustomText>
      <CustomText style={styles.emptySubtitle}>
        {searchQuery
          ? 'No documents match your search criteria'
          : 'Start by uploading documents to this folder'}
      </CustomText>
      {!searchQuery && (
        <TouchableOpacity
          style={styles.uploadButton}
          onPress={() => openUploadSheet(selectedFolder?.category)}>
          <Icon name="add" size={20} color="#fff" />
          <CustomText style={styles.uploadButtonText}>Add Document</CustomText>
        </TouchableOpacity>
      )}
    </View>
  );

  if (isLoading) {
    return (
      <ImageBackground
        style={styles.container}
        source={
          isDarkMode
            ? BACKGROUND_IMAGE.bg_full_black
            : BACKGROUND_IMAGE.light_b_1
        }
        blurRadius={10}>
        <CustomStatusBar isBlurred={false} isDarkMode={isDarkMode} />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <CustomText style={styles.loadingText}>
            Loading Uploaded Reports...
          </CustomText>
        </View>
      </ImageBackground>
    );
  }

  return (
    <ImageBackground
      style={styles.container}
      source={
        isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1
      }
      blurRadius={10}>
      <Header
        title={
          currentView === 'folders' ? t('Upload Reports') : selectedFolder?.name
        }
        tintColor={theme.headingText}
        titleColor={theme.headingText}
        borderColor={theme.headingText}
        leftIcon={currentView === 'documents' ? 'arrow-back' : null}
        onLeftPress={currentView === 'documents' ? handleBackPress : null}
        style={{
          paddingBottom: responsiveHeight(1),
          paddingTop: responsiveHeight(1),
          marginLeft: 15,
        }}
      />
      <CustomStatusBar isBlurred={false} isDarkMode={isDarkMode} />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Icon name="search" size={20} color={theme.subText} />
          <TextInput
            style={[styles.searchInput, {color: theme.headingText}]}
            placeholder={
              currentView === 'folders'
                ? 'Search folders...'
                : `Search in ${selectedFolder?.name}...`
            }
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={theme.subText}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Icon name="clear" size={20} color={theme.subText} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Animated Content Container */}
      <Animated.View
        style={[
          styles.contentContainer,
          {
            transform: [
              {
                translateX: slideAnimation.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, -responsiveWidth(100)],
                }),
              },
            ],
          },
        ]}>
        {/* Folders View */}
        <View style={styles.viewContainer}>
          <FlatList
            data={getFilteredFolders()}
            keyExtractor={item => item.id}
            renderItem={renderFolderCard}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={isFetching}
                onRefresh={onRefresh}
                colors={[Colors.primary]}
                tintColor={Colors.primary}
              />
            }
            ListEmptyComponent={renderEmptyFolders}
            numColumns={1}
          />
        </View>

        {/* Documents View */}
        <View style={styles.viewContainer}>
          {selectedFolder && (
            <View style={styles.folderBreadcrumb}>
              <Icon
                name={selectedFolder.icon}
                size={20}
                color={selectedFolder.color}
              />
              <CustomText
                style={[styles.breadcrumbText, {color: theme.headingText}]}>
                {selectedFolder.name}
              </CustomText>
              <CustomText
                style={[styles.documentCountInFolder, {color: theme.subText}]}>
                ({getFilteredDocuments().length} documents)
              </CustomText>
            </View>
          )}

          <FlatList
            data={getFilteredDocuments()}
            keyExtractor={item => item.id}
            renderItem={renderDocumentCard}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={[Colors.primary]}
                tintColor={Colors.primary}
              />
            }
            ListEmptyComponent={renderEmptyDocuments}
          />
        </View>
      </Animated.View>

      {/* Quick Actions FAB */}
      {currentView === 'folders' && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => openUploadSheet()}
          activeOpacity={0.8}>
          <Feather name="folder-plus" size={responsiveFontSize(4)} color="#fff" />
        </TouchableOpacity>
      )}

      {/* Add Document FAB for folder view */}
      {currentView === 'documents' && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => openUploadSheet(selectedFolder?.category)}
          activeOpacity={0.8}>
            <Feather name="folder-plus" size={responsiveFontSize(4)} color="#fff" />
        </TouchableOpacity>
      )}
      {/* Upload Bottom Sheet */}
      <UploadBottomSheet
        bottomSheetRef={uploadBottomSheetRef}
        onUploadSuccess={handleUploadSuccess}
        preselectedCategory={
          currentView === 'documents' ? selectedFolder?.category : null
        }
      />

       {/* Action Menu Modal */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPressOut={() => setMenuVisible(false)}
        >
          <View style={styles.menuBox}>
          
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                setImageVisible(true);
                setMenuVisible(false);
              }}
            > 
              {
              selectedDocument?.file_type === 'pdf' ? (
                <MaterialIcons name='picture-as-pdf' size={40} color={Colors.primary}/>
              ) : (
                <Entypo name='folder-images' size={40} color={Colors.primary}/>
              )
            }
          
              <Text style={styles.menuText}>View</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem} onPress={()=> handleShare(selectedDocument)}>
                <Ionicons name='share-social-sharp' size={40} color={Colors.primary}/>
              <Text style={styles.menuText}>Share</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Image Preview Modal */}
      <Modal
        visible={imageVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setImageVisible(false)}
      >
        <View style={styles.imageModal}>
          {selectedDocument?.file_type === 'pdf' ? (
              <Pdf
                  trustAllCerts={false}
                  source={{
                    uri: selectedDocument?.file_path,
                  }}
                  renderActivityIndicator={() => (
                      <ActivityIndicator color={Colors.primary} size="large" />
                  )}
                  // enablePaging={true}
                  scale={1.0}
                  minScale={0.5}
                  maxScale={3.0}
                  // horizontal
                  style={{
                    marginVertical: 10,
                    flex: 1,
                    width: Dimensions.get('window').width - 20,
                    backgroundColor: 'transparent',
                  }}
              />
          ) : (
              <Image
                  source={{ uri: selectedDocument?.file_path }}
                  style={styles.imagePreview}
                  resizeMode="contain"
              />
          )}
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => setImageVisible(false)}
          >
            <Text style={styles.closeText}>
              <Ionicons name='close-circle-outline' size={responsiveFontSize(5)} color={theme.headingText}/>
            </Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </ImageBackground>
  );
};
const createStyles = (theme: ThemeProp) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: responsiveHeight(5),
      paddingBottom: responsiveHeight(2),
    },
    searchContainer: {
      paddingHorizontal: 20,
      paddingVertical: 15,
    },
    searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: 12,
      paddingHorizontal: 16,
      // paddingVertical: responsiveHeight(1),
      backgroundColor: theme.glassBackground,
      borderWidth: 1,
      borderColor: theme.borderTransparent,
    },
    searchInput: {
      flex: 1,
      marginLeft: 12,
      fontSize: responsiveFontSize(2),
    },
    contentContainer: {
      flex: 1,
      flexDirection: 'row',
      width: responsiveWidth(200),
    },
    viewContainer: {
      width: responsiveWidth(100),
      flex: 1,
    },
    listContent: {
      padding: 20,
      paddingBottom: 100,
    },

    // Folder Styles
    folderCard: {
      backgroundColor: theme.glassBackground,
      borderRadius: 16,
      padding: 20,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: theme.borderTransparent,
    },
    folderHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    folderIcon: {
      width: 64,
      height: 64,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 16,
    },
    folderInfo: {
      flex: 1,
    },
    folderTitle: {
      fontSize: responsiveFontSize(2),
      fontWeight: '600',
      color: theme.headingText,
      marginBottom: 4,
    },
    folderDescription: {
      fontSize: responsiveFontSize(1.6),
      color: theme.subText,
      lineHeight: 20,
    },
    folderMeta: {
      alignItems: 'center',
    },
    documentCount: {
      fontSize: 24,
      fontWeight: '700',
      color: theme.headingText,
    },
    documentCountLabel: {
      fontSize: responsiveFontSize(1.4),
      color: theme.subText,
      marginTop: 2,
    },
    folderFooter: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    folderProgress: {
      flex: 1,
      height: 4,
      borderRadius: 2,
      marginRight: 12,
    },
    folderProgressBar: {
      height: '100%',
      borderRadius: 2,
    },

    // Document Styles
    folderBreadcrumb: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingVertical: 12,
      backgroundColor: theme.glassBackground,
      borderBottomWidth: 1,
      borderBottomColor: theme.borderTransparent,
    },
    breadcrumbText: {
      fontSize: responsiveFontSize(2),
      fontWeight: '600',
      marginLeft: 8,
      flex: 1,
    },
    documentCountInFolder: {
      fontSize: responsiveFontSize(1.6),
    },
    documentCard: {
      backgroundColor: theme.glassBackground,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: theme.borderTransparent,
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 12,
    },
    pdfPreview: {
      flex: 1,
      width: '100%',
      height: '100%',
    },
    imagePreview: {
      flex: 1,
      width: '100%',
      height: '100%',
    },
    documentIcon: {
      width: 40,
      height: 40,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    documentInfo: {
      flex: 1,
    },
    documentTitle: {
      fontSize: responsiveFontSize(2),
      fontWeight: '600',
      color: theme.headingText,
      marginBottom: 4,
    },
    documentDate: {
      fontSize: responsiveFontSize(1.6),
      color: theme.subText,
    },
    moreButton: {
      padding: 4,
    },
    cardFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    fileInfo: {
      fontSize: responsiveFontSize(1.6),
      color: theme.subText,
      fontWeight: '500',
    },

    // Empty State
    emptyState: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 40,
    },


    emptyTitle: {
      fontSize: responsiveFontSize(2.5),
      fontWeight: '600',
      color: theme.headingText,
      marginTop: 16,
      marginBottom: 8,
      textAlign: 'center',
    },
    emptySubtitle: {
      fontSize: responsiveFontSize(1.6),
      color: theme.subText,
      textAlign: 'center',
      lineHeight: 24,
      marginBottom: 32,
    },
    uploadButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.primary,
      paddingHorizontal: 24,
      paddingVertical: 12,
      borderRadius: 25,
      elevation: 3,
      shadowColor: Colors.primary,
      shadowOffset: {width: 0, height: 4},
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },
    uploadButtonText: {
      color: '#fff',
      fontSize: responsiveFontSize(2),
      fontWeight: '600',
      marginLeft: 8,
    },

    // Loading State
    loadingContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    loadingText: {
      fontSize: responsiveFontSize(2),
      color: theme.subText,
      marginTop: 16,
    },

    // FAB
    fab: {
      position: 'absolute',
      bottom: responsiveHeight(3.5),
      right: 20,
      width:responsiveWidth(17),
      height:responsiveWidth(17),
      borderRadius: responsiveWidth(20),
      backgroundColor: Colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      elevation: 8,
      shadowColor: Colors.primary,
      shadowOffset: {width: 0, height: 4},
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },
    // Stats Bar
    statsBar: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: theme.glassBackground,
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderTopWidth: 1,
      borderTopColor: theme.borderTransparent,
    },
    statsText: {
      fontSize: responsiveFontSize(1.6),
      color: theme.subText,
      textAlign: 'center',
      fontWeight: '500',
    },
    card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  title: {
    fontSize: responsiveFontSize(2),
    fontWeight: "600",
  },
  dots: {
    fontSize: responsiveFontSize(2.5),
    paddingHorizontal: 10,
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  menuBox: {
    backgroundColor: theme.background,
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  menuItem: {
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center", 
    gap: 20,
    borderBottomWidth: 1,
    borderBottomColor: theme.borderTransparent,
  },
  menuText: {
    fontSize: responsiveFontSize(2.5),
    color:theme.headingText,
  },
  imageModal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },

  closeBtn: {
    marginBottom: 20,
    justifyContent:'center',
    alignItems:'center',
    width:100,
    borderRadius: 20,
  },
  closeText: {
    fontSize: responsiveFontSize(2),
    fontWeight: "bold",
    color:theme.headingText
  },
  });

export default DocumentListScreen;
