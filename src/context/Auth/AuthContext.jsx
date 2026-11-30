// React
import { createContext, useContext, useEffect, useState } from "react";

// Firebase Auth
import {
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
} from "firebase/auth";

// Firebase Firestore
import { doc, serverTimestamp, setDoc } from "firebase/firestore";

// Firebase config
import { auth, db } from "../../utils/firebase/config";

// PropTypes
import PropTypes from "prop-types";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            setUser(firebaseUser);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const register = async ({ displayName, email, password }) => {
        const credentials = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        await updateProfile(credentials.user, { displayName });

        await setDoc(doc(db, "users", credentials.user.uid), {
            displayName,
            email,
            createdAt: serverTimestamp(),
        });

        return credentials.user;
    };

    const login = (email, password) =>
        signInWithEmailAndPassword(auth, email, password);

    const logout = () => signOut(auth);

    return (
        <AuthContext.Provider value={{ user, loading, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

AuthProvider.propTypes = {
    children: PropTypes.node.isRequired,
};

export const useAuth = () => useContext(AuthContext);
