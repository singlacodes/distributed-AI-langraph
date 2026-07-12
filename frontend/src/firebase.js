import { initializeApp } from "firebase/app";
import { getAuth, GithubAuthProvider, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "microservice-ai-langraph.firebaseapp.com",
  projectId: "microservice-ai-langraph",
  storageBucket: "microservice-ai-langraph.firebasestorage.app",
  messagingSenderId: "143175601014",
  appId: "1:143175601014:web:2dcef46712f32449e74857"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();