import {
  Text,
  View,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import Card from '../components/Card';
import React, { useEffect, useState } from 'react';
import { auth, db } from '../firebase';
import {
  ref,
  query,
  orderByChild,
  equalTo,
  limitToLast,
  onValue,
  get,
} from 'firebase/database';
import { posts } from '../data/posts.js';
import Spinner from '../components/Spinner';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';

export default function FeedScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'global', title: 'Global' },
    { key: 'following', title: 'Following' },
  ]);
  const [globalPosts, setGlobalPosts] = useState([]);
  const [followingPosts, setFollowingPosts] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const postsQuery = query(ref(db, 'posts'), orderByChild('isPublic'), equalTo(true));

    const unsubscribe = onValue(postsQuery, () => {
      refreshPosts();
    });

    return () => unsubscribe();
  }, []);

  const refreshPosts = async () => {
    console.log('refreshing');
    const currentUserId = auth.currentUser?.uid;

    const postsQuery = query(
      ref(db, 'posts'),
      orderByChild('isPublic'),
      equalTo(true),
      limitToLast(20)
    );

    const postSnapshot = await get(postsQuery);
    const posts = postSnapshot.val() || {};
    const postList = [];
    for (let postId in posts) {
      postList.push(posts[postId]);
    }
    postList.reverse();
    const followingSnapshot = await get(ref(db, `users/${currentUserId}/following`));

    const followingObject = followingSnapshot.val();
    followingList = [];
    if (followingObject) {
      followingList = Object.values(followingObject);
    }

    const completePosts = [];
    for (const post of postList) {
      const profileSnapshot = await get(ref(db, `users/${post.authorId}/profilePicture`));

      const profilePicture =
        profileSnapshot.val() ||
        'https://brett-j-palmer.com/nmd445/js-build-cards/profile.jpg';

      completePosts.push({
        ...post,
        profilePicture: profilePicture,
        isFollowing: followingList.includes(post.authorId),
      });
    }

    const globalPostObjects = completePosts;
    const followingPostObjects = completePosts.filter(
      (post) => post.isFollowing
    );

    setGlobalPosts(globalPostObjects);
    setFollowingPosts(followingPostObjects);
    setIsLoading(false);
  };

  const renderPosts = (postList) => {
    if (isLoading) {
      return (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}> Loading Posts... </Text>
          <Spinner />
        </View>
      );
    } else {
      return postList.map((post) => (
        <Card post={post} navigation={navigation} refreshPosts={refreshPosts} />
      ));
    }
  };

  const renderScene = SceneMap({
    global: () => (
      <ScrollView
        style={styles.cardContainer}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={async () => {
              setIsRefreshing(true);
              await refreshPosts();
              setIsRefreshing(false);
            }}
            tintColor="hsl(83 80% 45%)"
          />
        }>
        {renderPosts(globalPosts)}
      </ScrollView>
    ),
    following: () => (
      <ScrollView
        style={styles.cardContainer}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={async () => {
              setIsRefreshing(true);
              await refreshPosts();
              setIsRefreshing(false);
            }}
            tintColor="hsl(83 80% 45%)"
          />
        }>
        {renderPosts(followingPosts)}
      </ScrollView>
    ),
  });

  return (
    <SafeAreaView style={styles.container}>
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
                    {
                      color: focused ? 'hsl(83 90% 80%)' : 'hsl(83 70% 95%)',
                    },
                  ]}>
                  {route.title}
                </Text>
              )}
              indicatorStyle={{ backgroundColor: 'hsl(83 90% 80%)' }}
              style={{ backgroundColor: 'hsl(203 100% 80%)' }}
            />
          )}
        />
      ) : (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}> Loading Posts... </Text>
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
    padding: 12,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'space-evenly',
    backgroundColor: 'hsl(203 100% 80%)',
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
    shadowColor: 'hsl(203 70% 2%)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 1.5,
  },
});
