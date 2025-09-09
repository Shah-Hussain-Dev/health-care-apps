import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { Video, VideoOff, Mic, MicOff, PhoneOff, RotateCcw } from 'lucide-react-native';

interface VideoCallModalProps {
  visible: boolean;
  onClose: () => void;
  patientName: string;
  appointmentId: string;
}

export function VideoCallModal({ visible, onClose, patientName, appointmentId }: VideoCallModalProps) {
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [callDuration, setCallDuration] = useState(0);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (visible && isConnected) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [visible, isConnected]);

  useEffect(() => {
    if (visible) {
      // Simulate connection delay
      const timer = setTimeout(() => {
        setIsConnected(true);
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setCallDuration(0);
      setIsConnected(false);
    }
  }, [visible]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    Alert.alert(
      'End Call',
      'Are you sure you want to end this consultation?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'End Call', 
          style: 'destructive',
          onPress: () => {
            onClose();
            Alert.alert('Call Ended', 'Video consultation has been completed.');
          }
        }
      ]
    );
  };

  const toggleVideo = () => {
    setIsVideoEnabled(!isVideoEnabled);
  };

  const toggleAudio = () => {
    setIsAudioEnabled(!isAudioEnabled);
  };

  if (Platform.OS === 'web') {
    return (
      <Modal
        animationType="slide"
        transparent={false}
        visible={visible}
        onRequestClose={onClose}
      >
        <View style={styles.webContainer}>
          <View style={styles.webContent}>
            <Text style={styles.webTitle}>Video Consultation</Text>
            <Text style={styles.webMessage}>
              Video calling is not available in web preview.
              {'\n\n'}
              In a production app, this would integrate with Agora SDK to provide:
              {'\n\n'}
              • High-quality video calls
              {'\n'}• Screen sharing capabilities
              {'\n'}• Call recording
              {'\n'}• Chat messaging
              {'\n'}• Multi-participant calls
            </Text>
            <TouchableOpacity style={styles.webButton} onPress={onClose}>
              <Text style={styles.webButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  }

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.patientInfo}>
            <Text style={styles.patientName}>{patientName}</Text>
            <Text style={styles.callStatus}>
              {isConnected ? `Connected • ${formatDuration(callDuration)}` : 'Connecting...'}
            </Text>
          </View>
        </View>

        {/* Video Area */}
        <View style={styles.videoContainer}>
          <View style={styles.remoteVideo}>
            <Text style={styles.videoPlaceholder}>
              {isConnected ? `${patientName}'s Video` : 'Connecting...'}
            </Text>
          </View>
          
          <View style={styles.localVideo}>
            <Text style={styles.localVideoText}>You</Text>
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <TouchableOpacity
            style={[styles.controlButton, !isAudioEnabled && styles.controlButtonDisabled]}
            onPress={toggleAudio}
          >
            {isAudioEnabled ? (
              <Mic color="#FFFFFF" size={24} />
            ) : (
              <MicOff color="#FFFFFF" size={24} />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.controlButton, !isVideoEnabled && styles.controlButtonDisabled]}
            onPress={toggleVideo}
          >
            {isVideoEnabled ? (
              <Video color="#FFFFFF" size={24} />
            ) : (
              <VideoOff color="#FFFFFF" size={24} />
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton}>
            <RotateCcw color="#FFFFFF" size={24} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.controlButton, styles.endCallButton]}
            onPress={handleEndCall}
          >
            <PhoneOff color="#FFFFFF" size={24} />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  webContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  webContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    margin: 20,
    alignItems: 'center',
  },
  webTitle: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#1E293B',
    marginBottom: 16,
  },
  webMessage: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  webButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  webButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  patientInfo: {
    alignItems: 'center',
  },
  patientName: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  callStatus: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#9CA3AF',
  },
  videoContainer: {
    flex: 1,
    position: 'relative',
  },
  remoteVideo: {
    flex: 1,
    backgroundColor: '#1F2937',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoPlaceholder: {
    fontSize: 18,
    fontFamily: 'Inter-Medium',
    color: '#9CA3AF',
  },
  localVideo: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 120,
    height: 160,
    backgroundColor: '#374151',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  localVideoText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#FFFFFF',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
    gap: 20,
  },
  controlButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#374151',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlButtonDisabled: {
    backgroundColor: '#DC2626',
  },
  endCallButton: {
    backgroundColor: '#DC2626',
  },
});