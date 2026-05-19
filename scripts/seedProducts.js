const hre = require("hardhat");

async function main() {
  const [seller] = await hre.ethers.getSigners();
  const Marketplace = await hre.ethers.getContractFactory("Marketplace");
  const marketplace = await Marketplace.attach(
    "0x7c54a6F6B764E2ee5469630d8c6Ea8D0Ea7057E3" // deployed address
  );

  console.log("Seeding products with:", seller.address);

  for (let i = 1; i <= 100; i++) {
    const tx = await marketplace.createProduct(
      `Product #${i}`,
      `Demo product number ${i} for NEXORA marketplace`,
      "https://picsum.photos/400/300", // auto image
      "India",
      "Chennai",
      hre.ethers.parseEther("0.01")
    );

    await tx.wait();
    console.log(`✅ Product ${i} added`);
  }

  console.log("🎉 100 products successfully created");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
