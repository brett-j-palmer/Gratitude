import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import FeedScreen from './screens/FeedScreen';
import ProfileScreen from './screens/ProfileScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import PostDetailScreen from './screens/PostDetailScreen';
import OtherProfileScreen from './screens/OtherProfileScreen';
import AddPostScreen from './screens/AddPostScreen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Image, StyleSheet } from 'react-native';

export default function App() {
  const Tabs = createBottomTabNavigator();

  const Stack = createStackNavigator();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            /*headerShown: false*/ headerStyle: {
              backgroundColor: 'hsl(203 100% 70%)',
            },
            headerTitleStyle: {
              fontWeight: 'bold',
              color: 'hsl(83 80% 75%)',
              fontSize: 20,
            },
            headerBackTitleStyle: {
              color: 'hsl(83 80% 75%)',
            },
            headerTintColor: 'hsl(83 80% 75%)',
          }}
          initialRouteName="Welcome">
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Post Details" component={PostDetailScreen} />
          <Stack.Screen name="Other Profile" options={{ title: 'Profile' }} component={OtherProfileScreen} />
          <Stack.Screen name="Home">
            {() => (
              <Tabs.Navigator
                screenOptions={{
                  headerShown: false,
                  tabBarStyle: { backgroundColor: 'hsl(203 100% 70%)', height: 90, justifyContent:'center'},
                  tabBarActiveTintColor: 'hsl(83 80% 75%)',
                  tabBarInactiveTintColor: 'hsl(83 30% 40%)',
                  // tabBarIconStyle: { display: 'none' },
                  tabBarLabelStyle: {
                    // fontSize: 20,
                    // fontWeight: 'bold',
                    // padding: 5,
                    display: 'none'
                  },
                  headerStyle: {
                    backgroundColor: 'hsl(203 100% 70%)',
                  },
                  headerTitleStyle: {
                    fontWeight: 'bold',
                    color: 'hsl(83 80% 75%)',
                    fontSize: 20,
                  },
                }}
                initialRouteName="Feed">
                <Tabs.Screen
                  name="Feed"
                  component={FeedScreen}
                  options={{
                    title: 'Feed',
                    tabBarIcon: ({ size, focused, color }) => {
                      return (
                        <Image
                          style={[
                            styles.tabIcon,
                            {
                              tintColor: focused
                                ? 'hsl(83 80% 75%)'
                                : 'hsl(83 30% 40%)',
                            },
                          ]}
                          source={{
                            uri: 'https://i.ibb.co/d4pMSFsF/home2.png',
                          }}
                        />
                      );
                    },
                  }}
                />
                <Tabs.Screen
                  name="Create"
                  component={AddPostScreen}
                  options={{
                    title: 'Create',
                    tabBarIcon: ({focused}) => {
                      return (
                        <Image
                          style={[
                            styles.tabIcon,
                            {
                              tintColor: focused
                                ? 'hsl(83 80% 75%)'
                                : 'hsl(83 30% 40%)',
                            },
                          ]}
                          source={{
                            uri: 'https://i.ibb.co/8n8JvzT7/post2.png',
                          }}
                        />
                      );
                    },
                  }}
                />
                <Tabs.Screen
                  name="Profile"
                  component={ProfileScreen}
                  options={{
                    title: 'Your Profile',
                    tabBarIcon: ({focused}) => {
                      return (
                        <Image
                          style={[
                            styles.tabIcon,
                            {
                              tintColor: focused
                                ? 'hsl(83 80% 75%)'
                                : 'hsl(83 30% 40%)',
                            },
                          ]}
                          source={{
                            uri: 'https://i.ibb.co/mV2TdtxY/profile2.png',
                          }}
                        />
                      );
                    },
                  }}
                />
              </Tabs.Navigator>
            )}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  tabIcon: {
    width: 40,
    height: 40,
    // resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: 45
    // flex: 1
  },
});
