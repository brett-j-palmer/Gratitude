import {
  Text,
  View,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Alert,
} from 'react-native';
import SubmitButton from '../components/SubmitButton';
import { useState } from 'react';
import { auth, db } from '../firebase';
import { ref, query, orderByChild, limitToLast, get, push } from 'firebase/database';
import Spinner from '../components/Spinner';
import LongInput from '../components/LongInput';
import OptionBar from '../components/OptionBar';
//import firebase from 'firebase';

export default function AddPostScreen({ navigation }) {

  const [postText, setPostText] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('What will you share?');
  // const [postNum, setPostId] = useState(0);

  const showLoading = () => {
    setIsLoading(true);
  };
  const hideLoading = () => {
    setIsLoading(false);
  };

  const addRecord = () => {
    const now = new Date();
    const postTime = now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    });
    const postDate = now.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    });

    setIsLoading(true);

    let postNum = 1;

    const recentQuery = query(ref(db, 'posts'), orderByChild('postNum'), limitToLast(1));
    get(recentQuery).then((snapshot) => {
      const recentPostJSON = snapshot.val();
      if (recentPostJSON) {
        for (var recentPost in recentPostJSON) {
          postNum = recentPostJSON[recentPost].postNum + 1;
        }
      }
      console.log('new Post:' + postNum);

      const currentUser = auth.currentUser;
      const email = currentUser['email'];
      const authorId = currentUser['uid'];

      push(ref(db, 'posts'), {
        postText,
        isPublic,
        likeCount: 0,
        postTime,
        postDate,
        postNum,
        author: email,
        authorId,
        profilePicture:
          'https://brett-j-palmer.com/nmd445/js-build-cards/profile.jpg', //Update later!
      })
        .then((newPostRef) => {
          push(ref(db, `users/${authorId}/posts`), newPostRef.key);

          if (isPublic) {
            setMessage('Gratitude Posted!');
          } else {
            setMessage('Private Gratitude Saved!');
          }
          setIsLoading(false);
          setPostText('');
        })
        .catch((error) => {
          setMessage(`There was an error publishing your post: ${error}`);
          setIsLoading(false);
        });
    });
  };

  const updateVisibility = (publicity) => {
    setIsPublic(publicity);
  };

  return (
    <SafeAreaView style={styles.flex}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}>
        <View style={styles.postContainer}>
          <Text style={styles.header}>Write A Gratitude</Text>
          <View style={styles.inputContainer}>
            <LongInput
              label= {`"I really like..."`}
              placeholder="Posting on Gratitude!"
              style={styles.input}
              value={postText}
              onChangeText={(postText) => setPostText(postText)}
            />
            <OptionBar
              style={styles.visibility}
              label="Visibility:"
              // placeholder="user@example.com"
              isPublic={isPublic}
              whenPressed={updateVisibility}
            />
          </View>
          {!isLoading ? (
            <SubmitButton
              whenPressed={addRecord}
              buttonStyle={styles.button}
              buttonTextStyle={styles.buttonText}>
              Add Post
            </SubmitButton>
          ) : (
            <Spinner />
          )}
        </View>
        <Text style={styles.message}> {message} </Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'hsl(203 100% 80%)',
    padding: 12,
    gap: 30,
    flex: 1,
    justifyContent: 'center',
  },
  postContainer: {
    marginHorizontal: 10,
    paddingVertical: 30,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: 'hsl(83 80% 45%)',
    backgroundColor: 'hsl(203 100% 90%)',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 30,
  },
  inputContainer: {
    gap: 30,
    width: '80%',
    // backgroundColor: 'orange',
    // alignItems: "center",
  },
  flex: { flex: 1 },
  header: {
    fontWeight: 'bold',
    color: 'hsl(203 60% 20%)',
    fontSize: 32,
  },
  button: {
    width: '50%',
    backgroundColor: 'hsl(93 70% 85%)',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'hsl(203 60% 20%)',
  },
  message: {
    fontStyle: 'italic',
    fontSize: 18,
    alignSelf: 'center',
  },
});
