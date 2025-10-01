# Gratitude App

A mobile app built with **React Native** and **Expo** that helps users log and share their daily gratitudes. Users can create public or private posts, view feeds, and interact with profiles. The app also integrates with **Firebase** for authentication and data storage.

## Features

- **User Authentication:** Sign up, log in, and persist user sessions using Firebase Auth.
- **Post Feed:** View public posts from all users in a global feed.
- **Profile Management:** View your profile, follower/following counts, and private posts.
- **Add Gratitudes:** Create public or private posts to share your gratitude.
- **Responsive UI:** Tabs for easy navigation between Feed, Create Post, and Profile screens.
- **Image Uploads:** Users can upload profile pictures and images in posts.
- **Loading Indicators:** Spinner displays while fetching data from Firebase.

Setup:
- Install dependencies: `npm install`
- Add your Firebase config to `firebaseConfig.local.js` (ignored by git)
- Start: `npm run start`
