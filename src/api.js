// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, query, where, limit } from "firebase/firestore/lite";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    s: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)
const vansCollectionRef = collection(db, "vans");

export default async function getVans() {
    try {
        const querySnapshot = await getDocs(vansCollectionRef);  
            
        const vansData = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        
        return vansData;
    } catch (error) {
        console.error("Error getting data :", error);
        return [];
    }
}

export async function getVanById(id) {
    const vansQuery = query(
        vansCollectionRef,
        where("id", "==", id),
        limit(1) 
    );

    const vansSnapshot = await getDocs(vansQuery);
    
    if (vansSnapshot.empty) {
        throw new Error(`Van with id="${id}" not found`);
    }

    const vanDoc = vansSnapshot.docs[0];
    
    return {
        id: vanDoc.id ,
        ...vanDoc.data()
    }
}

export async function getHostVansByHostId() {
    const vansQuery = query(
        vansCollectionRef,
        where("hostId", "==", "123") 
    );

    const vansSnapshot = await getDocs(vansQuery);

    if (vansSnapshot.empty) {
        throw new Error(`Van with id="${id}" not found`);
    }

    const vanDoc = vansSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));
    
    return vanDoc
}


export async function loginUser(email, password) {
    const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!data.user) throw new Error(data.message);

    return data;
}