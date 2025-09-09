import { COLORS } from '@/styles/styles';
import React, { useEffect, useRef, useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';

interface CustomTimePickerProps {
  visible: boolean;
  onConfirm: (time: string) => void;
  onCancel: () => void;
  initialTime?: string; // Format: "HH:MM"
}

const CustomTimePicker: React.FC<CustomTimePickerProps> = ({
  visible,
  onConfirm,
  onCancel,
  initialTime = '09:00',
}) => {
  const [selectedHour, setSelectedHour] = useState(9);
  const [selectedMinute, setSelectedMinute] = useState(0);

  // Update selected values when initialTime changes
  useEffect(() => {
    if (initialTime) {
      const [hourStr, minuteStr] = initialTime.split(':');
      const hour = parseInt(hourStr, 10);
      const minute = parseInt(minuteStr, 10);

      setSelectedHour(hour);
      setSelectedMinute(minute);
    }
  }, [initialTime, visible]);

  // 24-hour hours + minutes
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  const handleConfirm = () => {
    const timeString = `${selectedHour
      .toString()
      .padStart(2, '0')}:${selectedMinute.toString().padStart(2, '0')}`;
    onConfirm(timeString);
  };

  const TimePickerColumn = ({
    data,
    selectedValue,
    onValueChange,
    width = 60,
    visible,
  }: {
    data: number[];
    selectedValue: number;
    onValueChange: (value: number) => void;
    width?: number;
    visible: boolean;
  }) => {
    const scrollRef = useRef<ScrollView>(null);
    const itemHeight = 40;

    const selectedIndex = data.findIndex((item) => item === selectedValue);

    useEffect(() => {
      if (visible && scrollRef.current && selectedIndex >= 0) {
        const timer = setTimeout(() => {
          scrollRef.current?.scrollTo({
            y: selectedIndex * itemHeight,
            animated: true,
          });
        }, 50);
        return () => clearTimeout(timer);
      }
    }, [visible, selectedIndex]);

    return (
      <ScrollView
        ref={scrollRef}
        style={[styles.pickerColumn, { width }]}
        showsVerticalScrollIndicator={false}
        snapToInterval={itemHeight}
        decelerationRate="fast"
      >
        {data.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.pickerItem,
              selectedValue === item && styles.selectedPickerItem,
            ]}
            onPress={() => onValueChange(item)}
          >
            <Text
              style={[
                styles.pickerItemText,
                selectedValue === item && styles.selectedPickerItemText,
              ]}
            >
              {item.toString().padStart(2, '0')}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Select time</Text>

          <View style={styles.pickerContainer}>
            <TimePickerColumn
              data={hours}
              selectedValue={selectedHour}
              onValueChange={(value) => setSelectedHour(value as number)}
              visible={visible}
            />
            <Text style={styles.separator}>:</Text>
            <TimePickerColumn
              data={minutes}
              selectedValue={selectedMinute}
              onValueChange={(value) => setSelectedMinute(value as number)}
              visible={visible}
            />
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
              <Text style={styles.confirmButtonText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    width: '90%',
    maxWidth: 320,
    alignItems: 'center',
  },
  title: {
    fontSize: responsiveFontSize(2.2),
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 24,
  },
  pickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    height: 120,
  },
  pickerColumn: {
    height: 120,
  },
  pickerItem: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  selectedPickerItem: {
    backgroundColor: '#EBF8FF',
    marginHorizontal: 4,
  },
  pickerItemText: {
    fontSize: responsiveFontSize(2),
    color: '#6B7280',
  },
  selectedPickerItemText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  separator: {
    fontSize: responsiveFontSize(2.5),
    color: '#374151',
    marginHorizontal: 8,
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: responsiveHeight(1.5),
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmButton: {
    flex: 1,
    paddingVertical: responsiveHeight(1.5),
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    fontSize: responsiveFontSize(2),
    fontWeight: '600',
    color: '#374151',
  },
  confirmButtonText: {
    fontSize: responsiveFontSize(2),
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default CustomTimePicker;
