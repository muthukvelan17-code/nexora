import React, { useState } from "react";
import { FaGoogle, FaMobileAlt, FaEnvelope } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

export default function LoginModal({ isOpen, onClose }) {
    const { loginWithGoogle, loginWithPhone } = useAuth();
    const [mode, setMode] = useState("main"); // main, phone, email
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState(1); // 1: Phone, 2: OTP
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleGoogleLogin = async () => {
        setLoading(true);
        await loginWithGoogle();
        setLoading(false);
        onClose();
    };

    const handlePhoneLogin = async (e) => {
        e.preventDefault();
        if (step === 1) {
            if (phone.length < 10) return;
            setStep(2);
        } else {
            setLoading(true);
            try {
                await loginWithPhone(phone, otp);
                onClose();
            } catch (e) {
                // error handled in context
            }
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white rounded-2xl w-full max-w-md p-6 relative shadow-2xl">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
                >
                    ✕
                </button>

                <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">
                    {mode === "main" ? "Welcome to NEXORA" : mode === "phone" ? "Mobile Login" : "Email Login"}
                </h2>

                {mode === "main" && (
                    <div className="space-y-4">
                        <button
                            onClick={handleGoogleLogin}
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-3 bg-white border border-slate-300 p-3 rounded-lg hover:bg-slate-50 transition-colors text-slate-700 font-medium"
                        >
                            <FaGoogle className="text-red-500" />
                            {loading ? "Connecting..." : "Continue with Google"}
                        </button>

                        <button
                            onClick={() => setMode("phone")}
                            className="w-full flex items-center justify-center gap-3 bg-slate-900 text-white p-3 rounded-lg hover:bg-slate-800 transition-colors font-medium"
                        >
                            <FaMobileAlt />
                            Continue with Mobile
                        </button>

                        <div className="text-center text-xs text-slate-400 mt-4">
                            By continuing, you agree to our Terms & Privacy Policy.
                        </div>
                    </div>
                )}

                {mode === "phone" && (
                    <form onSubmit={handlePhoneLogin} className="space-y-4">
                        {step === 1 ? (
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="+91 98765 43210"
                                    className="input"
                                    value={phone}
                                    onChange={e => setPhone(e.target.value)}
                                    autoFocus
                                    required
                                />
                                <button type="submit" className="btn-primary w-full mt-4">Send OTP</button>
                            </div>
                        ) : (
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Enter OTP (Try: 1234)</label>
                                <div className="flex gap-2 justify-center mb-4">
                                    {[1, 2, 3, 4].map((_, i) => (
                                        <div key={i} className="w-12 h-12 rounded-lg border border-slate-300 bg-slate-50 flex items-center justify-center text-xl font-bold">
                                            {otp[i] || ""}
                                        </div>
                                    ))}
                                </div>
                                <input
                                    type="text"
                                    placeholder="Enter 1234"
                                    className="input text-center tracking-widest text-lg"
                                    value={otp}
                                    onChange={e => setOtp(e.target.value)}
                                    maxLength={4}
                                    autoFocus
                                    required
                                />
                                <button type="submit" className="btn-primary w-full mt-4" disabled={loading}>
                                    {loading ? "Verifying..." : "Verify & Login"}
                                </button>
                            </div>
                        )}
                        <button type="button" onClick={() => { setMode("main"); setStep(1) }} className="w-full text-center text-slate-500 text-sm hover:underline">
                            Back to options
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
