import { ethers } from "hardhat";
import fs from "fs";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
    const [deployer] = await ethers.getSigners();
    console.log("Seeding 100 products with account:", deployer.address);

    const contractPath = path.join(__dirname, "../src/Marketplace.json");
    const contractJson = JSON.parse(fs.readFileSync(contractPath, "utf8"));
    const contractAddress = contractJson.address;

    if (!contractAddress) {
        console.error("Contract address not found. Please deploy first.");
        return;
    }

    const marketplace = await ethers.getContractAt("Marketplace", contractAddress);

    const categories = [
        {
            name: "Electronics", images: [
                "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800", // Laptop
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800", // Headphones
                "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800", // Smartwatch
                "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800", // Laptop dark
                "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800"  // Watch
            ]
        },
        {
            name: "Fashion", images: [
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800", // Nike Shoe
                "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800", // T-shirt
                "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800", // Sneakers
                "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800", // Black Shirt
                "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800"  // Running shirt
            ]
        },
        {
            name: "Home", images: [
                "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800", // Chair
                "https://images.unsplash.com/photo-1517705600912-44089d9ae927?w=800", // Table
                "https://images.unsplash.com/photo-1505691938895-1cd5874a19b3?w=800", // Lamp
                "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800"  // Furniture
            ]
        },
        {
            name: "Automotive", images: [
                "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800", // Car interior
                "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800"  // Car
            ]
        }
    ];

    const adjectives = ["Premium", "Sleek", "Wireless", "Ergonomic", "Vintage", "Modern", "Limited Edition", "Pro", "Ultra", "Smart"];
    const nouns = ["Device", "Gadget", "Accessory", "Essential", "Masterpiece", "Companion", "System", "Unit"];
    const cities = ["New York", "London", "Tokyo", "Berlin", "Paris", "Dubai", "Singapore", "Mumbai", "Sydney", "Toronto"];
    const countries = ["USA", "UK", "Japan", "Germany", "France", "UAE", "Singapore", "India", "Australia", "Canada"];

    // Helper to get random item
    const r = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const rInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

    console.log("Generating 100 products...");

    for (let i = 1; i <= 100; i++) {
        const cat = r(categories);
        const image = r(cat.images);
        const adj = r(adjectives);
        const noun = r(nouns);

        let name = `${adj} ${cat.name} ${noun}`;
        if (Math.random() > 0.5) name = `${adj} ${noun} ${rInt(2023, 2025)}`;

        const desc = `Experience the future with this ${name.toLowerCase()}. Featuring state-of-the-art technology, ${adj.toLowerCase()} design, and constructed from high-quality materials. Perfect for daily use in ${r(cities)}.`;

        const country = r(countries);
        const city = cities[Math.floor(Math.random() * cities.length)];

        // Random price between 0.01 and 2.0 ETH
        const price = (Math.random() * 2).toFixed(3);

        process.stdout.write(`\rListing item ${i}/100: ${name}... `);

        try {
            const tx = await marketplace.createProduct(
                name,
                desc,
                image,
                country,
                city,
                ethers.parseEther(price)
            );
            await tx.wait();
        } catch (e) {
            console.error(`\nFailed to list item ${i}:`, e.message);
        }
    }

    console.log("\nSeeding complete! 100 items added.");
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
