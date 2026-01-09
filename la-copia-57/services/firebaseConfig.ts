
import { initializeApp } from 'firebase/app';
// Fix: Use the direct internal package @firebase/database to ensure modular exports like getDatabase are resolved correctly
import { getDatabase } from '@firebase/database';

const firebaseConfig = { 
  apiKey: 'AIzaSyBbGkqs9ngV1L-lTeFPXry8KeCtzoygmRM', 
  authDomain: 'nba-injuries-app.firebaseapp.com', 
  databaseURL: 'https://nba-injuries-app-default-rtdb.firebaseio.com', 
  projectId: 'nba-injuries-app', 
  storageBucket: 'nba-injuries-app.firebasestorage.app', 
  messagingSenderId: '753600403164', 
  appId: '1:753600403164:web:5c3967b23c16398163c619', 
  measurementId: 'G-P6CJ1CQRF6' 
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig); 
// Initialize Realtime Database with the modular SDK instance
export const db = getDatabase(app);
