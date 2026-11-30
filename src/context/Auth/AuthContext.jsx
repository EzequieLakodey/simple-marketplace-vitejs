// React
import { createContext, useContext, useEffect, useState } from "react";

// Firebase Auth
import {
    GoogleAuthProvider,
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signInWithPopup,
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
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            setUser(firebaseUser);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    useEffect(() => {
        let active = true;

        if (!user) {
            setIsAdmin(false);
            return undefined;
        }

        user.getIdTokenResult(true)
            .then((result) => {
                if (active) {
                    setIsAdmin(Boolean(result.claims.admin));
                }
            })
            .catch(() => {
                if (active) {
                    setIsAdmin(false);
                }
            });

        return () => {
            active = false;
        };
    }, [user]);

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

    const loginWithGoogle = async () => {
        const provider = new GoogleAuthProvider();
        const credentials = await signInWithPopup(auth, provider);
        const firebaseUser = credentials.user;

        await setDoc(
            doc(db, "users", firebaseUser.uid),
            {
                displayName: firebaseUser.displayName || "",
                email: firebaseUser.email,
                createdAt: serverTimestamp(),
            },
            { merge: true }
        );

        return firebaseUser;
    };

    const logout = () => signOut(auth);

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAdmin,
                register,
                login,
                loginWithGoogle,
                logout,
            }}>
            {children}
        </AuthContext.Provider>
    );
};

AuthProvider.propTypes = {
    children: PropTypes.node.isRequired,
};

export const useAuth = () => useContext(AuthContext);
