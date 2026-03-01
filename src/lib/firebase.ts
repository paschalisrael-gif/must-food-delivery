import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

// Firebase configuration yako - uliyopewa na Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBz4J7bbALgrdLjQDbYEtkxb1_tFpoZVDg",
  authDomain: "must-food--delivery.firebaseapp.com",
  projectId: "must-food--delivery",
  storageBucket: "must-food--delivery.firebasestorage.app",
  messagingSenderId: "1065190927289",
  appId: "1:1065190927289:web:65b9d56814bd72a7f82468",
  measurementId: "G-QW4FKRRR93"
};

// Initialize Firebase (huu ndio msimbo sahihi)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const db = getFirestore(app);

// Analytics inahitaji kuwa browser, hivyo tunaangalia kama window ipo
let analytics = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { app, auth, db, analytics };