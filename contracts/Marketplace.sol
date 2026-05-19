// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract Marketplace is ReentrancyGuard, Ownable {
    constructor() Ownable(msg.sender) {}
    struct Product {
        uint256 id;
        string name;
        string category;
        string description;
        string imageUrl;
        string country;
        string city;
        uint256 price;
        address payable owner;
        bool sold;
    }

    struct Seller {
        address sellerAddress;
        string country;
        string city;
        uint256 totalListings;
        uint256 totalSales;
        bool exists;
    }

    uint256 public productCount;
    mapping(uint256 => Product) public products;
    mapping(address => Seller) public sellers;

    event ProductCreated(uint256 id, string category, address seller);
    event ProductSold(uint256 id, address buyer);

    function createProduct(
        string memory _name,
        string memory _category,
        string memory _description,
        string memory _imageUrl,
        string memory _country,
        string memory _city,
        uint256 _price
    ) external {
        require(_price > 0, "Invalid price");

        if (!sellers[msg.sender].exists) {
            sellers[msg.sender] = Seller(
                msg.sender,
                _country,
                _city,
                0,
                0,
                true
            );
        }

        productCount++;

        products[productCount] = Product(
            productCount,
            _name,
            _category,
            _description,
            _imageUrl,
            _country,
            _city,
            _price,
            payable(msg.sender),
            false
        );

        sellers[msg.sender].totalListings++;

        emit ProductCreated(productCount, _category, msg.sender);
    }

    function purchaseProduct(uint256 _id)
        external
        payable
        nonReentrant
    {
        Product storage p = products[_id];

        require(!p.sold, "Sold");
        require(msg.value == p.price, "Wrong ETH");
        require(msg.sender != p.owner, "Owner cannot buy");

        address payable seller = p.owner;

        p.sold = true;
        p.owner = payable(msg.sender);
        sellers[seller].totalSales++;

        (bool sent,) = seller.call{value: msg.value}("");
        require(sent, "Transfer failed");

        emit ProductSold(_id, msg.sender);
    }

    function getSeller(address _seller)
        external
        view
        returns (
            address,
            string memory,
            string memory,
            uint256,
            uint256
        )
    {
        Seller memory s = sellers[_seller];
        require(s.exists, "Seller not found");

        return (
            s.sellerAddress,
            s.country,
            s.city,
            s.totalListings,
            s.totalSales
        );
    }
}
