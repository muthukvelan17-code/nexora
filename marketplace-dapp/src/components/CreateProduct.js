import React, { useState } from 'react';
import { ethers } from "ethers";
import axios from "axios";
import toast from "react-hot-toast";
import contractJson from "../Marketplace.json";
import { FaArrowLeft } from "react-icons/fa";
import LocationSelector from "./LocationSelector";

const CreateProduct = ({ contract, loadProducts, onCancel }) => {
    const [category, setCategory] = useState("Electronics");

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [country, setCountry] = useState("");
    const [city, setCity] = useState("");
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);

    // ============== PINATA ==================
    const uploadFile = async (file) => {
        const fd = new FormData();
        fd.append("file", file);

        const res = await axios.post(
            "https://api.pinata.cloud/pinning/pinFileToIPFS",
            fd,
            {
                headers: {
                    pinata_api_key: process.env.REACT_APP_PINATA_KEY,
                    pinata_secret_api_key: process.env.REACT_APP_PINATA_SECRET,
                },
            }
        );

        return `https://gateway.pinata.cloud/ipfs/${res.data.IpfsHash}`;
    };

    const createProduct = async (e) => {
        e.preventDefault();
        if (!contract) return toast.error("Connect wallet");
        if (!imageFile) return toast.error("Image required");

        try {
            setLoading(true);

            if (!process.env.REACT_APP_PINATA_KEY || !process.env.REACT_APP_PINATA_SECRET) {
                throw new Error("Missing Pinata Keys in .env file");
            }

            toast.loading("Uploading image...");

            const imageUrl = await uploadFile(imageFile);

            // Fix: Send Image URL directly, skipped JSON metadata for now as per contract update plan
            // The contract now takes individual fields including category

            const tx = await contract.createProduct(
                name,
                category,
                description,
                imageUrl,
                country,
                city,
                ethers.parseEther(price)
            );

            await tx.wait();

            toast.dismiss();
            toast.success("Product listed successfully!");

            setName("");
            setDescription("");
            setCountry("");
            setCity("");
            setPrice("");
            setImageFile(null);
            setImagePreview(null);
            // Reset category to default if needed

            loadProducts();
            if (onCancel) onCancel();
        } catch (err) {
            console.error(err);
            toast.dismiss();
            toast.error("Transaction failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto glass p-8 mt-10">
            <button
                onClick={onCancel}
                className="flex items-center gap-2 text-slate-500 hover:text-purple-600 font-bold transition-all mb-8 group"
            >
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                    <FaArrowLeft size={12} />
                </div>
                Back to Market
            </button>

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Create New Listing</h2>
            </div>

            <form onSubmit={createProduct} className="grid gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Product Name</label>
                    <input className="input" placeholder="e.g. iPhone 15 Pro" value={name} onChange={e => setName(e.target.value)} required />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                    <select
                        className="input"
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                        required
                    >
                        <option value="Electronics">Electronics</option>
                        <option value="Fashion">Fashion</option>
                        <option value="Home">Home</option>
                        <option value="Toys">Toys</option>
                        <option value="Books">Books</option>
                        <option value="Automotive">Automotive</option>
                        <option value="Sports">Sports</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <LocationSelector
                    initialCountry={country}
                    initialCity={city}
                    onLocationChange={(c, ci) => { setCountry(c); setCity(ci); }}
                    required
                />

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                    <textarea className="input min-h-[100px]" placeholder="Describe the product condition, features..." value={description} onChange={e => setDescription(e.target.value)} required />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Price in ETH</label>
                    <input className="input" type="number" step="0.0001" placeholder="0.05" value={price} onChange={e => setPrice(e.target.value)} required />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Product Image</label>
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center hover:bg-slate-50 transition-colors cursor-pointer relative">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={e => {
                                const f = e.target.files[0];
                                if (f) {
                                    setImageFile(f);
                                    setImagePreview(URL.createObjectURL(f));
                                }
                            }}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        {imagePreview ? (
                            <img src={imagePreview} alt="preview" className="h-48 mx-auto rounded object-contain" />
                        ) : (
                            <div className="text-slate-500 py-8">
                                <span className="block text-2xl mb-2">📷</span>
                                <span className="text-sm">Click to upload image</span>
                            </div>
                        )}
                    </div>
                </div>

                <button className="btn-success w-full py-3 mt-4 text-lg" disabled={loading}>
                    {loading ? "Processing..." : "Create Listing"}
                </button>
            </form>
        </div>
    );
};

export default CreateProduct;
