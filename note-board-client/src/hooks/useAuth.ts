import { useEffect, useState } from 'react';
import { auth } from '@/lib/firebase';
import {
    onAuthStateChanged,
    User, signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut
} from 'firebase/auth';
import { UserT } from '@/types/user.type';


export function useAuth() {
    const [user, setUser] = useState<UserT | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user: User | null) => {
            user ? setUser({
                id: user.uid,
                email: user.email!,
                fullname: user.displayName!
            }) : setUser(null);
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    const login = async (email: string, password: string) => {
        return (await signInWithEmailAndPassword(auth, email, password));
    };

    const signup = async (email: string, password: string) => {
        return (await createUserWithEmailAndPassword(auth, email, password));
    };

    const logout = async () => {
        return (await signOut(auth));
    };

    return { user, loading, login, signup, logout };
}