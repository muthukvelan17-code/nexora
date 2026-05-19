const hre = require("hardhat");

async function main() {
  const [seller] = await hre.ethers.getSigners();

  const marketplace = await hre.ethers.getContractAt(
    "Marketplace",
    "0x7c54a6F6B764E2ee5469630d8c6Ea8D0Ea7057E3"
  );

  console.log("Seeding products from:", seller.address);

  for (let i = 1; i <= 100; i++) {
    const tx = await marketplace.createProduct(
      `Product ${i}`,
      `Sample blockchain product ${i}`,
      "https://picsum.photos/400/300",
      "India",
      "Chennai",
      hre.ethers.parseEther("0.01")
    );

    await tx.wait();
    console.log(`✔ Product ${i} added`);
  }

  console.log("🎉 Done: 100 products created");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
