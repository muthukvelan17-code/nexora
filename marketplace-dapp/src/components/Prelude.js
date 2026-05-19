import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from "../assets/logo.jpg";

const Prelude = ({ onComplete }) => {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            setTimeout(onComplete, 800);
        }, 3500);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, filter: "blur(10px)", scale: 1.05 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030014] text-white overflow-hidden"
                >
                    {/* Background subtle radial gradient */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15)_0%,rgba(0,0,0,0)_50%)] z-0" />
                    
                    <motion.div
                        initial={{ scale: 0, opacity: 0, rotateX: -90, y: 50 }}
                        animate={{ scale: 1, opacity: 1, rotateX: 0, y: 0 }}
                        transition={{ duration: 1.5, type: "spring", stiffness: 70, damping: 20 }}
                        className="mb-6 relative z-10"
                    >
                        <motion.img
                            src={logo}
                            alt="NEXORA Logo"
                            animate={{ 
                                y: [0, -15, 0],
                            }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="w-32 h-32 md:w-48 md:h-48 rounded-[2rem] border border-white/20 shadow-[0_0_80px_rgba(168,85,247,0.5)] bg-slate-900 object-cover"
                        />
                        <motion.div
                            className="absolute -inset-6 rounded-full border border-transparent border-t-blue-400/60 border-r-fuchsia-500/60 border-b-purple-500/60 opacity-60"
                            animate={{ rotate: 360, scale: [1, 1.05, 1] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        />
                        <motion.div
                            className="absolute -inset-10 rounded-full border border-transparent border-t-fuchsia-500/40 border-l-blue-400/40 opacity-40"
                            animate={{ rotate: -360, scale: [1, 1.1, 1] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                        />
                    </motion.div>

                    <motion.div
                        initial={{ scale: 0.8, opacity: 0, y: 30, filter: "blur(10px)" }}
                        animate={{ scale: 1, opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ delay: 0.4, duration: 1.2, type: "spring", damping: 25 }}
                        className="relative flex flex-col items-center z-10"
                    >
                        {/* Metallic Silver Text Effect */}
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.3)]"
                            style={{
                                background: 'linear-gradient(to bottom, #ffffff 0%, #e2e8f0 45%, #94a3b8 50%, #cbd5e1 55%, #ffffff 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.5))'
                            }}>
                            NEXORA
                        </h1>
                        <motion.div
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: "100%", opacity: 1 }}
                            transition={{ delay: 0.8, duration: 1.5, ease: "circOut" }}
                            className="h-1 bg-gradient-to-r from-blue-400 via-fuchsia-500 to-purple-600 mt-6 rounded-full shadow-[0_0_20px_rgba(168,85,247,0.8)] relative overflow-hidden"
                        >
                            <motion.div 
                                animate={{ x: ["-100%", "200%"] }}
                                transition={{ repeat: Infinity, duration: 2, ease: "linear", delay: 1 }}
                                className="absolute inset-0 w-1/3 bg-white/50 skew-x-[45deg]"
                            />
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 1 }}
                        className="mt-8 z-10"
                    >
                        <motion.p
                            animate={{ letterSpacing: ["0.2em", "0.5em", "0.45em"] }}
                            transition={{ duration: 2, ease: "easeOut" }}
                            className="text-slate-300 text-sm md:text-base uppercase font-semibold text-center tracking-[0.4em]"
                        >
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-400 to-white">
                                The Future of Commerce
                            </span>
                        </motion.p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Prelude;
