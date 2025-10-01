import { Text, TextInput, View, StyleSheet } from 'react-native';
import { useState } from 'react';

const LongInput = (props) => {
  const [inputHeight, setInputHeight] = useState(64);
  return (
    <View style={styles.container}>
      <Text style={styles.label}> {props.label} </Text>
      <View>
        <TextInput
          multiline
          style={[styles.input, { height: inputHeight }]}
          autoCorrect={false}
          secureTextEntry={props.secureTextEntry}
          placeholder={props.placeholder}
          value={props.value}
          onChangeText={props.onChangeText}
          onContentSizeChange={(width, height) =>
            setInputHeight(height)
          }
          returnKeyType="done"
          blurOnSubmit={true}
        />
      </View>
    </View>
  );
};
export default LongInput;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    gap: 10,
  },
  label: {
    fontSize: 20,
    color: 'hsl(203 60% 20%)',
    // alignSelf: "center"
  },
  input: {
    backgroundColor: 'hsl(203 100% 98%)',
    paddingHorizontal: 6,
    paddingVertical: 4,
    fontSize: 18,
    color: 'hsl(203 15% 40%)',
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: 'hsl(83 80% 45%)',
    flexGrow: 1
  },
});
