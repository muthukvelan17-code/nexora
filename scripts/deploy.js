import pkg from "hardhat";
const { ethers } = pkg;
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  const Contract = await ethers.deployContract("Marketplace");
  await Contract.waitForDeployment();
  const address = Contract.target;

  console.log(`✅ Deployed at: ${address}`);

  // Save to frontend
  saveFrontendFiles(Contract, address);
}

function saveFrontendFiles(contract, address) {
  const contractsDir = path.join(__dirname, "..", "marketplace-dapp", "src");

  if (!fs.existsSync(contractsDir)) {
    fs.mkdirSync(contractsDir, { recursive: true });
  }

  const data = JSON.stringify({
    address: address,
    abi: contract.interface.fragments.map(f => JSON.parse(f.format("json")))
  }, null, 2);

  fs.writeFileSync(
    path.join(contractsDir, "Marketplace.json"),
    data
  );

  console.log("📝 Saved to marketplace-dapp/src/Marketplace.json");
}

main().catch((error) => {
  console.error("❌ Deployment failed:", error);
  process.exitCode = 1;
});
