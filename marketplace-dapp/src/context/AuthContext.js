import React, { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null); // { name, email, phone, avatar, provider }
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for persisted session
        const storedUser = localStorage.getItem("nexora_user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const loginWithGoogle = async () => {
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(() => {
                const mockUser = {
                    name: "Nexora User",
                    email: "user@gmail.com",
                    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
                    provider: "google"
                };
                setUser(mockUser);
                localStorage.setItem("nexora_user", JSON.stringify(mockUser));
                toast.success("Logged in with Google");
                resolve(mockUser);
            }, 1000);
        });
    };

    const loginWithPhone = async (phone, otp) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (otp === "1234") {
                    const mockUser = {
                        name: "Mobile User",
                        phone: phone,
                        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Phone",
                        provider: "phone"
                    };
                    setUser(mockUser);
                    localStorage.setItem("nexora_user", JSON.stringify(mockUser));
                    toast.success("Phone verified successfully");
                    resolve(mockUser);
                } else {
                    toast.error("Invalid OTP (Try 1234)");
                    reject("Invalid OTP");
                }
            }, 1000);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("nexora_user");
        toast.success("Logged out");
    };

    const value = {
        user,
        loginWithGoogle,
        loginWithPhone,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
