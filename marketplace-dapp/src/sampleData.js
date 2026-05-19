import { parseEther } from "ethers";

export const sampleProducts = [
    {
        id: 101,
        name: "Vintage Camera",
        price: parseEther("0.05"),
        description: "A classic vintage camera in excellent condition. Perfect for collectors and photography enthusiasts. This piece has been preserved in a smoke-free environment and comes with original leather strap.",
        imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        discount: 15,
        city: "New York",
        country: "United States",
        sold: false,
        owner: "0x123...mock",
        rating: 4.8,
        reviewCount: 12,
        reviews: [
            { user: "Alice M.", rating: 5, text: "Absolutely love this camera! The condition is pristine.", date: "2 days ago" },
            { user: "Bob R.", rating: 4, text: "Great find, but shipping was a bit slow.", date: "1 week ago" },
            { user: "Charlie D.", rating: 5, text: "A gem for my collection.", date: "3 weeks ago" }
        ]
    },
    {
        id: 102,
        name: "Mechanical Keyboard",
        price: parseEther("0.08"),
        description: "Custom mechanical keyboard with tactile switches and RGB lighting. Great for gaming and typing. Defaults to a satisfying clicky sound.",
        imageUrl: "https://images.unsplash.com/photo-1595225476474-87563907a212?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        discount: 25,
        city: "Berlin",
        country: "Germany",
        sold: false,
        owner: "0xABC...mock",
        rating: 4.5,
        reviewCount: 8,
        reviews: [
            { user: "Gamer99.", rating: 5, text: "The tactile feedback is amazing.", date: "3 days ago" },
            { user: "CoderX", rating: 4, text: "Love the RGB, but it's a bit loud for office use.", date: "2 weeks ago" }
        ]
    },
    {
        id: 103,
        name: "Leather Backpack",
        price: parseEther("0.12"),
        description: "Handcrafted leather backpack. Durable and stylish, suitable for daily commute or travel. Features a dedicated laptop compartment.",
        imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        discount: 5,
        city: "London",
        country: "United Kingdom",
        sold: false,
        owner: "0xDEF...mock",
        rating: 4.9,
        reviewCount: 24,
        reviews: [
            { user: "Sarah J.", rating: 5, text: "Beautiful craftsmanship. Smells like real leather.", date: "1 day ago" },
            { user: "Mike T.", rating: 5, text: "Perfect size for my Macbook Pro.", date: "5 days ago" },
            { user: "Emily W.", rating: 5, text: "Worth every penny.", date: "1 month ago" }
        ]
    },
    {
        id: 104,
        name: "Smart Watch",
        price: parseEther("0.15"),
        description: "Latest model smart watch with health tracking features and long battery life. Monitoring includes heart rate, sleep, and steps.",
        imageUrl: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        city: "Tokyo",
        country: "Japan",
        sold: false,
        owner: "0x456...mock",
        rating: 4.2,
        reviewCount: 15,
        reviews: [
            { user: "TechGuru", rating: 4, text: "Solid battery life, but the UI could be smoother.", date: "2 days ago" },
            { user: "RunnerLink", rating: 5, text: "GPS tracking is spot on.", date: "1 week ago" }
        ]
    },
    {
        id: 105,
        name: "Wireless Headphones",
        price: parseEther("0.09"),
        description: "Noise-cancelling wireless headphones with superior sound quality. Includes a carrying case and auxiliary cable.",
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        city: "Paris",
        country: "France",
        sold: false,
        owner: "0x789...mock",
        rating: 4.7,
        reviewCount: 30,
        reviews: [
            { user: "Audiophile", rating: 5, text: "The bass is deep and rich. Noise cancellation is top tier.", date: "3 days ago" },
            { user: "CommuterB", rating: 4, text: "Good for the train, comfortable for long wear.", date: "2 weeks ago" }
        ]
    },
    {
        id: 106,
        name: "Gaming Console",
        price: parseEther("0.3"),
        description: "Next-gen gaming console with controller and two games included. Experience 4K gaming at 60fps.",
        imageUrl: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        city: "Seoul",
        country: "South Korea",
        sold: false,
        owner: "0x321...mock",
        rating: 4.8,
        reviewCount: 55,
        reviews: [
            { user: "ProGamer", rating: 5, text: "Loading times are practically non-existent.", date: "1 day ago" },
            { user: "CasualPlayer", rating: 5, text: "Great family fun.", date: "4 days ago" }
        ]
    },
    {
        id: 107,
        name: "Modern Coffee Table",
        price: parseEther("0.1"),
        description: "Minimalist coffee table made from reclaimed wood. Adds a touch of elegance to any living room.",
        imageUrl: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        city: "Toronto",
        country: "Canada",
        sold: false,
        owner: "0x654...mock",
        rating: 4.3,
        reviewCount: 7,
        reviews: [
            { user: "DesignerA", rating: 4, text: "Looks great, simple assembly.", date: "1 week ago" },
            { user: "HomeStick", rating: 5, text: "Sturdy and heavy.", date: "3 weeks ago" }
        ]
    },
    {
        id: 108,
        name: "Electric Guitar",
        price: parseEther("0.25"),
        description: "Solid body electric guitar with amplifier. Perfect for beginners and pros alike. Comes with a gig bag.",
        imageUrl: "https://images.unsplash.com/photo-1550985543-f4423c8d3642?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        city: "Austin",
        country: "United States",
        sold: false,
        owner: "0x987...mock",
        rating: 4.6,
        reviewCount: 19,
        reviews: [
            { user: "Rocker88", rating: 5, text: "Tone is incredible for the price.", date: "4 days ago" },
            { user: "Strummer", rating: 4, text: "Good action, stays in tune.", date: "2 weeks ago" }
        ]
    }
];
