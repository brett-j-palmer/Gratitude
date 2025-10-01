import { Text, View, Image, StyleSheet, Pressable, Alert } from 'react-native';
import InfoButton from './InfoButton';
import SubmitButton from './SubmitButton';
import { auth, db } from '../firebase';
import { useState, useEffect } from 'react';
import { ref, get, push, remove } from 'firebase/database';

const Card = ({ post, navigation, viewingProfile = false }) => {
  const currentUserId = auth.currentUser?.uid;
  const authorId = post.authorId;
  const [isFollowing, setIsFollowing] = useState(post.isFollowing);

  /* AI Citation: I had orignally wrote followUser myself, but was struggling to remove followers in fiirebase. I asked ChatGPT to help me add this feature, and it made the function cleaner in the process */
  const followUser = () => {
    get(ref(db, `users/${currentUserId}/following`)).then((followingData) => {
      const followingObject = followingData.val() || {};
      const alreadyFollowing = Object.values(followingObject).includes(authorId);

        if (alreadyFollowing) {
          // Find and remove manually
          const followingRef = ref(db, `users/${currentUserId}/following`);
          const followersRef = ref(db, `users/${authorId}/followers`);

          // Simpler: fetch and remove matching children
          get(followingRef).then((snapshot) => {
            snapshot.forEach((childSnapshot) => {
              if (childSnapshot.val() === authorId) {
                remove(childSnapshot.ref);
              }
            });
          });

          get(followersRef).then((snapshot) => {
            snapshot.forEach((childSnapshot) => {
              if (childSnapshot.val() === currentUserId) {
                remove(childSnapshot.ref);
              }
            });
          });

          setIsFollowing(false);
        } else {
          // Follow
          push(ref(db, `users/${currentUserId}/following`), authorId).catch((error) => {
            Alert.alert(`Error following user ${post.author}: ${error}`);
            return;
          });

          push(ref(db, `users/${authorId}/followers`), currentUserId)
            .then(() => {
              setIsFollowing(true);
            })
            .catch((error) => {
              Alert.alert(`Error following user ${post.author}: ${error}`);
            });
        }
      });
  };

  return (
    <View style={styles.card}>
      {(viewingProfile && currentUserId === authorId)? (
        <InfoButton navigation={navigation} post={post} />
      ) : null}
      <View style={styles.cardContent}>
        {!viewingProfile ? (
          <View style={styles.authorContainer}>
            <Pressable
              onPress={() => {
                if (post.authorId === currentUserId) {
                  navigation.navigate('Profile');
                } else {
                  navigation.navigate('Other Profile', {
                    authorId: post.authorId,
                    authorEmail: post.author,
                  });
                }
              }}>
              <Image
                source={{ uri: post.profilePicture }}
                style={styles.logo}
              />
            </Pressable>

            {authorId != currentUserId ? (
              <SubmitButton
                whenPressed={followUser}
                buttonStyle={styles.followButton}>
                {isFollowing ? 'Following' : 'Follow'}
              </SubmitButton>
            ) : null}
          </View>
        ) : null}

        <View style={styles.quoteContainer}>
          {!viewingProfile ? (
            <Text style={styles.username}>{post.author} likes:</Text>
          ) : null}

          <View style={styles.quoteWrapper}>
            <Text style={[styles.paragraph, styles.quote]}>
              {post.postText}
            </Text>
          </View>
          <Pressable
            onPress={() => {
              Alert.alert('Post Interactions coming soon!');
            }}>
            <View style={styles.interactionContainer}>
              <Image
                style={styles.interactionItem}
                source={{
                  uri: 'https://i.ibb.co/jPhr8mnX/heart.png',
                }}
              />
              <Image
                style={styles.interactionItem}
                source={{
                  uri: 'https://i.ibb.co/9mZv76SN/bookmark.png',
                }}
              />
              <Image
                style={styles.interactionItem}
                source={{
                  uri: 'https://i.ibb.co/Qjp81yTP/repost.png',
                }}
              />
            </View>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default Card;

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'hsl(203 100% 90%)',
    margin: 15,
    borderRadius: 25,
    borderWidth: 2.5,
    borderColor: 'hsl(83 80% 45%)',
    // maxHeight: 300,
    // flex: 0,
    // height: 180,
    shadowColor: 'hsl(203 70% 40%)',
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    paddingVertical: 15,
    paddingHorizontal: 5,
  },
  cardContent: {
    flexDirection: 'row',
    minHeight: 130,
  },
  logo: {
    height: 60,
    width: 60,
    borderRadius: 60,
  },
  authorContainer: {
    flex: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    // backgroundColor:"red"
  },
  quoteContainer: {
    flex: 3,
    justifyContent: 'space-between',
  },
  quoteWrapper: {
    justifyContent: 'center',
    // backgroundColor: "red",
    flex: 2,
  },
  quote: {
    margin: 10,
    fontSize: 17,
    fontStyle: 'italic',
    color: 'hsl(120 50% 10%)',
  },
  interactionContainer: {
    flex: 1,
    maxHeight: 40,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    // backgroundColor: "orange"
  },
  interactionItem: {
    height: 40,
    width: 40,
  },
  followButton: {
    margin: 0,
    color: 'hsl(120 85% 15%)',
    width: '75%',
    alignItems: 'center',
    padding: 5,
    borderWidth: 2,
    borderColor: 'hsl(83 80% 45%)',
    borderRadius: 15,
    // backgroundColor: 'hsl(93 70% 85%)'
  },
  paragraph: {
    margin: 24,
    fontSize: 36,
    textAlign: 'center',
  },
  username: {
    fontSize: 13,
    alignSelf: 'center',
  },
});
