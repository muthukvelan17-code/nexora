import React from 'react';
import { FaMobileAlt, FaLaptop, FaTshirt, FaHome, FaGamepad, FaBook, FaCar, FaRunning } from 'react-icons/fa';

const categories = [
    { name: 'Mobiles', icon: <FaMobileAlt /> },
    { name: 'Laptops', icon: <FaLaptop /> },
    { name: 'Fashion', icon: <FaTshirt /> },
    { name: 'Home', icon: <FaHome /> },
    { name: 'Gaming', icon: <FaGamepad /> },
    { name: 'Books', icon: <FaBook /> },
    { name: 'Automotive', icon: <FaCar /> },
    { name: 'Sports', icon: <FaRunning /> },
];

const CategoryIcons = ({ onSelect }) => {
    return (
        <div className="flex gap-4 overflow-x-auto py-4 px-2 scrollbar-hide bg-white border-b border-slate-100 mb-4">
            {categories.map((cat, index) => (
                <button
                    key={index}
                    onClick={() => onSelect && onSelect(cat.name)}
                    className="flex flex-col items-center min-w-[70px] gap-2 group cursor-pointer border-none bg-transparent hover:opacity-80 transition-opacity"
                >
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 text-xl group-hover:bg-purple-100 group-hover:text-purple-600 transition-colors">
                        {cat.icon}
                    </div>
                    <span className="text-xs font-medium text-slate-600 group-hover:text-purple-600">
                        {cat.name}
                    </span>
                </button>
            ))}
        </div>
    );
};

export default CategoryIcons;
