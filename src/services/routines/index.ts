import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc, where } from 'firebase/firestore';
import { db } from '../firebase';
import type { Routine } from '../../types';
export function subscribeRoutines(uid:string,petId:string,cb:(items:Routine[])=>void,fail:(e:Error)=>void){if(!db){fail(new Error('Firebase não configurado.'));return ()=>{};}return onSnapshot(query(collection(db,'routines'),where('ownerId','==',uid),where('petId','==',petId),orderBy('scheduledAt')),s=>cb(s.docs.map(d=>({id:d.id,...d.data()} as Routine))),fail);}
export async function saveRoutine(uid:string,petId:string,data:Partial<Routine>,id?:string){if(!db)throw new Error('Firebase não configurado.');const payload={...data,ownerId:uid,petId,updatedAt:serverTimestamp()};if(id)await updateDoc(doc(db,'routines',id),payload);else await addDoc(collection(db,'routines'),{...payload,status:'pending',createdAt:serverTimestamp()});}
export async function toggleRoutine(item:Routine){if(!db)throw new Error('Firebase não configurado.');const done=item.status!=='completed';await updateDoc(doc(db,'routines',item.id),{status:done?'completed':'pending',completedAt:done?serverTimestamp():null,updatedAt:serverTimestamp()});}
export async function removeRoutine(id:string){if(!db)throw new Error('Firebase não configurado.');await deleteDoc(doc(db,'routines',id));}
