import firebase from "firebase/app";
import "firebase/firestore";
import "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB1pK64jkP5wagjYYXFNp4BFMKUJ7LhBdY",
  authDomain: "finance-tracker-373ed.firebaseapp.com",
  projectId: "finance-tracker-373ed",
  storageBucket: "finance-tracker-373ed.appspot.com",
  messagingSenderId: "6153517986",
  appId: "1:6153517986:web:ed8c273e76b0825d4550fb",
};

// init firebase
firebase.initializeApp(firebaseConfig);

// init service
const projectFirestore = firebase.firestore();
const projectAuth = firebase.auth();

// timestamp
const timestamp = firebase.firestore.Timestamp;

export { projectFirestore, projectAuth, timestamp };
