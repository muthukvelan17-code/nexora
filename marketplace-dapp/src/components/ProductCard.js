import { formatEther } from "ethers";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaStar, FaShoppingCart } from "react-icons/fa";

export default function ProductCard({
  product,
  onBuy,
  onAddToCart,
  currentAccount,
  currency,
  rates
}) {
  if (!product) return null;

  const sold = product.sold;
  const owner = product.owner || "";
  const isOwner =
    currentAccount &&
    owner &&
    currentAccount.toLowerCase() === owner.toLowerCase();

  const priceEth = product.price
    ? Number(formatEther(product.price))
    : 0;

  const rate = rates ? rates[currency] : 0;
  const priceInCurrency = (priceEth * (rate || 0));

  // Format based on currency (decimals)
  const formattedPrice = currency === "ETH"
    ? priceEth
    : priceInCurrency.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // Data (fallback to mock if missing)
  const rating = product.rating || ((Number(product.id) % 5) + 3.5).toFixed(1);
  const reviews = product.reviewCount || (Number(product.id) * 7 + 12);

  // Currency Symbol Helper
  const getSymbol = (curr) => {
    switch (curr) {
      case "ETH": return "Ξ";
      case "USD": return "$";
      case "INR": return "₹";
      case "EUR": return "€";
      case "GBP": return "£";
      case "AUD": return "A$";
      case "JPY": return "¥";
      case "BTC": return "₿";
      default: return "";
    }
  };
  const symbol = getSymbol(currency);
  const displayPrice = formattedPrice;

  // Discount Logic
  const discount = product.discount || (Number(product.id) % 5 === 0 ? 15 : 0);
  const originalPrice = discount > 0
    ? (priceInCurrency / (1 - discount / 100)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-3xl overflow-hidden border border-slate-100 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(147,51,234,0.15)] flex flex-col h-full"
    >
      {/* Visual Enhancer: Top glow */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Discount Badge */}
      {discount > 0 && (
        <div className="absolute top-4 left-4 z-20">
          <div className="bg-red-500 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg shadow-red-500/30 uppercase tracking-wider">
            {discount}% OFF
          </div>
        </div>
      )}

      {/* Image Section */}
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
        <motion.img
          src={product.imageUrl || product.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

        {/* Hover Actions */}
        <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
          {sold ? (
            <div className="glass backdrop-blur-md bg-white/20 text-white text-center py-3 rounded-2xl font-bold border border-white/20 uppercase tracking-widest text-[10px]">
              Sold Out
            </div>
          ) : isOwner ? (
            <div className="glass backdrop-blur-md bg-purple-600/30 text-white text-center py-3 rounded-2xl font-bold border border-white/20 uppercase tracking-widest text-[10px]">
              Your Asset
            </div>
          ) : (
            <button
              onClick={(e) => { e.stopPropagation(); onAddToCart && onAddToCart(product); }}
              className="w-full bg-white text-slate-900 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-purple-600 hover:text-white transition-all shadow-xl shadow-slate-900/10 flex items-center justify-center gap-2"
            >
              <FaShoppingCart /> Add to Cart
            </button>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start gap-4 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-slate-800 text-lg leading-tight group-hover:text-purple-600 transition-colors truncate" title={product.name}>
              {product.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex text-amber-400 text-xs">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className={i < Math.floor(rating) ? "opacity-100" : "opacity-30"} />
                ))}
              </div>
              <span className="text-[10px] font-bold text-slate-400">({reviews})</span>
            </div>
          </div>
          
          <div className="text-right shrink-0">
            {originalPrice && currency !== "ETH" && (
              <p className="text-[10px] text-slate-400 line-through font-bold mb-0.5">{symbol}{originalPrice}</p>
            )}
            <p className="text-lg font-black text-slate-900 leading-none">
              <span className="text-purple-600 text-xs mr-0.5">{symbol}</span>
              {displayPrice}
            </p>
          </div>
        </div>

        <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-50">
          <div className="flex items-center gap-1.5 text-slate-400">
            <FaMapMarkerAlt className="text-purple-400 text-xs" />
            <span className="text-[10px] font-bold uppercase tracking-wider">{product.city}, {product.country}</span>
          </div>
          <div className={`w-2 h-2 rounded-full ${sold ? 'bg-red-500' : 'bg-green-500'} shadow-[0_0_8px_rgba(0,0,0,0.1)]`} />
        </div>
      </div>
    </motion.div>
  );
}
