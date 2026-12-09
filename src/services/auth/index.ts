import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updateProfile, type User } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
export async function register(name: string,email: string,password: string) { if(!auth||!db) throw new Error('Firebase não configurado. Preencha as variáveis EXPO_PUBLIC_FIREBASE no arquivo .env.'); const c=await createUserWithEmailAndPassword(auth,email,password); await updateProfile(c.user,{displayName:name}); await setDoc(doc(db,'users',c.user.uid),{uid:c.user.uid,name,email,photoURL:null,selectedPetId:null,createdAt:serverTimestamp(),updatedAt:serverTimestamp()}); return c.user; }
export async function login(email:string,password:string) { if(!auth) throw new Error('Firebase não configurado.'); return (await signInWithEmailAndPassword(auth,email,password)).user; }
export async function resetPassword(email:string) { if(!auth) throw new Error('Firebase não configurado.'); return sendPasswordResetEmail(auth,email); }
export async function logout() { if(auth) await signOut(auth); }
export type AuthUser = User;
