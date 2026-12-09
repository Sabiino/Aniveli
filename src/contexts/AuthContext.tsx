import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth } from '../services/firebase';
type State={user:User|null;loading:boolean};
const C=createContext<State>({user:null,loading:true});
export function AuthProvider({children}:{children:React.ReactNode}){const [user,setUser]=useState<User|null>(null);const [loading,setLoading]=useState(true);useEffect(()=>{if(!auth){setLoading(false);return;}return onAuthStateChanged(auth,u=>{setUser(u);setLoading(false);});},[]);const value=useMemo(()=>({user,loading}),[user,loading]);return <C.Provider value={value}>{children}</C.Provider>;}
export const useAuth=()=>useContext(C);
