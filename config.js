// Configuration Firebase pour le Réveillon 90
const firebaseConfig = {
  apiKey: "AIzaSyDV6eiDP_V4nfua2El1tegAFHjt_GMpbnU",
  authDomain: "reveillon90.firebaseapp.com",
  databaseURL: "https://reveillon90-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "reveillon90",
  storageBucket: "reveillon90.firebasestorage.app",
  messagingSenderId: "528963774163",
  appId: "1:528963774163:web:725517a457e81638a29626"
};

// Initialisation de Firebase et de la base de données en temps réel
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
