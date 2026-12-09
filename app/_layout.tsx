import { Stack, useSegments, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AuthProvider,useAuth } from '../src/contexts/AuthContext';
import { View,ActivityIndicator,Text } from 'react-native';
import { colors } from '../src/theme';
function Guard(){const {user,loading}=useAuth();const segments=useSegments();const router=useRouter();useEffect(()=>{if(loading)return;const inAuth=segments[0]==='(auth)';if(!user&&!inAuth)router.replace('/(auth)/welcome');else if(user&&inAuth)router.replace('/(tabs)');},[user,loading,segments,router]);if(loading)return <View style={{flex:1,backgroundColor:colors.white,alignItems:'center',justifyContent:'center',gap:8}}><Text style={{fontSize:52}}>🐾</Text><Text style={{fontSize:28,fontWeight:'900',color:colors.deep}}>aniveli</Text><Text style={{color:colors.primary}}>Uma vida inteira de cuidado.</Text><ActivityIndicator color={colors.primary} size="small"/></View>;return <><StatusBar style="dark"/><Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:colors.background}}}><Stack.Screen name="(auth)"/><Stack.Screen name="(tabs)"/><Stack.Screen name="pet/create"/><Stack.Screen name="pet/[id]"/><Stack.Screen name="pet/edit/[id]"/></Stack></>;}
export default function RootLayout(){return <AuthProvider><Guard/></AuthProvider>;}
