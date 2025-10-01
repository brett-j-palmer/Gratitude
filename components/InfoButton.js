import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const InfoButton = (props) => {
  const { post, navigation} = props;
  return (
    <TouchableOpacity
      style={styles.infoButton}
      onPress={() =>
        navigation.navigate('Post Details', {
          post
        })
      }>
      <Text style={styles.infoText}>i</Text>
    </TouchableOpacity>
  );
};
export default InfoButton;

const styles = StyleSheet.create({
  infoButton: {
    position: 'absolute',
    right: 10,
    top: 10,
    zIndex: 2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'hsl(83 80% 45%)',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoText: {
    color: 'white',
    fontSize: 15,
    fontFamily: 'cursive',
    paddingRight: 1,
  },
});
