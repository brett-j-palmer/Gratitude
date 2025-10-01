import { ActivityIndicator, View, StyleSheet } from 'react-native';

const Spinner = ({size, color}) => {
  return (
    <View style={styles.spinnerContainer}>
      <ActivityIndicator
        size={typeof size === 'undefined' ? 'large' : size}
        color={typeof color === 'undefined' ? 'hsl(83 80% 45%)' : color}
      />
    </View>
  );
};
export default Spinner;

const styles = StyleSheet.create({
  spinnerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
