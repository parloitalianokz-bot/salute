import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import {
  getDatabase,
  ref,
  get,
  set,
  onValue
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js';

const firebaseConfig = {
  apiKey: "AIzaSyAU51w-zyh6C99jR83E7dh72ACSE4zYjHo",
  authDomain: "salute-sync-84498.firebaseapp.com",
  databaseURL: "https://salute-sync-84498-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "salute-sync-84498",
  storageBucket: "salute-sync-84498.firebasestorage.app",
  messagingSenderId: "1080730811219",
  appId: "1:1080730811219:web:54e1786cc7495023f87fa6"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

export function watchAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

export function loginEmail(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export function registerEmail(email, password) {
  return createUserWithEmailAndPassword(auth, email, password);
}

export function logout() {
  return signOut(auth);
}

function userModuleRef(moduleName) {
  const user = auth.currentUser;
  if (!user) throw new Error('Utente non autenticato');
  return ref(db, `users/${user.uid}/${moduleName}`);
}

export async function pullModule(moduleName, fallback = []) {
  const snap = await get(userModuleRef(moduleName));
  return snap.exists() ? snap.val() : fallback;
}

export async function pushModule(moduleName, data) {
  await set(userModuleRef(moduleName), data);
}

export function subscribeModule(moduleName, onData) {
  const r = userModuleRef(moduleName);
  return onValue(r, (snap) => {
    onData(snap.exists() ? snap.val() : null);
  });
}
