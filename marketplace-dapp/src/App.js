import React, { useEffect, useState, useCallback } from "react";
import { ethers } from "ethers";
import axios from "axios";
import toast from "react-hot-toast";

import ProductCard from "./components/ProductCard";
import ProductSkeleton from "./components/ProductSkeleton";
import SellerProfile from "./components/SellerProfile";
import Prelude from "./components/Prelude";
import contractJson from "./Marketplace.json";
import "./App.css";
import logo from "./assets/logo.jpg";
import CategoryIcons from "./components/CategoryIcons";
import HeroCarousel from "./components/HeroCarousel";
import DealsSection from "./components/DealsSection";
import CreateProduct from "./components/CreateProduct";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import UserDashboard from "./components/UserDashboard";
import HelpCenter from "./components/HelpCenter";
import { FaShoppingCart, FaWallet } from "react-icons/fa";
import { sampleProducts } from "./sampleData"; // Import sample data
import { AuthProvider, useAuth } from "./context/AuthContext";
import { LanguageProvider, useLanguage, languages } from "./context/LanguageContext";
import LoginModal from "./components/LoginModal";

// ================= CONFIG =================
// const CONTRACT_ADDRESS = "0x7c54a6F6B764E2ee5469630d8c6Ea8D0Ea7057E3";
const SEPOLIA_CHAIN_ID = 11155111n;
const HARDHAT_CHAIN_ID = 31337n;


