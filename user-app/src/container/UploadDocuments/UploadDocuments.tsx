import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  ActivityIndicator,
  Image,
  Dimensions,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import Icon from 'react-native-vector-icons/MaterialIcons';
import DocumentScanner from 'react-native-document-scanner-plugin';
import { launchImageLibrary } from 'react-native-image-picker';
import DocumentPicker from 'react-native-document-picker';
import RNFS from 'react-native-fs';
import { ThemeProp, useTheme } from 'configs/theme/ThemeProvider';
import Colors, { hexToRgba } from 'configs/Colors';
import { useSelector } from 'react-redux';
import { apiCallWithHeader } from 'utils/api/apiCall';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { RootState } from 'redux/store/store';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const UploadDocuments = ({ bottomSheetRef, onUploadSuccess, preselectedCategory = null }) => {
  const { theme, isDarkMode } = useTheme();
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1); // 1: Upload, 2: Details, 3: Preview
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: preselectedCategory || 'others',
    file_type: '',
    description: '',
  });
  const styles = createStyles(theme);
  
  const currentUserData = useSelector(
    (state:RootState) => state.currentUser.currentUser,
  );

  const categories = [
    { name: 'Test Reports',category:"test-reports",icon: 'assignment', color: '#2196F3' },
    { name: 'Prescriptions',category:"prescriptions",icon: 'local-pharmacy', color: '#4CAF50' },
    { name: 'Scans & Imaging', category:"scans-imaging",icon: 'medical-services', color: '#9C27B0' },
    { name: 'Insurance',category:"insurance", icon: 'security', color: '#F44336' },
    { name: 'Vaccination Records',category:"vaccination", icon: 'vaccines', color: '#FF9800' },
    { name: 'Medical History',category:"medical-history", icon: 'history', color: '#795548' },
    { name: 'Others',category:"others", icon: 'assignment', color: '#E67514' },
  ];

  // Function to get MIME type based on file extension
  const getMimeType = (fileType) => {
    const mimeTypes = {
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      png: 'image/png',
      gif: 'image/gif',
      bmp: 'image/bmp',
      webp: 'image/webp',
      pdf: 'application/pdf',
      // doc: 'application/msword',
      // docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      // txt: 'text/plain',
      // rtf: 'application/rtf',
    };
    
    return mimeTypes[fileType?.toLowerCase()] || 'application/octet-stream';
  };

  const resetForm = () => {
    setFormData({
      title: '',
      category: preselectedCategory || 'others',
      file_type: '',
      description: '',
    });
    setSelectedDocument(null);
    setCurrentStep(1);
  };

  const scanDocument = async () => {
    try {
      const { scannedImages } = await DocumentScanner.scanDocument({
        quality: 0.8,
        letUserAdjustCrop: true,
        maxNumDocuments: 1,
        croppedImageQuality: 100,
        saveInAppDocument: false,
      });

      if (scannedImages && scannedImages.length > 0) {
        const scannedImage = scannedImages[0];
        const base64String = await RNFS.readFile(scannedImage, 'base64');

        setSelectedDocument({
          uri: scannedImage,
          type: 'image/jpeg',
          name: 'scanned_document.jpg',
          base64: base64String,
        });
        setFormData({ ...formData, file_type: 'jpg' });
        setCurrentStep(2);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to scan document');
    }
  };

  const pickFromGallery = () => {
    const options = {
      mediaType: 'photo',
      quality: 0.8,
      includeBase64: true,
    };

    launchImageLibrary(options, (response) => {
      if (response.assets && response.assets[0]) {
        const asset = response.assets[0];
        setSelectedDocument({
          uri: asset.uri,
          type: asset.type,
          name: asset.fileName || 'document.jpg',
          base64: asset.base64,
        });

        const fileExtension = asset.fileName?.split('.').pop() || 'jpg';
        setFormData({ ...formData, file_type: fileExtension });
        setCurrentStep(2);
      }
    });
  };

  const pickFromFiles = async () => {
    try {
      const result = await DocumentPicker.pick({
        type: [
          DocumentPicker.types.images,
          DocumentPicker.types.pdf,
          DocumentPicker.types.doc,
          DocumentPicker.types.docx,
          DocumentPicker.types.plainText,
        ],
        copyTo: 'cachesDirectory',
      });

      if (result && result[0]) {
        const file = result[0];
        let base64String = '';
        
        try {
          // Read file as base64
          if (file.fileCopyUri) {
            base64String = await RNFS.readFile(file.fileCopyUri, 'base64');
          } else if (file.uri) {
            base64String = await RNFS.readFile(file.uri, 'base64');
          }
        } catch (readError) {
          console.error('Error reading file:', readError);
          Alert.alert('Error', 'Failed to read the selected file');
          return;
        }

        const fileExtension = file.name?.split('.').pop()?.toLowerCase() || 'unknown';
        
        setSelectedDocument({
          uri: file.fileCopyUri || file.uri,
          type: file.type,
          name: file.name,
          base64: base64String,
          size: file.size,
        });

        setFormData({ ...formData, file_type: fileExtension });
        setCurrentStep(2);
      }
    } catch (error) {
      if (DocumentPicker.isCancel(error)) {
        // User cancelled the picker
        return;
      }
      console.error('Document picker error:', error);
      Alert.alert('Error', 'Failed to pick document');
    }
  };

  const uploadDocument = async () => {
    if (!formData.title.trim()) {
      Alert.alert('Error', 'Please enter a title for the document');
      return;
    }

    if (!selectedDocument) {
      Alert.alert('Error', 'Please select or scan a document');
      return;
    }

    setLoading(true);

    try {
      let base64File = selectedDocument.base64;
      if (!base64File && selectedDocument.uri) {
        base64File = await RNFS.readFile(selectedDocument.uri, 'base64');
      }

      console.log("formData.category --------",formData.category)

      // Get dynamic MIME type based on file extension
      const mimeType = getMimeType(formData.file_type);
      console.log("mimeType", mimeType,`data:${mimeType}`);
      const payload = {
        title: formData.title,
        profile_id: currentUserData?.profile_id,
        file_path: `data:${mimeType};base64,${base64File}`,
        file_type: formData.file_type,
        category: formData.category || "others",
      };
      
      // console.log("payload", payload);
      
      const response = await apiCallWithHeader("upload-reports", "POST", payload);
      console.log('Upload response:', JSON.stringify(response));
      
      if (response.status) {
        Alert.alert('Success', 'Document uploaded successfully!', [
          {
            text: 'OK',
            onPress: () => {
              resetForm();
              bottomSheetRef.current?.close();
              onUploadSuccess?.();
            },
          },
        ]);
      } else {
        Alert.alert('Error', response.message || 'Something went wrong while uploading.');
      }
    } catch (error) {
      console.error('Upload error:', error);
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Failed to upload document',
      );
    } finally {
      setLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      {[1, 2, 3].map((step) => (
        <View key={step} style={styles.stepContainer}>
          <View
            style={[
              styles.stepCircle,
              {
                borderWidth: 1,
                borderStyle: 'dashed',
                backgroundColor: step <= currentStep ? Colors.Malachite : theme.glassBackground,
                borderColor: step <= currentStep ? Colors.White : theme.glassBackground,
              },
            ]}
          >
            <Text
              style={[
                styles.stepText,
                { color: step <= currentStep ? '#fff' : theme.subText },
              ]}
            >
              {step}
            </Text>
          </View>
          {step < 3 && (
            <View
              style={[
                styles.stepConnector,
                {
                  backgroundColor: step < currentStep ? Colors.Malachite : theme.borderColor,
                },
              ]}
            />
          )}
        </View>
      ))}
    </View>
  );

  const renderUploadStep = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Choose Upload Method</Text>
      <Text style={styles.stepSubtitle}>Select how you want to add your document</Text>

      <View style={styles.uploadOptions}>
        <TouchableOpacity style={styles.uploadCard} onPress={scanDocument}>
          <View style={[styles.uploadIconContainer, { borderColor: Colors.primary }]}>
            <Icon name="document-scanner" size={40} color={Colors.primary} />
          </View>
          <Text style={styles.uploadOptionTitle}>Scan Document</Text>
          <Text style={styles.uploadOptionDesc}>Use camera to scan paper documents</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.uploadCard} onPress={pickFromGallery}>
          <View style={[styles.uploadIconContainer, { borderColor: Colors.Malachite }]}>
            <Icon name="photo-library" size={40} color={Colors.Malachite} />
          </View>
          <Text style={styles.uploadOptionTitle}>From Gallery</Text>
          <Text style={styles.uploadOptionDesc}>Choose from your photo library</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.uploadCard} onPress={pickFromFiles}>
          <View style={[styles.uploadIconContainer, { borderColor: '#FF9800' }]}>
            <Icon name="folder" size={40} color="#FF9800" />
          </View>
          <Text style={styles.uploadOptionTitle}>Choose File</Text>
          <Text style={styles.uploadOptionDesc}>Select PDF, DOC, or other file types</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderDetailsStep = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Document Details</Text>
      <Text style={styles.stepSubtitle}>Provide information about your document</Text>

      {/* Document Preview */}
      {selectedDocument && (
        <View style={styles.previewContainer}>
          {/* Show image preview for image files, or file info for other types */}
          {selectedDocument.type?.startsWith('image/') ? (
            <Image source={{ uri: selectedDocument.uri }} style={styles.previewImage} />
          ) : (
            <View style={styles.filePreview}>
              <Icon 
                name={getFileIcon(formData.file_type)} 
                size={48} 
                color={getFileColor(formData.file_type)} 
              />
              <Text style={styles.fileName}>{selectedDocument.name}</Text>
              {selectedDocument.size && (
                <Text style={styles.fileSize}>
                  {(selectedDocument.size / 1024 / 1024).toFixed(2)} MB
                </Text>
              )}
            </View>
          )}
          <View style={styles.previewOverlay}>
            <Icon name="check-circle" size={24} color={Colors.success} />
            <Text style={styles.previewText}>Document Selected</Text>
          </View>
        </View>
      )}

      {/* Title Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Document Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Blood Test Report - January 2025"
          value={formData.title}
          onChangeText={(text) => setFormData({ ...formData, title: text })}
          placeholderTextColor={theme.subText}
        />
      </View>

      {/* Category Selection */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Category</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.name}
              style={[
                styles.categoryChip,
                { borderColor: category.color },
                formData.category === category.category && { backgroundColor: category.color },
              ]}
              onPress={() => setFormData({ ...formData, category: category.category })}
            >
              <Icon
                name={category.icon}
                size={18}
                color={formData.category === category.category ? '#fff' : category.color}
              />
              <Text
                style={[
                  styles.categoryText,
                  { color: formData.category === category.category ? '#fff' : category.color },
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Navigation Buttons */}
      <View style={styles.navigationButtons}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setCurrentStep(1)}
        >
          <Icon name="arrow-back" size={20} color={Colors.primary} />
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.nextButton,
            (!formData.title.trim() || !selectedDocument) && styles.nextButtonDisabled,
          ]}
          onPress={() => setCurrentStep(3)}
          disabled={!formData.title.trim() || !selectedDocument}
        >
          <Text style={styles.nextButtonText}>Preview</Text>
          <Icon name="arrow-forward" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );

  // Helper functions for file icons and colors
  const getFileIcon = (fileType) => {
    const iconMap = {
      pdf: 'picture-as-pdf',
      doc: 'description',
      docx: 'description',
      txt: 'text-snippet',
      rtf: 'text-snippet',
      jpg: 'image',
      jpeg: 'image',
      png: 'image',
      gif: 'image',
      bmp: 'image',
      webp: 'image',
    };
    return iconMap[fileType?.toLowerCase()] || 'insert-drive-file';
  };

  const getFileColor = (fileType) => {
    const colorMap = {
      pdf: '#FF5722',
      doc: '#2196F3',
      docx: '#2196F3',
      txt: '#4CAF50',
      rtf: '#4CAF50',
      jpg: '#9C27B0',
      jpeg: '#9C27B0',
      png: '#9C27B0',
      gif: '#9C27B0',
      bmp: '#9C27B0',
      webp: '#9C27B0',
    };
    return colorMap[fileType?.toLowerCase()] || '#757575';
  };

  const renderPreviewStep = () => {
    const selectedCategory = categories.find(cat => cat.name === formData.category);
    
    return (
      <View style={styles.stepContent}>
        <Text style={styles.stepTitle}>Preview & Confirm</Text>
        <Text style={styles.stepSubtitle}>Review your document before uploading</Text>

        {/* Document Preview Card */}
        <View style={styles.previewCard}>
          <View style={styles.previewCardHeader}>
            <View style={[styles.categoryIconSmall, { backgroundColor: `${selectedCategory?.color}15` }]}>
              <Icon name={selectedCategory?.icon} size={24} color={selectedCategory?.color} />
            </View>
            <View style={styles.previewCardInfo}>
              <Text style={styles.previewCardTitle}>{formData.title}</Text>
              <Text style={styles.previewCardCategory}>{formData.category}</Text>
            </View>
          </View>
          
          {selectedDocument && (
            <>
              {selectedDocument.type?.startsWith('image/') ? (
                <Image source={{ uri: selectedDocument.uri }} style={styles.previewCardImage} />
              ) : (
                <View style={styles.previewCardFile}>
                  <Icon 
                    name={getFileIcon(formData.file_type)} 
                    size={64} 
                    color={getFileColor(formData.file_type)} 
                  />
                  <Text style={styles.previewCardFileName}>{selectedDocument.name}</Text>
                  {selectedDocument.size && (
                    <Text style={styles.previewCardFileSize}>
                      {(selectedDocument.size / 1024 / 1024).toFixed(2)} MB
                    </Text>
                  )}
                </View>
              )}
            </>
          )}
          
          <View style={styles.previewCardFooter}>
            <Text style={styles.previewCardMeta}>
              {formData.file_type.toUpperCase()} • {selectedDocument?.name}
            </Text>
          </View>
        </View>

        {/* Navigation Buttons */}
        <View style={styles.navigationButtons}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentStep(2)}
            disabled={loading}
          >
            <Icon name="arrow-back" size={20} color={Colors.primary} />
            <Text style={styles.backButtonText}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.uploadFinalButton, loading && styles.uploadButtonDisabled]}
            onPress={uploadDocument}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <>
                <Icon name="cloud-upload" size={20} color="#fff" />
                <Text style={styles.uploadFinalButtonText}>Upload</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const handleClose = () => {
    resetForm();
    bottomSheetRef.current?.close();
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return renderUploadStep();
      case 2:
        return renderDetailsStep();
      case 3:
        return renderPreviewStep();
      default:
        return renderUploadStep();
    }
  };

  return (
    <RBSheet
      ref={bottomSheetRef}
      height={SCREEN_HEIGHT * 0.8}
      openDuration={300}
      closeDuration={250}
      customStyles={{
        wrapper: {
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        },
        container: {
          backgroundColor: theme.background,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          paddingTop: 8,
        },
        draggableIcon: {
          backgroundColor: theme.borderColor,
          width: 40,
          height: 4,
        },
      }}
      onClose={resetForm}
    >
      <View style={styles.bottomSheetContainer}>
        {/* Header */}
        <View style={styles.bottomSheetHeader}>
          <Text style={[styles.bottomSheetTitle, { color: theme.headingText }]}>
            Upload Document
          </Text>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Icon name="close" size={24} color={theme.subText} />
          </TouchableOpacity>
        </View>

        {/* Step Indicator */}
        {renderStepIndicator()}

        {/* Content */}
        <ScrollView 
          style={styles.bottomSheetContent} 
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {renderStepContent()}
        </ScrollView>
      </View>
    </RBSheet>
  );
};

