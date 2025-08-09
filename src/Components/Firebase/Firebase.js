
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDl0FTQwW0mOyuWf4UHtYRkXJK5204kIho",
  authDomain: "olx-clone-e3912.firebaseapp.com",
  projectId: "olx-clone-e3912",
  storageBucket: "olx-clone-e3912.firebasestorage.app",
  messagingSenderId: "3712431207",
  appId: "1:3712431207:web:96f188ffb1154e755910c2"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const storage = getStorage(app);
const fireStore = getFirestore(app);

const fetchFromFirestore = async () => {
    try {
      const productsCollection = collection(fireStore, 'products');
      const productSnapshot = await getDocs(productsCollection);
      const productList = productSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) 
      console.log("Fetched products from Firestore:", productList);
      return productList;
    } catch (error) {
      console.error("Error fetching products from Firestore:", error);
      return [];
    }
  };

  export {
    auth,
    provider,
    storage,
    fireStore,
    fetchFromFirestore
  }