import { Pressable, Text, TextInput, View, StyleSheet } from 'react-native';

const OptionBar = (props) => {
  return (
    <View style={styles.container}>
      {props.label ? <Text style={styles.label}> {props.label} </Text> : null}

      <View style={styles.optionContainer}>
        <Pressable
          style={
            props.isPublic
              ? [styles.option, styles.selectedOption]
              : styles.option
          }
          onPress={() => props.whenPressed(true)}>
          <Text style={styles.optionText}>Public </Text>
        </Pressable>
        <Pressable
          style={
            !props.isPublic
              ? [styles.option, styles.selectedOption]
              : styles.option
          }>
          <Text
            style={styles.optionText}
            onPress={() => props.whenPressed(false)}>
            Private
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
export default OptionBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 5,
    // backgroundColor: 'red',
    height: 40,
  },
  optionContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: 'hsl(83 80% 45%)',
    flex: 1.5,
    height: '100%',
    borderRadius: 4,
  },
  label: { fontSize: 20, color: 'hsl(203 60% 20%)', flex: 1 },

  option: {
    backgroundColor: 'hsl(203 100% 98%)',
    color: 'hsl(203 60% 20%)',
    borderWidth: 1,
    borderColor: 'hsl(83 80% 45%)',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  selectedOption: {
    // backgroundColor: 'hsl(203 90% 88%)',
    backgroundColor: 'hsl(93 70% 90%)',
  },
  optionText: {
    fontSize: 16,
  },
});
