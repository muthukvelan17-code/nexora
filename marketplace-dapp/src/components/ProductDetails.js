import React, { useState } from 'react';
import { formatEther } from "ethers";
import { FaStar, FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import ProductCard from './ProductCard';

const ProductDetails = ({ product, onBack, onOpenProduct, onBuy, onAddToCart, currency, rates, allProducts }) => {
    const [activeTab, setActiveTab] = useState('description');

    if (!product) return null;

    const priceEth = product.price ? Number(formatEther(product.price)) : 0;
    const rate = rates ? rates[currency] : 0;
    const priceInCurrency = (priceEth * (rate || 0));
    const formattedPrice = currency === "ETH"
        ? priceEth
        : priceInCurrency.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    // Data from product
    const rating = product.rating || 0;
    const reviewCount = product.reviewCount || 0;
    const reviews = product.reviews || [];

    // Related products (simple filter for now, can be improved)
    const relatedProducts = allProducts
        .filter(p => p.id !== product.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 4);

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Breadcrumbs / Back */}
            <button
                onClick={onBack}
                className="flex items-center gap-2 text-slate-500 hover:text-purple-600 font-bold transition-all mb-8 group"
            >
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                    <FaArrowLeft size={12} />
                </div>
                Back to Market
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 mb-16">
                {/* Left: Image Canvas */}
                <div className="relative group">
                    <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 rounded-[40px] blur-2xl opacity-0 group-hover:opacity-100 transition duration-1000"></div>
                    <div className="relative bg-white rounded-[32px] p-8 border border-slate-100 shadow-2xl shadow-slate-200/50 aspect-square flex items-center justify-center overflow-hidden">
                        <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                        />
                        {product.sold && (
                            <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                                <span className="bg-red-600 text-white px-8 py-3 rounded-2xl font-black text-xl shadow-2xl rotate-[-12deg]">SOLD OUT</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right: Info Panel */}
                <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="bg-slate-100 text-slate-500 text-[10px] px-3 py-1.5 rounded-lg font-black uppercase tracking-widest border border-slate-200/50">
                            {product.category || "General"}
                        </span>
                        <span className="bg-purple-50 text-purple-600 text-[10px] px-3 py-1.5 rounded-lg font-black uppercase tracking-widest border border-purple-100">
                            {product.city || "Global"}
                        </span>
                    </div>

                    <h1 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4 leading-tight tracking-tight">
                        {product.name}
                    </h1>

                    <div className="flex items-center gap-6 mb-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="flex items-center gap-1.5 text-yellow-400">
                            <span className="font-black text-slate-900 text-xl mr-1">{rating}</span>
                            {[...Array(5)].map((_, i) => (
                                <FaStar key={i} size={16} className={i < Math.floor(rating) ? "fill-current" : "text-slate-200"} />
                            ))}
                        </div>
                        <div className="h-4 w-[1px] bg-slate-200"></div>
                        <span className="text-slate-500 font-bold text-sm">{reviewCount} Verified Reviews</span>
                    </div>

                    <div className="mb-8">
                        <div className="flex items-baseline gap-3 mb-1">
                            <span className="text-5xl font-black text-slate-900 tracking-tighter">
                                {currency === "ETH" ? priceEth : formattedPrice}
                            </span>
                            <span className="text-2xl font-black text-purple-600">{currency}</span>
                        </div>
                        {currency !== "ETH" && (
                            <p className="text-slate-400 font-bold text-sm">≈ {priceEth} ETH on Nexus Network</p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button
                            onClick={() => onAddToCart(product)}
                            className="bg-white border-2 border-slate-900 text-slate-900 py-5 rounded-[20px] font-black text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
                            disabled={product.sold}
                        >
                            <FaShoppingCart size={20} /> Add
                        </button>
                        <button
                            onClick={() => onBuy(product.id, product.price)}
                            className="bg-slate-900 text-white py-5 rounded-[20px] font-black text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
                            disabled={product.sold}
                        >
                            Buy Instantly
                        </button>
                    </div>

                    {/* Features List (Added for "Outlook") */}
                    <div className="mt-10 grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600 font-bold">✓</div>
                            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider leading-none">Blockchain<br />Verified</span>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 font-bold">⚓</div>
                            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider leading-none">Global<br />Shipping</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Section: Tabs & Details */}
            <div className="glass p-1 w-fit mb-8">
                <div className="flex">
                    <button
                        className={`px-8 py-3 rounded-2xl font-black text-sm transition-all ${activeTab === 'description' ? 'bg-white shadow-lg text-purple-600' : 'text-slate-500 hover:text-slate-700'}`}
                        onClick={() => setActiveTab('description')}
                    >
                        Description
                    </button>
                    <button
                        className={`px-8 py-3 rounded-2xl font-black text-sm transition-all ${activeTab === 'reviews' ? 'bg-white shadow-lg text-purple-600' : 'text-slate-500 hover:text-slate-700'}`}
                        onClick={() => setActiveTab('reviews')}
                    >
                        Reviews ({reviewCount})
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-[32px] p-8 md:p-12 border border-slate-100 shadow-sm mb-16">
                {activeTab === 'description' ? (
                    <div className="max-w-3xl">
                        <p className="text-slate-600 leading-relaxed text-xl font-medium">
                            {product.description || "This item has no detailed description from the seller. Reach out to the owner for more information via the blockchain address provided."}
                        </p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 gap-8">
                        {reviews.length > 0 ? reviews.map((r, i) => (
                            <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4">
                                    <div className="flex text-yellow-400 text-[10px] gap-1">
                                        {[...Array(5)].map((_, i) => <FaStar key={i} className={i < r.rating ? "fill-current" : "text-slate-200"} />)}
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">{r.user[0]}</div>
                                    <div>
                                        <h4 className="font-black text-slate-900 text-sm leading-none mb-1">{r.user}</h4>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{r.date}</p>
                                    </div>
                                </div>
                                <p className="text-slate-600 font-medium italic">"{r.text}"</p>
                            </div>
                        )) : (
                            <div className="col-span-2 py-12 text-center">
                                <p className="text-slate-400 font-bold">No reviews yet for this product.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Related Products Section */}
            <div>
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">You might also like</h2>
                    <button className="text-purple-600 font-black text-sm hover:underline">View All</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {relatedProducts.map((p, i) => (
                        <div key={i} onClick={() => { window.scrollTo(0,0); onOpenProduct(p); }} className="cursor-pointer">
                            <ProductCard
                                product={p}
                                onAddToCart={onAddToCart}
                                currentAccount={null}
                                currency={currency}
                                rates={rates}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
