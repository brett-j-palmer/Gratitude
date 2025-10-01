import {
  Text,
  View,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  Alert

} from 'react-native';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import Card from '../components/Card';
// import { posts } from '../data/posts.js';
import { auth, db } from '../firebase';
import { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import Spinner from '../components/Spinner';
import ProfileImagePicker from '../components/ProfileImagePicker';

export default function ProfileScreen({ navigation }) {

  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'public', title: 'Public' },
    { key: 'private', title: 'Private' },
  ]);
  const [followerCount, setFollowerCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);

  const currentUser = auth.currentUser;
  const email = currentUser['email'];
  const uid = currentUser['uid'];
  // const email = 'brett@brett.com'; /// TEST

  useEffect(() => {
    onValue(ref(db, 'posts'), (snapshot) => {
      setPosts(snapshot.val());
      setIsLoading(false);
    });

    onValue(ref(db, `users/${uid}/followers`), (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setFollowerCount(Object.keys(data).length);
      }
    });

    onValue(ref(db, `users/${uid}/following`), (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setFollowingCount(Object.keys(data).length);
      }
    });
  }, []);

  const postObjects = [];
  for (var postId in posts) {
    postObjects.push({ ...posts[postId], firebaseKey: postId });
  }
  postObjects.reverse();

  const userPosts = postObjects.filter((post) => post.author === email);
  const publicPosts = userPosts.filter((post) => post.isPublic);
  const privatePosts = userPosts.filter((post) => !post.isPublic);
  const postCount = userPosts.length;

  const renderPosts = (postList) => (
    <ScrollView style={styles.cardContainer}>
      {postList.map((post) => (
        <Card
          key={post.firebaseKey}
          navigation={navigation}
          post={post}
          viewingProfile={true}
        />
      ))}
    </ScrollView>
  );

  const renderScene = SceneMap({
    public: () => renderPosts(publicPosts),
    private: () => renderPosts(privatePosts),
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.profileHeader}>
        <ProfileImagePicker uid={uid} />
        <Text style={styles.username}> {email} </Text>
        {/*<Button title="Edit" />*/}
      </View>
      <Pressable onPress={() => {
              Alert.alert('Profile Stats coming soon!');
            }}>
      <View style={styles.profileHeader}>
        <Text style={styles.userData}> {followerCount} followers </Text>
        <Text style={styles.userData}> {followingCount} following </Text>
        <Text style={styles.userData}> {postCount} gratitudes </Text>
      </View>
      </Pressable>
      {!isLoading ? (
        <TabView
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          renderTabBar={(props) => (
            <TabBar
              {...props}
              renderLabel={({ route, focused }) => (
                <Text
                  style={[
                    styles.label,
                    { color: focused ? 'hsl(83 90% 80%)' : 'hsl(83 70% 95%)' },
                  ]}>
                  {route.title}
                </Text>
              )}
              indicatorStyle={{ backgroundColor: 'hsl(83 90% 80%)' }}
              style={{ backgroundColor: 'hsl(203 100% 80%)' }}
              activeColor="hsl(83 90% 80%)"
              inactiveColor="hsl(83 70% 95%)"
            />
          )}
        />
      ) : (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}> Loading Profile... </Text>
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
  username: {
    fontSize: 24,
    textAlign: 'center',
    color: 'hsl(203 60% 20%)',
    // flex: 1,
  },
  userData: {
    fontSize: 16,
    textAlign: 'center',
    textDecorationLine: 'underline',
    color: 'hsl(203 40% 20%)',
    flex: 1,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    padding: 14,
    backgroundColor: 'hsl(203 100% 80%)',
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
