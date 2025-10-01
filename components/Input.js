import { Text, TextInput, View, StyleSheet } from 'react-native';

const Input = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}> {props.label} </Text>
      <TextInput
        style={styles.input}
        autoCorrect={false}
        secureTextEntry={props.secureTextEntry}
        placeholder={props.placeholder}
        value={props.value}
        onChangeText={props.onChangeText}
      />
    </View>
  );
};
export default Input;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  label: { fontSize: 20, color: 'hsl(203 60% 20%)' },
  input: {
    backgroundColor: 'hsl(203 100% 98%)',
    paddingHorizontal: 6,
    fontSize: 18,
    color: 'hsl(203 60% 20%)',
    height: 32,
    width: '60%',
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: 'hsl(83 80% 45%)',
  },
});
