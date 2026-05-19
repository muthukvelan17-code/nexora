const hre = require("hardhat");

async function main() {
    const [deployer] = await hre.ethers.getSigners();
    console.log("Testing with account:", deployer.address);

    const Marketplace = await hre.ethers.getContractFactory("Marketplace");
    // Attach to latest deployment (we need the address from Marketplace.json or just rely on hardhat-deploy if used, 
    // but here we used a custom script that wrote to src/Marketplace.json. 
    // Easier to just redeploy or use the address if we knew it. 
    // Actually, let's just deploy a fresh one for verification script to be self-contained, 
    // OR read the file. Reading file is better to verify the ACTUAL deployment.)

    const fs = require("fs");
    const path = require("path");
    const jsonPath = path.join(__dirname, "../marketplace-dapp/src/Marketplace.json");
    const { address, abi } = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

    console.log("Connecting to contract at:", address);
    const marketplace = await hre.ethers.getContractAt("Marketplace", address);

    // Create Product with Category
    console.log("Creating product...");
    const tx = await marketplace.createProduct(
        "Test Phone",
        "Electronics", // Category
        "A great phone",
        "http://image.com/phone.jpg",
        "India",
        "Chennai",
        hre.ethers.parseEther("1.0")
    );
    await tx.wait();
    console.log("Product created.");

    // Fetch Product
    const count = await marketplace.productCount();
    const product = await marketplace.products(count);

    console.log("Fetched Product:");
    console.log("- Name:", product.name);
    console.log("- Category:", product.category);
    console.log("- Price:", hre.ethers.formatEther(product.price), "ETH");

    if (product.category === "Electronics") {
        console.log("✅ Category Verified!");
    } else {
        console.error("❌ Category Mismatch!");
        process.exit(1);
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
