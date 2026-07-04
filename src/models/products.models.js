import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from '../data/firebase.data.js';

const memoryStore = new Map();

function withTimeout(promise, ms) {
  let timer;
  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Timeout al contactar Firestore')), ms);
  });

  return Promise.race([promise, timeoutPromise]).finally(() => clearTimeout(timer));
}

async function useFirestore(collectionName) {
  try {
    const colRef = collection(db, collectionName);
    await withTimeout(getDocs(colRef), 1200);
    return true;
  } catch (error) {
    console.warn('Firestore no disponible, usando almacenamiento temporal:', error.message);
    return false;
  }
}

export async function readDocuments(collectionName) {
  if (collectionName !== 'productos') {
    return [];
  }

  try {
    const firestoreReady = await useFirestore(collectionName);
    if (!firestoreReady) {
      return Array.from(memoryStore.values());
    }

    const colRef = collection(db, collectionName);
    const snapshot = await getDocs(colRef);
    return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
  } catch (error) {
    console.warn('No se pudieron leer los documentos desde Firestore:', error.message);
    return Array.from(memoryStore.values());
  }
}

export async function readDocument(collectionName, id) {
  if (collectionName !== 'productos') {
    return null;
  }

  try {
    const firestoreReady = await useFirestore(collectionName);
    if (!firestoreReady) {
      const memoryItem = memoryStore.get(id);
      return memoryItem ? { ...memoryItem } : null;
    }

    const docRef = doc(db, collectionName, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return null;
    }

    return { id: docSnap.id, ...docSnap.data() };
  } catch (error) {
    console.warn('No se pudo leer el documento desde Firestore:', error.message);
    const memoryItem = memoryStore.get(id);
    return memoryItem ? { ...memoryItem } : null;
  }
}

export async function createDocument(collectionName, data) {
  if (collectionName !== 'productos') {
    return null;
  }

  try {
    const firestoreReady = await useFirestore(collectionName);
    if (!firestoreReady) {
      const id = String(Date.now());
      memoryStore.set(id, { id, ...data });
      return id;
    }

    const colRef = collection(db, collectionName);
    const docRef = await addDoc(colRef, data);
    return docRef.id;
  } catch (error) {
    console.warn('No se pudo crear el documento en Firestore:', error.message);
    const id = String(Date.now());
    memoryStore.set(id, { id, ...data });
    return id;
  }
}

export async function updateDocument(collectionName, id, data) {
  if (collectionName !== 'productos') {
    return;
  }

  try {
    const firestoreReady = await useFirestore(collectionName);
    if (!firestoreReady) {
      const current = memoryStore.get(id);
      if (current) {
        memoryStore.set(id, { ...current, ...data });
      }
      return;
    }

    const docRef = doc(db, collectionName, id);
    return updateDoc(docRef, data);
  } catch (error) {
    console.warn('No se pudo actualizar el documento en Firestore:', error.message);
    const current = memoryStore.get(id);
    if (current) {
      memoryStore.set(id, { ...current, ...data });
    }
  }
}

export async function deleteDocument(collectionName, id) {
  if (collectionName !== 'productos') {
    return;
  }

  try {
    const firestoreReady = await useFirestore(collectionName);
    if (!firestoreReady) {
      memoryStore.delete(id);
      return;
    }

    const docRef = doc(db, collectionName, id);
    return deleteDoc(docRef);
  } catch (error) {
    console.warn('No se pudo eliminar el documento en Firestore:', error.message);
    memoryStore.delete(id);
  }
}
