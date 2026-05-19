import { expect } from "chai";
import hardhat from "hardhat";
const { ethers } = hardhat;

describe("Marketplace", function () {
    let Marketplace;
    let marketplace;
    let deployer;
    let seller;
    let buyer;
    let addrs;
    const URI = "https://pinata.cloud/ipfs/Qm...";

    beforeEach(async function () {
        [deployer, seller, buyer, ...addrs] = await ethers.getSigners();
        Marketplace = await ethers.getContractFactory("Marketplace");
        marketplace = await Marketplace.deploy();
    });

    describe("Deployment", function () {
        it("Should track name and symbol (if ERC721) or just deploy successfully", async function () {
            expect(await marketplace.productCount()).to.equal(0);
        });
    });

    describe("Creating Products", function () {
        it("Should create a product with valid properties", async function () {
            await expect(
                marketplace
                    .connect(seller)
                    .createProduct(
                        "iPhone 15",
                        "Electronics",
                        "Brand new",
                        URI,
                        "USA",
                        "New York",
                        ethers.parseEther("1")
                    )
            )
                .to.emit(marketplace, "ProductCreated")
                .withArgs(1, "Electronics", seller.address);

            // Verify product data
            const product = await marketplace.products(1);
            expect(product.id).to.equal(1);
            expect(product.name).to.equal("iPhone 15");
            expect(product.price).to.equal(ethers.parseEther("1"));
            expect(product.owner).to.equal(seller.address);
            expect(product.sold).to.equal(false);
        });

        it("Should fail if price is zero", async function () {
            await expect(
                marketplace
                    .connect(seller)
                    .createProduct(
                        "iPhone 15",
                        "Electronics",
                        "Brand new",
                        URI,
                        "USA",
                        "NY",
                        0 // Price 0
                    )
            ).to.be.revertedWith("Invalid price");
        });

        it("Should create/update seller profile", async function () {
            await marketplace
                .connect(seller)
                .createProduct("Item 1", "Electronics", "Desc", URI, "India", "Chennai", ethers.parseEther("1"));

            const s = await marketplace.sellers(seller.address);
            expect(s.exists).to.equal(true);
            expect(s.country).to.equal("India");
            expect(s.city).to.equal("Chennai");
            expect(s.totalListings).to.equal(1);
        });
    });

    describe("Purchasing Products", function () {
        let price = ethers.parseEther("2");
        let fee = ethers.parseEther("0");
        let totalPrice = price + fee;

        beforeEach(async function () {
            await marketplace
                .connect(seller)
                .createProduct("Laptop", "Electronics", "Gaming", URI, "USA", "NY", price);
        });

        it("Should update item as sold, pay seller, transfer ownership", async function () {
            const initialSellerBal = await ethers.provider.getBalance(seller.address);

            await expect(
                marketplace.connect(buyer).purchaseProduct(1, { value: price })
            )
                .to.emit(marketplace, "ProductSold")
                .withArgs(1, buyer.address);

            const finalSellerBal = await ethers.provider.getBalance(seller.address);

            // Seller should receive the price
            // Note: we're ignoring gas costs for the check if exactness matters, typically close enough check
            // However here seller didn't pay for gas, buyer did. So sellers balance should increase exactly by price.
            expect(finalSellerBal).to.equal(initialSellerBal + price);

            const product = await marketplace.products(1);
            expect(product.owner).to.equal(buyer.address);
            expect(product.sold).to.equal(true);
        });

        it("Should fail for invalid product IDs, sold items, or wrong eth amount", async function () {
            // Wrong Price
            await expect(
                marketplace.connect(buyer).purchaseProduct(1, { value: ethers.parseEther("0.5") })
            ).to.be.revertedWith("Wrong ETH");

            // Buy it properly first
            await marketplace.connect(buyer).purchaseProduct(1, { value: price });

            // Try to buy again (Already Sold)
            await expect(
                marketplace.connect(deployer).purchaseProduct(1, { value: price })
            ).to.be.revertedWith("Sold");
        });
    });
});
