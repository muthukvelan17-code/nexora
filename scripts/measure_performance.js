import hardhat from "hardhat";
import fs from "fs";
import { performance } from "perf_hooks";

const { ethers } = hardhat;

async function main() {
    console.log("Starting performance measurement...");

    const [deployer, seller, buyer] = await ethers.getSigners();

    // Deploy Marketplace
    const Marketplace = await ethers.getContractFactory("Marketplace");
    const marketplace = await Marketplace.deploy();
    // In older ethers/hardhat versions, we might need marketplace.deployed(). 
    // In newer (ethers v6), waitForDeployment is used, but await deploy() usually returns a contract that strictly speaks is not yet deployed until wait(), 
    // but in Hardhat network it's usually instant. 
    // To be safe and support both styles or at least modern style:
    if (marketplace.waitForDeployment) {
        await marketplace.waitForDeployment();
    } else if (marketplace.deployed) {
        await marketplace.deployed();
    }

    console.log("Marketplace deployed to:", marketplace.target || marketplace.address);

    const results = {
        createProduct: [],
        purchaseProduct: []
    };

    const URI = "https://example.com/token";

    console.log("Measuring createProduct...");
    for (let i = 0; i < 20; i++) {
        const start = performance.now();
        const tx = await marketplace.connect(seller).createProduct(
            `Product ${i}`,
            "Electronics",
            "Description",
            URI,
            "USA",
            "City",
            ethers.parseEther("1.0")
        );
        const receipt = await tx.wait();
        const end = performance.now();

        results.createProduct.push({
            index: i,
            gasUsed: receipt.gasUsed ? receipt.gasUsed.toString() : receipt.gasUsed,
            executionTimeMs: end - start
        });
        process.stdout.write(`.`);
    }
    console.log("\ncreateProduct done.");

    console.log("Measuring purchaseProduct...");
    for (let i = 0; i < 20; i++) {
        // Product IDs start at 1 
        const productId = i + 1;
        const start = performance.now();
        const tx = await marketplace.connect(buyer).purchaseProduct(productId, { value: ethers.parseEther("1.0") });
        const receipt = await tx.wait();
        const end = performance.now();

        results.purchaseProduct.push({
            index: i,
            gasUsed: receipt.gasUsed ? receipt.gasUsed.toString() : receipt.gasUsed,
            executionTimeMs: end - start
        });
        process.stdout.write(`.`);
    }
    console.log("\npurchaseProduct done.");

    fs.writeFileSync("performance_data.json", JSON.stringify(results, null, 2));
    console.log("Data saved to performance_data.json");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
