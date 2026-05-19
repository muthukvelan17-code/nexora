import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
    {
        id: 1,
        title: "Big Billion Days",
        subtitle: "Up to 80% off on Electronics",
        bg: "bg-gradient-to-r from-purple-600 to-indigo-700",
        image: null
    },
    {
        id: 2,
        title: "New Arrivals",
        subtitle: "Check out the latest fashion trends",
        bg: "bg-gradient-to-r from-pink-500 to-rose-600",
        image: null
    },
    {
        id: 3,
        title: "Home Essentials",
        subtitle: "Upgrade your living space today",
        bg: "bg-gradient-to-r from-emerald-500 to-teal-600",
        image: null
    }
];

const HeroCarousel = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative w-full h-[200px] md:h-[280px] overflow-hidden rounded-xl mb-8 shadow-lg">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.5 }}
                    className={`absolute inset-0 flex items-center justify-center ${slides[current].bg} text-white p-8`}
                >
                    <div className="text-center">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">{slides[current].title}</h2>
                        <p className="text-lg md:text-xl opacity-90">{slides[current].subtitle}</p>
                        <button className="mt-6 px-6 py-2 bg-white text-slate-900 rounded-full font-semibold hover:bg-opacity-90 transition-all">
                            Shop Now
                        </button>
                    </div>
                </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`w-2 h-2 rounded-full transition-all ${current === index ? "bg-white w-6" : "bg-white/50"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroCarousel;
