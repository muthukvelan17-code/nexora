import React from 'react';
import { FaTimes, FaTrash } from 'react-icons/fa';

const Cart = ({ cart, isOpen, onClose, onRemove, onCheckout, currency, rates }) => {
    if (!isOpen) return null;

    const getPrice = (priceEth) => {
        const rate = rates ? rates[currency] : 0;
        const val = (Number(priceEth) * (rate || 0));
        return currency === "ETH" ? Number(priceEth) : val;
    };

    const total = cart.reduce((acc, item) => acc + getPrice(item.price), 0);
    const formattedTotal = currency === "ETH"
        ? total.toFixed(4)
        : total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    return (
        <div className="fixed inset-0 z-[200] flex justify-end">
            {/* Backdrop with Blur */}
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md transition-opacity duration-500" onClick={onClose} />

            {/* Sidebar Drawer */}
            <div className="relative w-full max-w-md bg-white/95 backdrop-blur-2xl h-full shadow-[-20px_0_50px_-15px_rgba(0,0,0,0.1)] flex flex-col animate-in slide-in-from-right duration-500 ease-out">
                {/* Header */}
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white/50">
                    <div>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Your Basket</h2>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{cart.length} Secured Items</p>
                    </div>
                    <button onClick={onClose} className="w-10 h-10 flex items-center justify-center hover:bg-slate-100 rounded-2xl transition-all active:scale-90">
                        <FaTimes className="text-slate-400" />
                    </button>
                </div>

                {/* Items Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
                    {cart.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center">
                            <div className="w-24 h-24 bg-slate-50 rounded-[32px] flex items-center justify-center mb-6 border border-slate-100">
                                <span className="text-4xl text-slate-300">🛒</span>
                            </div>
                            <h3 className="text-xl font-black text-slate-900 mb-2">Basket is empty</h3>
                            <p className="text-slate-500 font-medium mb-8 max-w-[200px]">Looks like you haven't added anything to your secure cart yet.</p>
                            <button
                                onClick={onClose}
                                className="px-8 py-3 bg-purple-600 text-white font-black rounded-2xl shadow-xl shadow-purple-500/20 hover:bg-purple-700 transition-all active:scale-95"
                            >
                                Start Browsing
                            </button>
                        </div>
                    ) : (
                        cart.map((item, index) => {
                            const itemPrice = getPrice(item.price);
                            const formattedItemPrice = currency === "ETH"
                                ? Number(item.price)
                                : itemPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

                            return (
                                <div key={`${item.id}-${index}`} className="group flex gap-5 p-4 bg-white rounded-3xl border border-slate-100 hover:border-purple-200 hover:bg-purple-50/30 transition-all duration-300">
                                    <div className="relative shrink-0">
                                        <div className="absolute -inset-2 bg-purple-500/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <img src={item.imageUrl} alt={item.name} className="relative w-20 h-20 object-cover rounded-2xl border border-slate-100" />
                                    </div>
                                    <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                                        <div>
                                            <h3 className="font-black text-slate-900 text-sm truncate leading-tight mb-1 group-hover:text-purple-600 transition-colors">{item.name}</h3>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.city}</p>
                                        </div>
                                        <div className="flex justify-between items-end">
                                            <div className="flex items-baseline gap-1.5">
                                                <span className="text-lg font-black text-slate-900">
                                                    {currency === "ETH" ? formattedItemPrice : formattedItemPrice}
                                                </span>
                                                <span className="text-[10px] font-black text-purple-600 tracking-widest">{currency}</span>
                                            </div>
                                            <button
                                                onClick={() => onRemove(index)}
                                                className="w-8 h-8 flex items-center justify-center text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                            >
                                                <FaTrash size={12} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Footer Section */}
                {cart.length > 0 && (
                    <div className="p-8 border-t border-slate-100 bg-white/80 backdrop-blur-xl rounded-t-[40px] shadow-[0_-20px_40px_-20px_rgba(0,0,0,0.05)]">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Total Amount</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-black text-slate-900 tracking-tighter">
                                        {currency === "ETH" ? formattedTotal : formattedTotal}
                                    </span>
                                    <span className="text-xl font-black text-purple-600">{currency}</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-[10px] font-black rounded-lg uppercase tracking-tight">Verified</span>
                            </div>
                        </div>
                        <button
                            onClick={onCheckout}
                            className="w-full bg-slate-900 text-white py-5 rounded-[22px] font-black text-lg hover:bg-slate-800 transition-all shadow-2xl shadow-slate-900/30 active:scale-95 flex items-center justify-center gap-3"
                        >
                            Secure Checkout 🔒
                        </button>
                        <p className="text-center text-[10px] font-bold text-slate-400 mt-4 uppercase tracking-widest">Powered by Nexus Network</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
