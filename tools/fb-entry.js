import { initializeApp } from 'firebase/app';
import * as A from 'firebase/auth';
import * as F from 'firebase/firestore';
const app = initializeApp({
  apiKey: 'AIzaSyDa286DAYuCnpRXXcgddNsWaXmsuTUSqZQ', // public web key; access is enforced by firestore.rules
  authDomain: 'career-compass-mh-26.firebaseapp.com',
  projectId: 'career-compass-mh-26',
  appId: '1:829074289283:web:4709df24cab1b5ccfca1b6',
});
window.fb = { ...A, ...F, auth: A.getAuth(app), db: F.getFirestore(app) };
