import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import { useAuth } from "../context/AuthContext";
import { FaUserCircle, FaEnvelope, FaPhone, FaWallet, FaArrowLeft } from "react-icons/fa";

export default function UserDashboard({ contract, account, products, loadProducts, onBack }) {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState("listings");

    const myListings = products.filter(p =>
        p.owner && account && p.owner.toLowerCase() === account.toLowerCase() && !p.sold
    );

    const myPurchases = products.filter(p =>
        p.owner && account && p.owner.toLowerCase() === account.toLowerCase() && p.sold
        // Note: In a real app, we'd check 'buyer' event logs or a 'bought' list, 
        // but the current contract assigns ownership to buyer upon purchase.
        // So if I bought it, I am the owner. And if it's sold, it means I bought it 
        // (unless I sold it to someone else, in which case I'm not the owner anymore).
        // So this logic works for "Current Owned Items".
    );

    // To track "Sold Items" (where I was the seller), we need event logs or the Seller struct stats.
    // We'll stick to "My Collection" (Bought/Owned) and "My Listings" (For Sale) for now.

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Navigation Gesture */}
            <button
                onClick={onBack}
                className="flex items-center gap-2 text-slate-500 hover:text-purple-600 font-bold transition-all mb-8 group"
            >
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                    <FaArrowLeft size={12} />
                </div>
                Back to Market
            </button>
            {/* Profile Header */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 mb-10 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                    <img
                        src={user?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Guest"}
                        alt="Profile"
                        className="w-32 h-32 rounded-full border-4 border-white/20 shadow-lg bg-white"
                    />
                    <div className="text-center md:text-left flex-1">
                        <h1 className="text-3xl font-bold mb-2">{user?.name || "Guest User"}</h1>
                        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-slate-300 text-sm">
                            {user?.email && <span className="flex items-center gap-2"><FaEnvelope /> {user.email}</span>}
                            {user?.phone && <span className="flex items-center gap-2"><FaPhone /> {user.phone}</span>}
                            {account && <span className="flex items-center gap-2"><FaWallet /> {account.slice(0, 6)}...{account.slice(-4)}</span>}
                        </div>

                        <div className="flex gap-6 mt-6">
                            <div className="bg-white/10 px-6 py-2 rounded-xl text-center">
                                <p className="text-2xl font-bold">{myListings.length}</p>
                                <p className="text-xs text-slate-400">Listings</p>
                            </div>
                            <div className="bg-white/10 px-6 py-2 rounded-xl text-center">
                                <p className="text-2xl font-bold">{myPurchases.length}</p>
                                <p className="text-xs text-slate-400">Purchases</p>
                            </div>
                        </div>
                    </div>
                    <button onClick={logout} className="bg-red-500/20 hover:bg-red-500 text-red-100 px-6 py-2 rounded-full transition-colors font-medium border border-red-500/30">
                        Logout
                    </button>
                </div>
            </div>

            <div className="flex gap-6 border-b border-slate-200 mb-8">
                <button
                    onClick={() => setActiveTab("listings")}
                    className={`pb-4 text-lg font-medium transition-colors relative ${activeTab === "listings" ? "text-purple-600" : "text-slate-500"}`}
                >
                    My Listings
                    {activeTab === "listings" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600" />}
                </button>
                <button
                    onClick={() => setActiveTab("collection")}
                    className={`pb-4 text-lg font-medium transition-colors relative ${activeTab === "collection" ? "text-purple-600" : "text-slate-500"}`}
                >
                    My Collection
                    {activeTab === "collection" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600" />}
                </button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {activeTab === "listings" ? (
                    myListings.length > 0 ? (
                        myListings.map((p, i) => (
                            <ProductCard key={i} product={p} currentAccount={account} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                            <p className="text-slate-500 mb-4">You have no active listings.</p>
                        </div>
                    )
                ) : (
                    myPurchases.length > 0 ? (
                        myPurchases.map((p, i) => (
                            <ProductCard key={i} product={p} currentAccount={account} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                            <p className="text-slate-500">You haven't bought anything yet.</p>
                        </div>
                    )
                )}
            </div>
        </div>
    );
}
