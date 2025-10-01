import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

const SubmitButton = (props) => {
  return (
    <TouchableOpacity
      style={[styles.button, props.buttonStyle]}
      onPress={props.whenPressed}>
      <Text style={(styles.buttonText, props.buttonTextStyle)}>
        {''}
        {props.children}{''}
      </Text>
    </TouchableOpacity>
  );
};
export default SubmitButton;

const styles = StyleSheet.create({
  button: {
    margin: 0,
    color: 'hsl(120 85% 15%)',
    alignItems: 'center',
    padding: 10,
    borderWidth: 2,
    borderColor: 'hsl(83 80% 45%)',
    borderRadius: 20,
    backgroundColor: 'hsl(203 100% 98%)',
  },
  buttonText: {
    fontSize: 15,
    alignSelf: 'center',
  },
});
