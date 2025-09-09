import {StyleSheet, Text, View} from 'react-native';
import React from 'react';

interface MedicalServicesTypesProps {
  id: number;
  name: string;
  description?: string;
  icon_url: string;
  status: number;
  created_at: Date;
  updated_at: Date;
  parameter?: MedicalServicesTypesProps[];
  medical_services_one_id?: number;
}

const index = ({props}: MedicalServicesTypesProps) => {
  return (
    <View>
      <Text>index</Text>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({});
