import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "./config";

function App() {
  const [account, setAccount] = useState(null);
  const [contract, setContract] = useState(null);
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  // Connect MetaMask wallet
  const connectWallet = async () => {
    if (window.ethereum) {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      setAccount(accounts[0]);
      const signer = await provider.getSigner();
      const c = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
      setContract(c);
    } else {
      alert("MetaMask not detected!");
    }
  };

  // Load products from blockchain
  const loadProducts = async () => {
    if (!contract) return;
    const count = await contract.productCount();
    const items = [];
    for (let i = 1; i <= count; i++) {
      const p = await contract.products(i);
      items.push(p);
    }
    setProducts(items);
  };

  // Create a new product
  const createProduct = async () => {
    if (!name || !price) return alert("Enter valid name & price");
    const tx = await contract.createProduct(name, ethers.parseEther(price));
    await tx.wait();
    loadProducts();
  };

  // Buy a product
  const buyProduct = async (id, price) => {
    const tx = await contract.buyProduct(id, { value: price });
    await tx.wait();
    loadProducts();
  };

  useEffect(() => {
    if (contract) loadProducts();
  }, [contract]);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>🛒 Blockchain Marketplace</h1>
      {!account ? (
        <button onClick={connectWallet}>Connect MetaMask</button>
      ) : (
        <p>Connected: {account}</p>
      )}

      <hr />
      <h3>Add Product</h3>
      <input
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Price in ETH"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button onClick={createProduct}>Add</button>

      <hr />
      <h3>Available Products</h3>
      {products.map((p, i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <b>{p.name}</b> — {ethers.formatEther(p.price)} ETH
          <br />
          {p.sold ? (
            <span>✅ Sold</span>
          ) : (
            <button onClick={() => buyProduct(p.id, p.price)}>Buy</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;
