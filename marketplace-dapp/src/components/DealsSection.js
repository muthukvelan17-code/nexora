import React from 'react';
import ProductCard from './ProductCard';

const DealsSection = ({ title, products, onBuy, account, currency, rates }) => {
    if (!products || products.length === 0) return null;

    return (
        <div className="mb-8">
            <div className="flex justify-between items-end mb-4 px-2">
                <h2 className="text-xl md:text-2xl font-bold text-slate-800">{title}</h2>
                <button className="text-blue-600 font-semibold text-sm hover:underline">View All</button>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4 px-2 scrollbar-hide snap-x">
                {products.slice(0, 5).map((p, i) => (
                    <div key={i} className="min-w-[280px] snap-start">
                        <ProductCard
                            product={p}
                            onBuy={onBuy}
                            currentAccount={account}
                            currency={currency}
                            rates={rates}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DealsSection;