// ================= APP ====================
function AppContent() {
  const { user } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState(null);
  const [products, setProducts] = useState(sampleProducts); // Initialize with sample data
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [showPrelude, setShowPrelude] = useState(true);
  const [sortOption, setSortOption] = useState("newest");

  const [currentView, setCurrentView] = useState("home"); // 'home' | 'sell' | 'product' | 'dashboard'
  const [currency, setCurrency] = useState("ETH");
  const [rates, setRates] = useState({ USD: 0, INR: 0, EUR: 0, GBP: 0, AUD: 0, JPY: 0, BTC: 0 });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showHelp, setShowHelp] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  // Cart State
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Search Suggestions & Enhancements
  const [suggestions, setSuggestions] = useState([]);
  const [searchPlaceholder, setSearchPlaceholder] = useState(t('searchPlaceholder'));
  const [showTrending, setShowTrending] = useState(false);

  useEffect(() => {
    setSearchPlaceholder(t('searchPlaceholder'));
  }, [language, t]);

  useEffect(() => {
    const placeholders = [
      "Vintage Camera...",
      "New York...",
      "Gaming Console...",
      "Electronics...",
      "London..."
    ];
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % placeholders.length;
      setSearchPlaceholder(t('searchPlaceholder').split(',')[0] + ` ${placeholders[index]}`);
    }, 3000);
    return () => clearInterval(interval);
  }, [t]);

  // ============== WALLET ==================
  const connectWallet = async () => {
    if (!window.ethereum) return toast.error("MetaMask not found. Please install the extension.");

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const network = await provider.getNetwork();
      const chainId = network.chainId;

      // Primary targets: Sepolia (11155111) or Hardhat (31337)
      const isCorrectNetwork = chainId === SEPOLIA_CHAIN_ID || chainId === HARDHAT_CHAIN_ID;

      const accounts = await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();

      // Priority: ENV -> Marketplace.json
      const address = process.env.REACT_APP_CONTRACT_ADDRESS || contractJson.address;
      const abi = contractJson.abi;

      if (!address || address === "0x0000000000000000000000000000000000000000") {
        toast.error("Smart Contract address not configured. Data might be limited.");
      }

      const instance = new ethers.Contract(address, abi, signer);

      setAccount(accounts[0]);
      setContract(instance);
      
      if (!isCorrectNetwork) {
        toast.error("Please switch to Sepolia or Localhost network for full functionality.", { icon: "⚠️" });
      } else {
        toast.success("Wallet connected successfully");
      }
    } catch (err) {
      console.error("Connection error:", err);
      toast.error("MetaMask connection failed. Check your wallet settings.");
    }
  };

  // ============== LISTENERS ===============
  useEffect(() => {
    if (!window.ethereum) return;

    const reload = () => window.location.reload();
    window.ethereum.on("accountsChanged", reload);
    window.ethereum.on("chainChanged", reload);

    return () => {
      window.ethereum.removeListener("accountsChanged", reload);
      window.ethereum.removeListener("chainChanged", reload);
    };
  }, []);

  // ============== LOAD PRODUCTS ===========
  const loadProducts = useCallback(async () => {
    if (!contract) return;

    try {
      const count = Number(await contract.productCount());
      const list = [];

      for (let i = 1; i <= count; i++) {
        const p = await contract.products(i);
        list.push(p);
      }

      if (list.length > 0) {
        setProducts(list);
      } else {
        setProducts(sampleProducts); // Fallback to sample data
      }
    } catch (error) {
      console.error("Load products failed:", error);
      if (error.code === "BAD_DATA" && error.value === "0x") {
        toast.error("Contract not found on this network. Please Reset MetaMask Account.");
      } else {
        toast.error("Failed to load products");
      }
    }
  }, [contract]);

  // ============== EXCHANGE RATES ==========
  const loadRates = async () => {
    try {
      const res = await axios.get(
        "https://api.coingecko.com/api/v3/simple/price",
        {
          params: {
            ids: "ethereum",
            vs_currencies: "usd,inr,eur,gbp,aud,jpy,btc"
          }
        }
      );
      setRates(res.data.ethereum);
    } catch (err) {
      console.warn("Failed to load rates", err);
    }
  };

  useEffect(() => {
    loadProducts();
    loadRates();
  }, [loadProducts]);



  // ============== CART & NAVIGATION =====================
  const addToCart = (product) => {
    setCart([...cart, product]);
    setIsCartOpen(true);
    toast.success(t('addedToCart'));
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const checkout = async () => {
    if (!contract) return toast.error(t('connectWallet'));
    toast.loading(t('processing'));

    // Simulate checkout loop
    for (const item of cart) {
      try {
        const tx = await contract.purchaseProduct(item.id, { value: item.price });
        await tx.wait();
      } catch (e) {
        console.error(e);
      }
    }

    setCart([]);
    setIsCartOpen(false);
    toast.dismiss();
    toast.success("Order placed successfully!");
    loadProducts();
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    setCurrentView("product");
    window.scrollTo(0, 0);
  };

  // ============== BUY =====================
  const buyProduct = async (id, price) => {
    try {
      toast.loading(t('processing'));
      const tx = await contract.purchaseProduct(id, { value: price });
      await tx.wait();
      toast.dismiss();
      toast.success(t('purchased'));
      loadProducts();
    } catch {
      toast.dismiss();
      toast.error(t('purchaseFailed'));
    }
  };

  // ============== UI ======================
  const filteredProducts = products.filter((p) => {
    if (category !== "All" && p.category && p.category !== category) return false;

    const name = p.name || "";
    const city = p.city || "";
    const country = p.country || "";
    const cat = p.category || "";

    const searchLower = searchTerm.toLowerCase();
    return (
      name.toLowerCase().includes(searchLower) ||
      city.toLowerCase().includes(searchLower) ||
      country.toLowerCase().includes(searchLower) ||
      cat.toLowerCase().includes(searchLower)
    );
  }).sort((a, b) => {
    if (sortOption === "price-asc") {
      return Number(a.price) - Number(b.price);
    } else if (sortOption === "price-desc") {
      return Number(b.price) - Number(a.price);
    } else {
      return Number(b.id) - Number(a.id); // 'newest'
    }
  });

  // Search Suggestions (simplified)
  useEffect(() => {
    if (searchTerm.length < 2) {
      setSuggestions([]);
      return;
    }
    const matches = products
      .map(p => p.name)
      .filter(name => name.toLowerCase().includes(searchTerm.toLowerCase()))
      .slice(0, 5);
    setSuggestions(matches);
  }, [searchTerm, products]);


  return (
    <div className="app-shell pb-20">
      {showPrelude && <Prelude onComplete={() => setShowPrelude(false)} />}

      {showHelp && <HelpCenter onClose={() => setShowHelp(false)} />}
      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />

      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 transition-all">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">

          {/* Left: Branding */}
          <div className="flex items-center gap-3 cursor-pointer shrink-0" onClick={() => setCurrentView("home")}>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-fuchsia-500 to-blue-500 rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <img src={logo} alt="NEXORA" className="relative h-10 w-10 object-contain rounded-lg border border-white/10" />
            </div>
            <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-purple-600 to-slate-900 tracking-tight hidden md:block uppercase">
              NEXORA
            </h1>
          </div>

          {/* Center: Search (Expanded) */}
          <div className="relative flex-1 max-w-2xl hidden md:block">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="text-slate-400">🔍</span>
              </div>
              <input
                type="text"
                placeholder={searchPlaceholder}
                value={searchTerm}
                onFocus={() => setShowTrending(true)}
                onBlur={() => setTimeout(() => setShowTrending(false), 200)}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-slate-100/50 border border-transparent focus:bg-white focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/10 transition-all duration-300 text-sm font-medium"
              />
            </div>

            {/* Suggestions Popover */}
            {(suggestions.length > 0 || (showTrending && !searchTerm)) && (
              <div className="absolute top-full left-0 right-0 glass mt-3 p-3 z-50 overflow-hidden">
                {searchTerm ? (
                  suggestions.map((s, i) => (
                    <div
                      key={i}
                      className="p-3 hover:bg-purple-50 cursor-pointer rounded-xl text-sm font-medium text-slate-700 flex items-center gap-3 transition-colors"
                      onClick={() => { setSearchTerm(s); setSuggestions([]); }}
                    >
                      <span className="text-purple-500 opacity-60">#</span> {s}
                    </div>
                  ))
                ) : (
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3 px-2">Trending Now</div>
                    <div className="grid grid-cols-2 gap-2">
                      {["Camera", "MacBook", "Gaming", "Tokyo", "Vintage", "Nike"].map((t, i) => (
                        <div
                          key={i}
                          className="p-3 hover:bg-slate-50 cursor-pointer rounded-xl text-sm text-slate-600 flex items-center gap-3 border border-slate-100/50 transition-all"
                          onClick={() => { setSearchTerm(t); setShowTrending(false); }}
                        >
                          <span className="text-xs">📈</span> {t}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 md:gap-4 shrink-0">
            {/* Nav Links - Desktop */}
            <nav className="hidden lg:flex items-center gap-6 mr-4">
              <button onClick={() => setCurrentView("home")} className={`text-sm font-bold transition-colors ${currentView === 'home' ? 'text-purple-600' : 'text-slate-500 hover:text-slate-900'}`}>Market</button>
              <button onClick={() => setCurrentView("sell")} className={`text-sm font-bold transition-colors ${currentView === 'sell' ? 'text-purple-600' : 'text-slate-500 hover:text-slate-900'}`}>Sell</button>
            </nav>

            <div className="h-6 w-[1px] bg-slate-200 hidden lg:block"></div>

            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="hidden sm:block bg-transparent text-slate-600 text-xs font-bold focus:outline-none cursor-pointer"
            >
              <option value="ETH">ETH</option>
              <option value="USD">USD</option>
              <option value="INR">INR</option>
              <option value="BTC">BTC</option>
            </select>

            {/* Wallet Integration */}
            {!account ? (
              <button
                onClick={connectWallet}
                className="hidden sm:flex items-center gap-2 bg-purple-50 text-purple-600 px-4 py-2.5 rounded-xl text-sm font-bold border border-purple-100 hover:bg-purple-100 transition-all active:scale-95"
              >
                <FaWallet /> {t('connectWallet')}
              </button>
            ) : (
              <div className="hidden sm:flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2.5 rounded-xl text-xs font-bold border border-green-100">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                {account.slice(0, 6)}...{account.slice(-4)}
              </div>
            )}

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-purple-600 transition-all rounded-xl border border-transparent hover:border-purple-200"
            >
              <FaShoppingCart size={18} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-[10px] font-black w-5 h-5 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/40 border-2 border-white">
                  {cart.length}
                </span>
              )}
            </button>

            {/* Auth/Profile */}
            {!user ? (
              <button
                onClick={() => setShowLogin(true)}
                className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 active:scale-95"
              >
                {t('login')}
              </button>
            ) : (
              <div
                className="flex items-center gap-3 p-1 pl-3 bg-slate-100 rounded-2xl cursor-pointer hover:bg-slate-200 transition-all border border-slate-200/50"
                onClick={() => setCurrentView("dashboard")}
              >
                <div className="hidden md:block">
                  <p className="text-[10px] font-bold text-slate-400 uppercase leading-none mb-1">Account</p>
                  <p className="text-xs font-bold text-slate-700 leading-none truncate max-w-[80px]">{user.name}</p>
                </div>
                <img src={user.avatar} alt="avatar" className="w-8 h-8 rounded-xl border border-white shadow-sm" />
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {currentView === "sell" ? (
          <CreateProduct
            contract={contract}
            loadProducts={loadProducts}
            onCancel={() => setCurrentView("home")}
          />
        ) : currentView === "dashboard" ? (
          <UserDashboard
            contract={contract}
            account={account}
            products={products}
            loadProducts={loadProducts}
            onBack={() => setCurrentView("home")}
          />
        ) : currentView === "product" && selectedProduct ? (
          <ProductDetails
            product={selectedProduct}
            onBack={() => setCurrentView("home")}
            onOpenProduct={openProduct}
            onBuy={buyProduct}
            onAddToCart={addToCart}
            currency={currency}
            rates={rates}
            allProducts={products}
          />
        ) : (
          <>
            <CategoryIcons onSelect={setCategory} />

            <HeroCarousel />

            <DealsSection
              title={t('topDeals')}
              products={products}
              onBuy={openProduct} // Click opens details
              account={account}
              currency={currency}
              rates={rates}
            />

            {account && <SellerProfile contract={contract} account={account} />}

            <div className="flex justify-between items-center mb-4 text-slate-800">
              <h2 className="text-xl font-bold">{t('recommended')}</h2>
              <select 
                value={sortOption} 
                onChange={(e) => setSortOption(e.target.value)}
                className="bg-white border border-slate-200 shadow-sm text-sm font-bold text-slate-600 rounded-xl px-4 py-2 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {loading
                ? Array.from({ length: 6 }).map((_, i) => <ProductSkeleton key={i} />)
                : filteredProducts.map((p, i) => (
                  <div key={i} onClick={() => openProduct(p)} className="cursor-pointer">
                    <ProductCard
                      product={{ ...p, contract }}
                      onAddToCart={addToCart}
                      currentAccount={account}
                      currency={currency}
                      rates={rates}
                    />
                  </div>
                ))
              }
            </div>

            {filteredProducts.length === 0 && !loading && (
              <div className="text-center py-20">
                <p className="text-slate-500 text-lg">{t('noProducts')}</p>
              </div>
            )}
          </>
        )}

        <Cart
          cart={cart}
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          onRemove={removeFromCart}
          onCheckout={checkout}
          currency={currency}
          rates={rates}
        />
        <Footer onOpenHelp={() => setShowHelp(true)} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </AuthProvider>
  );
}
