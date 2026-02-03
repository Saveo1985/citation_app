import {
    collection,
    doc,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    Timestamp
} from "firebase/firestore";
import { db } from "./firebase";
import { APP_ID } from "./constants";

// Helper to get the full path: apps/{APP_ID}/{subPath}
const getScopedRef = (subPath: string) => {
    return collection(db, "apps", APP_ID, subPath);
};

// 1. GENERIC GET ALL
export const fetchCollection = async (subPath: string) => {
    const querySnapshot = await getDocs(getScopedRef(subPath));
    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));
};

// 2. GENERIC ADD
export const addToCollection = async (subPath: string, data: any) => {
    const docRef = await addDoc(getScopedRef(subPath), {
        ...data,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
    });
    return docRef.id;
};

// 3. GENERIC UPDATE
export const updateDocument = async (subPath: string, docId: string, data: any) => {
    const docRef = doc(db, "apps", APP_ID, subPath, docId);
    await updateDoc(docRef, {
        ...data,
        updatedAt: Timestamp.now()
    });
};

// 4. GENERIC DELETE
export const deleteDocument = async (subPath: string, docId: string) => {
    const docRef = doc(db, "apps", APP_ID, subPath, docId);
    await deleteDoc(docRef);
};
