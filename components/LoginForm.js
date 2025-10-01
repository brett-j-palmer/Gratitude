import { Text, TextInput, View, StyleSheet } from 'react-native';
import SubmitButton from './SubmitButton';
import Input from './Input';
import React, { useState } from 'react';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { ref, set } from 'firebase/database';

const LoginForm = (props) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const logInUser = () => {
    props.showLoading();
    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        props.acceptReturningUser(email);
        props.hideLoading();
      })
      .catch(() => {
        createUserWithEmailAndPassword(auth, email, password)
          .then((userCredential) => {
            const uid = userCredential.user.uid;
            set(ref(db, `users/${uid}`), {
              uid: uid,
              email: email,
              profilePicture: 'https://cdn-icons-png.flaticon.com/512/7093/7093729.png',
            });
            props.acceptNewUser(email);
            props.hideLoading();
          })
          .catch(() => {
            props.rejectUser();
            signOut(auth);
            props.hideLoading();
          });
      });
  };

  return (
    <View style={styles.container}>
      <Input
        label="Username:"
        placeholder="user@example.com"
        value={email}
        onChangeText={(email) => setEmail(email)}
      />
      <Input
        label="Password:"
        placeholder="********"
        value={password}
        onChangeText={(password) => setPassword(password)}
        secureTextEntry={true}
      />
      <SubmitButton
        whenPressed={logInUser}
        buttonStyle={styles.button}
        buttonTextStyle={styles.buttonText}>
        Sign In
      </SubmitButton>
    </View>
  );
};
export default LoginForm;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 20,
    width: '85%',
  },
  button: {
    width: 175,
    backgroundColor: 'hsl(93 70% 85%)'
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'hsl(203 60% 20%)',
  },
});
