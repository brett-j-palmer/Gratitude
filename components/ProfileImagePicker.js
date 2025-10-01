import { useState, useEffect } from 'react';
import { TouchableOpacity, Image, View, StyleSheet, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { db } from '../firebase';
import { ref, get, set } from 'firebase/database';
import Spinner from './Spinner';

// app initialized in firebase.js

const imgbb_api_key = 'acae623e7b11c27c8823565a89a19a25';

export default function ProfileImagePicker(props) {
  const [image, setImage] = useState(
    'https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png'
  );
  const [isLoading, setIsLoading] = useState(true);
  const uid = props.uid;
  useEffect(() => {
    get(ref(db, `users/${uid}/profilePicture`)).then((snapshot) => {
      const url = snapshot.val();
      console.log(url);
      if (url) setImage(url);
    });
    setIsLoading(false);
  }, []);

  const uploadToImgbb = async (base64) => {
    const body = new FormData();
    body.append('image', base64);

    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${imgbb_api_key}`,
      {
        method: 'POST',
        body,
      }
    );

    const data = await res.json();
    if (!data.success) throw new Error(data.error?.message || 'Upload failed');
    return data.data.url;
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
      base64: true,
    });

    if (result.canceled) return;

    setIsLoading(true);
    try {
      const base64 = result.assets[0].base64;
      const uploadedUrl = await uploadToImgbb(base64);
      setImage(uploadedUrl);

      await set(ref(db, `users/${uid}/profilePicture`), uploadedUrl);
      setIsLoading(false);
    } catch (error) {
      Alert.alert('Upload failed', error.message);
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={pickImage} disabled={isLoading}>
        {isLoading ? (
          <Spinner />
        ) : (
          image && <Image source={{ uri: image }} style={styles.image} />
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 75,
    height: 75,
    borderRadius: 75,
    borderWidth: 4,
    borderColor: 'hsl(83 80% 45%)',
  },
});
