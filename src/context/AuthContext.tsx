import { auth } from "@/firebaseConfig";
import { AuthUser } from "@/types/auth";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, User } from "firebase/auth";
import React, { createContext, PropsWithChildren, useEffect, useState } from "react";
import { Alert } from "react-native";

type AuthProviderProps = {
  firebaseUser: User | null,
  login: ({ email, password }: AuthUser) => Promise<void>,
  register: ({ email, password }: AuthUser) => Promise<void>,
  logout: () => Promise<void>,
};

const AuthContext = createContext<AuthProviderProps>({} as AuthProviderProps);

const AuthProvider = ({ children }: PropsWithChildren) => {

  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);

  const login = async ({ email, password }: AuthUser) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      throw error;
    }
  }

  const register = async ({ email, password }: AuthUser) => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      Alert.alert('Registration error:', error.message);
      throw error;
    }
  }

  const logout = async () => {
    await signOut(auth)
  }

  useEffect(() => {
    const subscriber = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
    })
    return subscriber;
  }, [])

  return (
    <AuthContext.Provider value={{ login, logout, register, firebaseUser }}>
      {children}
    </AuthContext.Provider>
  );
};


export { AuthContext, AuthProvider };
