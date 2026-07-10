// ==========================================================================
// 1. DYNAMIC PRODUCT DATABASE (MOCK DATA)
// ==========================================================================
const productsDatabase = [
    // --- MEN'S SHOES & CLOTHING ---
    { id: 1, name: "Alpha Running Gold Shoes", type: "men", sub: "running", price: "$120.00", image: "MenClothings/MenShoes/ms2.jpg" },
    { id: 2, name: "Vyle Elite Soccer Cleats", type: "men", sub: "soccer", price: "$140.00", image: "MenClothings/MenShoes/ms2.jpg" },
    { id: 3, name: "Classic Street Sneaker", type: "men", sub: "sneakers", price: "$95.00", image: "MenClothings/MenShoes/ms2.jpg" },
    { id: 4, name: "Minimalist Lounge Pants", type: "men", sub: "pants", price: "$75.00", image: "MenClothings/MenShirt/msh1.jpg" },
    { id: 5, name: "Premium Luxury Graphic Tee", type: "men", sub: "graphic-tees", price: "$45.00", image: "MenClothings/MenShirt/msh1.jpg" },

    // --- WOMEN'S SHOES & CLOTHING ---
    { id: 6, name: "Aero-Knit Lifestyle Sneakers", type: "women", sub: "lifestyle", price: "$110.00", image: "WomenClothings/Women's Shoes/sneakers.jpg" },
    { id: 7, name: "Pro-Fit High Training Shoes", type: "women", sub: "training", price: "$130.00", image: "WomenClothings/Women's Shoes/sneakers.jpg" },
    { id: 8, name: "High-Rise Sculpt Tights", type: "women", sub: "tights", price: "$85.00", image: "WomenClothings/WomenDresses/wd1.jpg" },
    { id: 9, name: "Signature Sport Luxury Dress", type: "women", sub: "dresses", price: "$160.00", image: "WomenClothings/WomenDresses/wd1.jpg" },

    // --- KIDS' COLLECTION ---
    { id: 10, name: "Kids Active-Flex Shoes", type: "kids", sub: "shoes", price: "$60.00", image: "KidClothings/Babygirl Dresses/bgd4.jpg" },
    { id: 11, name: "Baby Girl Premium Floral Dress", type: "kids", sub: "clothing", price: "$55.00", image: "KidClothings/Babygirl Dresses/bgd1.jpg" },
    { id: 12, name: "Youth Urban Lightweight Hoodie", type: "kids", sub: "clothing", price: "$65.00", image: "KidClothings/Babygirl Dresses/bgd4.jpg" },

    // --- SPORTS SPECIFIC ---
    { id: 13, name: "Vyle Striker Football Boots", type: "sports", sub: "football", price: "$150.00", image: "MenClothings/MenShoes/ms2.jpg" },
    { id: 14, name: "Court King Basketball Shoes", type: "sports", sub: "basketball", price: "$165.00", image: "MenClothings/MenShoes/ms2.jpg" },

    // --- SALE ITEMS ---
    { id: 15, name: "Speed-Form Pro Runner (Sale)", type: "sale", sub: "men-sale", price: "$89.00", image: "MenClothings/MenShoes/ms2.jpg" },
    { id: 16, name: "Luxe Cotton Summer Dress (Sale)", type: "sale", sub: "women-sale", price: "$99.00", image: "WomenClothings/WomenDresses/wd1.jpg" }
];


// ==========================================================================
// 2. DYNAMIC CATEGORY LOADER & FILTER ENGINE
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // ১. URL থেকে Query Parameters (?type=... & sub=...) রিড করা
    const urlParams = new URLSearchParams(window.location.search);
    const categoryType = urlParams.get('type'); 
    const subCategory = urlParams.get('sub');   

    // DOM Elements সিলেক্ট করা
    const titleElement = document.getElementById("category-title");
    const productGrid = document.getElementById("category-product-grid");

    // যদি আমরা category.html পেজে থাকি, তবেই এই ডাইনামিক রেন্ডারিং লজিক কাজ করবে
    if (productGrid) {
        
        // যদি URL-এ কোনো ক্যাটাগরি না থাকে (ডিফল্ট ব্যাকআপ)
        if (!categoryType) {
            if (titleElement) titleElement.textContent = "VYLE COLLECTION";
            renderProducts(productsDatabase, productGrid);
            return;
        }

        // ২. পেজের টাইটেল ডাইনামিক সেট করা (যেমন: MEN, WOMEN, বা MEN - RUNNING)
        let displayTitle = categoryType.toUpperCase();
        if (subCategory) {
            displayTitle += ` — ${subCategory.toUpperCase().replace('-', ' ')}`;
        }
        if (titleElement) {
            titleElement.textContent = displayTitle;
        }

        // ৩. ডেটাবেস থেকে ইউজার যে লিংকে ক্লিক করেছে সেই অনুযায়ী ফিল্টার করা
        const filteredProducts = productsDatabase.filter(product => {
            if (subCategory) {
                // মেইন ক্যাটাগরি এবং সাব-ক্যাটাগরি দুইটাই মিলতে হবে
                return product.type === categoryType && product.sub === subCategory;
            } else {
                // শুধু মেইন ক্যাটাগরি মিললেই হবে
                return product.type === categoryType;
            }
        });

        // ৪. ফিল্টার করা ডাটা স্ক্রিনে রেন্ডার করা
        renderProducts(filteredProducts, productGrid);
    }
});


// ==========================================================================
// 3. REUSABLE PRODUCT CARD RENDER FUNCTION
// ==========================================================================
function renderProducts(productsList, targetGrid) {
    // যদি ওই ক্যাটাগরিতে কোনো প্রোডাক্ট না থাকে
    if (productsList.length === 0) {
        targetGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 0;">
                <p style="font-size: 16px; color: #888; font-weight: 400; letter-spacing: 1px;">
                    No products available in this premium collection yet.
                </p>
            </div>`;
        return;
    }

    // লুপ চালিয়ে আপনার লাক্সারি CSS গ্রিড অনুযায়ী HTML কার্ড জেনারেট করা
    targetGrid.innerHTML = productsList.map(product => `
        <div class="product-card" style="cursor: pointer;">
            <div class="img-box">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <p>${product.name}</p>
            <span class="price">${product.price}</span>
        </div>
    `).join('');
}