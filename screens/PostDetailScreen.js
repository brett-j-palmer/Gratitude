import {
  Text,
  View,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import OptionBar from '../components/OptionBar';
import SubmitButton from '../components/SubmitButton';
import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { ref, update, remove } from 'firebase/database';

export default function PostDetailScreen({ route, navigation }) {

  const { post, viewingProfile } = route.params;
  const [updatedIsPublic, setIsPublic] = useState(post.isPublic);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const updateVisibility = (newPublicity) => {
    setIsLoading(true);
    update(ref(db, `posts/${post.firebaseKey}`), { isPublic: newPublicity })
      .then(() => {
        setIsPublic(newPublicity);
        setMessage(`Post now ${newPublicity ? 'public' : 'private'}!`);
        setIsLoading(false);
      })
      .catch((error) => {
        setMessage('Error updating visibility: ', error);
        setIsLoading(false);
      });
  };

  const deletePost = () => {
    setIsLoading(true);
    remove(ref(db, `posts/${post.firebaseKey}`))
      .then(() => {
        Alert.alert(`Post ${post.postNum} successfully deleted!`);
        navigation.navigate('Home');
        setIsLoading(false);
      })
      .catch((error) => {
        Alert.alert('Post deletion failed: ', error);
        setIsLoading(false);
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.cardContainer}>
        <Text style={styles.header}> Post Details </Text>
        <View style={styles.card}>
          <View style={styles.cardContent}>
            {!viewingProfile ? (
              <View style={styles.leftColumn}>
                <Text style={styles.postIdTitle}>Post ID: </Text>
                <Text style={styles.postNum}>{post.postNum}</Text>
                <OptionBar
                  style={styles.visibility}
                  label=""
                  isPublic={updatedIsPublic}
                  whenPressed={updateVisibility}
                />
                <SubmitButton
                  whenPressed={deletePost}
                  buttonStyle={styles.deleteButton}
                  buttonTextStyle={styles.deleteText}>
                  Delete
                </SubmitButton>
              </View>
            ) : null}

            <View style={styles.rightColumn}>
              <View style={styles.quoteWrapper}>
                <Text style={[styles.paragraph, styles.quote]}>
                  {post.postText}
                </Text>
              </View>
              <View style={styles.dataWrapper}>
                <Text style={styles.userData}>
                  {' '}
                  {`${post.postDate}, ${post.postTime}`}{' '}
                </Text>
                <Text style={styles.userData}> {post.likeCount} likes </Text>
              </View>
            </View>
          </View>
        </View>
        <Text style={styles.message}>
          {' '}
          {!isLoading ? message : 'Updating Post...'}{' '}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 8,
    backgroundColor: 'hsl(203 100% 80%)',
  },
  header: {
    // marginVertical: 15,
    fontSize: 26,
    textAlign: 'center',
    color: 'hsl(203 60% 20%)',
  },
  userData: {
    fontSize: 16,
    textAlign: 'center',
    fontStyle: 'italic',
    color: 'hsl(203 20% 40%)',
    margin: 1,
  },
  dataWrapper: {
    padding: 2,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 15,
  },
  card: {
    backgroundColor: 'hsl(203 100% 90%)',
    margin: 15,
    borderRadius: 25,
    borderWidth: 2.5,
    borderColor: 'hsl(83 80% 45%)',
    shadowColor: 'hsl(203 70% 40%)',
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    padding: 10,
  },
  cardContent: {
    flexDirection: 'row',
    // height: '100%',
    minHeight: 180,
  },
  leftColumn: {
    flex: 1.5,
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  rightColumn: {
    flex: 2,
    justifyContent: 'space-evenly',
  },
  quoteWrapper: {
    justifyContent: 'center',
  },
  quote: {
    marginVertical: 8,
    fontSize: 17,
    fontStyle: 'italic',
    color: 'hsl(203 60% 20%)',
  },
  deleteButton: {
    margin: 0,
    color: 'hsl(120 85% 15%)',
    width: '100%',
    alignItems: 'center',
    padding: 4,
    borderWidth: 2,
    borderColor: 'hsl(83 80% 45%)',
    borderRadius: 15,
    backgroundColor: 'hsl(93 70% 85%)',
  },
  deleteText: {
    fontSize: 16,
  },
  visibility: {
    width: 100,
  },
  paragraph: {
    margin: 24,
    fontSize: 36,
    textAlign: 'center',
  },
  postNum: {
    fontSize: 30,
    textAlign: 'center',
    color: 'hsl(203 60% 20%)',
  },
  postIdTitle: {
    fontSize: 18,
    color: 'hsl(203 60% 20%)',
  },
  message: {
    fontStyle: 'italic',
    fontSize: 18,
    alignSelf: 'center',
  },
});