const createStyles = (theme:ThemeProp) =>
StyleSheet.create({
  bottomSheetContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  bottomSheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  bottomSheetTitle: {
    fontSize: 20,
    fontWeight: '600',
    flex: 1,
  },
  closeButton: {
    padding: 4,
  },
  bottomSheetContent: {
    flex: 1,
    paddingHorizontal: 24,
  },

  // Step Indicator
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 24,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    fontSize: 14,
    fontWeight: '600',
  },
  stepConnector: {
    width: 40,
    height: 2,
    marginHorizontal: 8,
  },

  // Step Content
  stepContent: {
    paddingBottom: 24,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: theme.headingText,
    textAlign: 'center',
    marginBottom: 8,
  },
  stepSubtitle: {
    fontSize: 16,
    color: theme.subText,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },

  // Upload Options
  uploadOptions: {
    gap: 16,
  },
  uploadCard: {
    backgroundColor: theme.glassBackground,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.borderTransparent,
    marginBottom: 16,
  },
  uploadIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  uploadOptionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.headingText,
    marginBottom: 8,
  },
  uploadOptionDesc: {
    fontSize: 14,
    color: theme.subText,
    textAlign: 'center',
    lineHeight: 20,
  },

  // Form Elements
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.headingText,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.borderTransparent,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: theme.glassBackground,
    color: theme.headingText,
  },
  categoryScroll: {
    marginTop: 8,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 25,
    marginRight: 12,
    borderWidth: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  categoryText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
  },

  // Preview Elements
  previewContainer: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 24,
  },
  previewImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  previewOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(76, 175, 80, 0.9)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  previewText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  previewCard: {
    backgroundColor: theme.glassBackground,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: theme.borderTransparent,
  },
  previewCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  categoryIconSmall: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  previewCardInfo: {
    flex: 1,
  },
  previewCardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.headingText,
    marginBottom: 4,
  },
  previewCardCategory: {
    fontSize: 14,
    color: theme.subText,
  },
  previewCardImage: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    resizeMode: 'cover',
    marginBottom: 12,
  },
  previewCardFooter: {
    borderTopWidth: 1,
    borderTopColor: theme.glassBackground,
    paddingTop: 12,
  },
  previewCardMeta: {
    fontSize: 12,
    color: theme.subText,
    fontWeight: '500',
  },

  // Navigation Buttons
  navigationButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  backButtonText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 2,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.primary,
  },
  nextButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  uploadFinalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 2,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: hexToRgba(Colors.Malachite, 0.7),
    borderWidth: 1,
    borderColor: Colors.Malachite,
  },
  uploadFinalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  uploadButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
});

export default UploadDocuments;