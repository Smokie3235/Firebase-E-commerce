
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB6_o6_5BEa7sc8wgSUOAOv5j9t14Vnn10",
  authDomain: "product-project-80662.firebaseapp.com",
  projectId: "product-project-80662",
  storageBucket: "product-project-80662.firebasestorage.app",
  messagingSenderId: "200840652745",
  appId: "1:200840652745:web:99b603372da5f612caaa18"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db};



