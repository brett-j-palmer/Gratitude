import {
  Text,
  View,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  Pressable,
  Alert,
} from 'react-native';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import Card from '../components/Card';
// import { posts } from '../data/posts.js';
import { auth, db } from '../firebase';
import { useEffect, useState } from 'react';
import { ref, onValue, get } from 'firebase/database';
import Spinner from '../components/Spinner';
import ProfileImagePicker from '../components/ProfileImagePicker';
import SubmitButton from '../components/SubmitButton';

export default function OtherProfileScreen({ route, navigation }) {
  const authorId = route.params.authorId;
  const authorEmail = route.params.authorEmail;
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'public', title: 'Public' },
    { key: 'private', title: 'Private' },
  ]);
  const [followerCount, setFollowerCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);
  const [isFollowing, setIsFollowing] = useState(false);
  const [profilePictureUrl, setProfilePictureUrl] = useState(null);

  const currentUser = auth.currentUser;
  const currentUserEmail = currentUser?.['email'];
  const currentUserId = currentUser?.['uid'];
  // const currentUserEmail = 'brett@brett.com'; /// TEST

  useEffect(() => {
    onValue(ref(db, 'posts'), (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const postArray = Object.entries(data).map(([key, value]) => ({
          ...value,
          firebaseKey: key,
        }));
        const publicPosts = postArray.filter(
          (post) => post.author === authorEmail && post.isPublic
        );
        setPosts(publicPosts.reverse());
      }
      setIsLoading(false);
    });

    onValue(ref(db, `users/${authorId}/followers`), (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setFollowerCount(Object.keys(data).length);
        setIsFollowing(Object.values(data).includes(currentUserId));
      }
    });

    onValue(ref(db, `users/${authorId}/following`), (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setFollowingCount(Object.keys(data).length);
      }
    });

    get(ref(db, `users/${authorId}/profilePicture`)).then((snapshot) => {
      const url = snapshot.val();
      if (url) {
        setProfilePictureUrl(url);
      } else {
        setProfilePictureUrl(
          'https://brett-j-palmer.com/nmd445/js-build-cards/profile.jpg'
        );
      }
    });
  }, []);

  /* AI Citation: I had orignally wrote followUser myself, but was struggling to remove followers in fiirebase. I asked ChatGPT to help me add this feature, and it made the function cleaner in the process */
  const followUser = () => {
    firebase
      .database()
      .ref(`users/${currentUserId}/following`)
      .once('value')
      .then((followingData) => {
        const followingObject = followingData.val() || {};
        const alreadyFollowing =
          Object.values(followingObject).includes(authorId);

        if (alreadyFollowing) {
          // Unfollow
          const followingRef = firebase
            .database()
            .ref(`users/${currentUserId}/following`);
          const followersRef = firebase
            .database()
            .ref(`users/${authorId}/followers`);

          followingRef.once('value').then((snapshot) => {
            snapshot.forEach((childSnapshot) => {
              if (childSnapshot.val() === authorId) {
                childSnapshot.ref.remove();
              }
            });
          });

          followersRef.once('value').then((snapshot) => {
            snapshot.forEach((childSnapshot) => {
              if (childSnapshot.val() === currentUserId) {
                childSnapshot.ref.remove();
              }
            });
          });

          setIsFollowing(false);
          setFollowerCount(followerCount-1);
        } else {
          // Follow
          firebase
            .database()
            .ref(`users/${currentUserId}/following`)
            .push(authorId)
            .catch((error) => {
              Alert.alert(`Error following user ${authorEmail}: ${error}`);
              return;
            });

          firebase
            .database()
            .ref(`users/${authorId}/followers`)
            .push(currentUserId)
            .then(() => {
              setIsFollowing(true);
            })
            .catch((error) => {
              Alert.alert(`Error following user ${authorEmail}: ${error}`);
            });
        }
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.profileHeader}>
        {/*<ProfileImagePicker uid={uid} />*/}
        <Image
          source={{ uri: profilePictureUrl }}
          style={styles.profileImage}
        />
        <Text style={styles.username}>{authorEmail}</Text>
      </View>

      <Pressable
        onPress={() => {
          Alert.alert('Profile Stats coming soon!');
        }}>
        <View style={styles.profileStats}>
          <Text style={styles.userData}>{followerCount} followers</Text>
          <Text style={styles.userData}>{followingCount} following</Text>
          <SubmitButton
            whenPressed={followUser}
            buttonStyle={styles.followButton}>
            {isFollowing ? 'Following' : 'Follow'}
          </SubmitButton>
        </View>
      </Pressable>

      {!isLoading ? (
        <ScrollView style={styles.cardContainer}>
          {posts.map((post) => (
            <Card
              key={post.firebaseKey}
              navigation={navigation}
              post={post}
              viewingProfile={true}
            />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading Profile...</Text>
          <Spinner />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    backgroundColor: 'hsl(203 100% 70%)',
    padding: 8,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    padding: 14,
    backgroundColor: 'hsl(203 100% 80%)',
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 60,
  },
  username: {
    fontSize: 20,
    textAlign: 'center',
    color: 'hsl(203 60% 20%)',
    marginHorizontal: 10,
  },
  followButton: {
    margin: 0,
    color: 'hsl(120 85% 15%)',
    alignItems: 'center',
    padding: 5,
    borderWidth: 2,
    borderColor: 'hsl(83 80% 45%)',
    borderRadius: 15,
    backgroundColor: 'hsl(93 70% 85%)',
    width: 100,
  },
  followButtonText: {
    fontSize: 16,
    color: 'hsl(203 30% 20%)',
    fontWeight: 'bold',
  },
  profileStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    padding: 14,
    backgroundColor: 'hsl(203 100% 80%)',
  },
  userData: {
    fontSize: 16,
    textAlign: 'center',
    textDecorationLine: 'underline',
    color: 'hsl(203 40% 20%)',
    flex: 1,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    backgroundColor: 'hsl(203 100% 80%)',
    padding: 4,
  },
  loadingText: {
    fontSize: 25,
    fontStyle: 'italic',
    alignSelf: 'center',
  },
  loadingContainer: {
    gap: 40,
    backgroundColor: 'hsl(203 100% 80%)',
    flex: 1,
    justifyContent: 'center',
  },
  label: {
    fontSize: 20,
    fontWeight: 'bold',
    margin: 8,
    shadowColor: 'hsl(203 70% 5%)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 1.5,
  },
});
