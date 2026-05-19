import Link from "hardhat";
const { ethers } = Link;
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
    const jsonPath = path.join(__dirname, "..", "marketplace-dapp", "src", "Marketplace.json");
    if (!fs.existsSync(jsonPath)) {
        console.log("❌ JSON file not found");
        return;
    }

    const json = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
    const address = json.address;
    console.log(`Checking address: ${address}`);

    const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
    const code = await provider.getCode(address);

    if (code === "0x") {
        console.log("❌ No contract found at this address!");
    } else {
        console.log("✅ Contract exists! Length:", code.length);
    }
}

main().catch(console.error);
