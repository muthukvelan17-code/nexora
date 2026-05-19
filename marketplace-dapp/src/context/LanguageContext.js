import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const languages = {
    EN: { label: "English", flag: "🇺🇸" },
    ES: { label: "Español", flag: "🇪🇸" },
    FR: { label: "Français", flag: "🇫🇷" },
    JP: { label: "日本語", flag: "🇯🇵" },
    DE: { label: "Deutsch", flag: "🇩🇪" },
    CN: { label: "中文", flag: "🇨🇳" }
};

const translations = {
    EN: {
        connectWallet: "Connect Wallet",
        login: "Login",
        sellItem: "Sell Item",
        searchPlaceholder: "Search products, city, country...",
        trendingSearches: "Trending Searches",
        topDeals: "Top Deals",
        recommended: "Recommended for You",
        noProducts: "No products found matching your search.",
        processing: "Processing...",
        purchased: "Purchased",
        purchaseFailed: "Purchase failed",
        addedToCart: "Added to cart",
        checkout: "Checkout",
        total: "Total",
        blockchainVerified: "Blockchain Verified",
        smartContractSecured: "Smart Contract Secured",
        patentPending: "Patent Pending Validation",
        worldClassMarketplace: "World Class Blockchain Marketplace"
    },
    ES: {
        connectWallet: "Conectar Billetera",
        login: "Iniciar Sesión",
        sellItem: "Vender Artículo",
        searchPlaceholder: "Buscar productos, ciudad, país...",
        trendingSearches: "Búsquedas Tendencias",
        topDeals: "Mejores Ofertas",
        recommended: "Recomendado para ti",
        noProducts: "No se encontraron productos.",
        processing: "Procesando...",
        purchased: "Comprado",
        purchaseFailed: "Compra fallida",
        addedToCart: "Añadido al carrito",
        checkout: "Pagar",
        total: "Total",
        blockchainVerified: "Verificado por Blockchain",
        smartContractSecured: "Asegurado por Contrato Inteligente",
        patentPending: "Validación de Patente Pendiente",
        worldClassMarketplace: "Mercado Blockchain de Clase Mundial"
    },
    FR: {
        connectWallet: "Connecter le Portefeuille",
        login: "Connexion",
        sellItem: "Vendre un Article",
        searchPlaceholder: "Rechercher des produits...",
        trendingSearches: "Recherches Tendances",
        topDeals: "Meilleures Offres",
        recommended: "Recommandé pour vous",
        noProducts: "Aucun produit trouvé.",
        processing: "Traitement...",
        purchased: "Acheté",
        purchaseFailed: "Échec de l'achat",
        addedToCart: "Ajouté au panier",
        checkout: "Paiement",
        total: "Total",
        blockchainVerified: "Vérifié par Blockchain",
        smartContractSecured: "Sécurisé par Contrat Intelligent",
        patentPending: "Validation de Brevet En Cours",
        worldClassMarketplace: "Marché Blockchain de Classe Mondiale"
    },
    JP: {
        connectWallet: "ウォレット接続",
        login: "ログイン",
        sellItem: "出品する",
        searchPlaceholder: "商品、都市、国を検索...",
        trendingSearches: "トレンド検索",
        topDeals: "トップセール",
        recommended: "あなたへのおすすめ",
        noProducts: "商品は見つかりませんでした。",
        processing: "処理中...",
        purchased: "購入しました",
        purchaseFailed: "購入に失敗しました",
        addedToCart: "カートに追加しました",
        checkout: "チェックアウト",
        total: "合計",
        blockchainVerified: "ブロックチェーン検証済み",
        smartContractSecured: "スマートコントラクトで保護",
        patentPending: "特許検証中",
        worldClassMarketplace: "ワールドクラスのブロックチェーン市場"
    },
    DE: {
        connectWallet: "Wallet Verbinden",
        login: "Anmelden",
        sellItem: "Artikel Verkaufen",
        searchPlaceholder: "Produkte suchen...",
        trendingSearches: "Beliebte Suchen",
        topDeals: "Top Angebote",
        recommended: "Für dich empfohlen",
        noProducts: "Keine Produkte gefunden.",
        processing: "Verarbeitung...",
        purchased: "Gekauft",
        purchaseFailed: "Kauf fehlgeschlagen",
        addedToCart: "In den Warenkorb",
        checkout: "Kasse",
        total: "Gesamt",
        blockchainVerified: "Blockchain Verifiziert",
        smartContractSecured: "Smart Contract Gesichert",
        patentPending: "Patentvalidierung Ausstehend",
        worldClassMarketplace: "Weltklasse Blockchain Marktplatz"
    },
    CN: {
        connectWallet: "连接钱包",
        login: "登录",
        sellItem: "出售商品",
        searchPlaceholder: "搜索产品、城市、国家...",
        trendingSearches: "热门搜索",
        topDeals: "热门优惠",
        recommended: "为您推荐",
        noProducts: "未找到匹配的产品。",
        processing: "处理中...",
        purchased: "已购买",
        purchaseFailed: "购买失败",
        addedToCart: "已加入购物车",
        checkout: "结账",
        total: "总计",
        blockchainVerified: "区块链验证",
        smartContractSecured: "智能合约保护",
        patentPending: "正在进行专利验证",
        worldClassMarketplace: "世界级区块链市场"
    }
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState("EN");

    const t = (key) => {
        return translations[language][key] || translations["EN"][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
