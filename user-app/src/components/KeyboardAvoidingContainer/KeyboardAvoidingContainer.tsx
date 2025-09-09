import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {KeyboardAvoidingView} from 'react-native';
import {Platform} from 'react-native';

type Props = {
  children?: any;
  offset?: number;
};

const KeyboardAvoidingContainer = ({children,offset=0}: Props) => {
  const keyboardVerticalOffset = Platform.OS === 'ios' ? 40 : offset;
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'position'}
      keyboardVerticalOffset={keyboardVerticalOffset}>
      {children}
    </KeyboardAvoidingView>
  );
};

export default KeyboardAvoidingContainer;

const styles = StyleSheet.create({});
