import {
  Text,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Alert,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import SubmitButton from '../components/SubmitButton';
import { useState } from 'react';
import LoginForm from '../components/LoginForm';
import Spinner from '../components/Spinner';

export default function WelcomeScreen({ navigation }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [accountName, setAccountName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const showLoading = () => setIsLoading(true);
  const hideLoading = () => setIsLoading(false);

  const acceptReturningUser = (email) => {
    setIsLoggedIn(true);
    setAccountName(email);
    Alert.alert(`Welcome Back, ${email}!`);
  };

  const acceptNewUser = (email) => {
    setIsLoggedIn(true);
    setAccountName(email);
    Alert.alert(`Welcome to Gratitude, ${email}!`);
  };

  const rejectUser = () => {
    setIsLoggedIn(false);
    Alert.alert(`Sorry, those credentials are incorrect.`);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {!isLoading ? (
          !isLoggedIn ? (
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={styles.container}>
              <Text style={styles.header}>Gratitude App!</Text>
              <LoginForm
                acceptReturningUser={acceptReturningUser}
                acceptNewUser={acceptNewUser}
                rejectUser={rejectUser}
                showLoading={showLoading}
                hideLoading={hideLoading}
              />
            </KeyboardAvoidingView>
          ) : (
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={styles.container}>
              <Text style={[styles.header, styles.welcome]}>
                Welcome, {accountName}!
              </Text>
              <SubmitButton
                whenPressed={() => navigation.navigate('Home')}
                buttonStyle={styles.button}
                buttonTextStyle={styles.buttonText}>
                Go to Feed
              </SubmitButton>
            </KeyboardAvoidingView>
          )
        ) : (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading...</Text>
            <Spinner />
          </View>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'hsl(203 100% 80%)',
    padding: 12,
    gap: 40,
  },
  header: {
    fontWeight: 'bold',
    textShadowColor: 'hsl(203 100% 80%)',
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 8,
    color: 'hsl(203 60% 15%)',
    fontSize: 36,
    textAlign: 'center',
  },
  welcome: {
    paddingHorizontal: 10,
  },
  button: {
    width: 175,
    backgroundColor: 'hsl(93 70% 85%)',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'hsl(203 60% 20%)',
  },
  loadingText: {
    fontSize: 36,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
