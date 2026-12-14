import { createApp } from 'vue'
import App from './App.vue'

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDs566sYvF1u9EB_yEacvv0p_QQL9VYDes",
  authDomain: "memo-app-8c9ec.firebaseapp.com",
  databaseURL: "https://memo-app-8c9ec-default-rtdb.firebaseio.com",
  projectId: "memo-app-8c9ec",
  storageBucket: "memo-app-8c9ec.firebasestorage.app",
  messagingSenderId: "592461888967",
  appId: "1:592461888967:web:c13aa218c813ac91acede2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);

createApp(App).mount("#app");