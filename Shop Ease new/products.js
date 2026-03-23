/* Products Script for ShopEase */

let products = [
    { name: "Tshirts", price: 1499, img: "https://i.pinimg.com/1200x/b6/32/b8/b632b823b3f409ab6f22953b3d31a473.jpg", desc: "Comfortable and trendy t-shirts available in various sizes." },
    { name: "Kurti sets", price: 899, img: "https://cdn.shopify.com/s/files/1/0572/5555/9212/files/WhatsApp_Image_2025-03-20_at_2.12.48_PM.jpg", desc: "Beautifully patterned Kurti set suitable for festive occasions." },
    { name: "Saree", price: 599, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4XG1RBQTFgb5O8lVeXrkpDTJ2bX96GSouKg&s", desc: "Traditional saree made of high-quality fabric." },
    { name: "Jeans", price: 1399, img: "https://spykar.com/cdn/shop/products/WDADO1BD027MidBlue_1.jpg", desc: "Classic fit jeans that promise extreme comfort." }
];

let menProducts = [
    { name: "Men T-Shirt", price: 799, img: "https://www.montecarlo.in/cdn/shop/files/224067112-1-38_1.jpg", desc: "Casual men's t-shirt perfect for daily wear." },
    { name: "Men Shirt", price: 1199, img: "https://cdn.shopify.com/s/files/1/0420/7073/7058/products/Snitch_Feb3rd_22_3994.jpg", desc: "Formal and semi-formal men's shirt." },
    { name: "Men Jeans", price: 1499, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV_GikVlxAYU4XFep7dYCzYu_Co2eDgm7jjg&s", desc: "Durable and stylish denim jeans for men." },
    { name: "Men Jacket", price: 2199, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA59vOeiYzRorcwwNNTA13tI-CfmLsx1JGQQ&s", desc: "Warm and trendy jacket for cold weather." }
];

let accessoriesProducts = [
    { name: "Handbag", price: 999, img: "https://m.media-amazon.com/images/I/61HOXaizGcL._AC_UY1000_.jpg", desc: "A stylish and durable handbag for everyday use. Made with premium materials." },
    { name: "Jewellery", price: 799, img: "https://amalfa.in/cdn/shop/files/Gold_Jewelry_Set_with_Crystal_Necklaces_and_Gemstone_Rings_Modern_Jewelry_for_Women.jpg", desc: "Elegant jewellery piece to match your favorite outfits." },
    { name: "Watch", price: 699, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0QUTWpeUkBVevxbxYL-pXzOa2BY0h5XZf9Q&s", desc: "Classic timepiece with high precision and durability." },
    { name: "Heels", price: 1299, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcRXlNARshQkFvmR0TyP02RksT-B6g56fpDg&s", desc: "Fashionable heels designed for both comfort and elegance." },
    { name: "Sunglasses", price: 499, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTljIJstikOR_DiZvqZWuxHNIidQmfPeL1QlQ&s", desc: "UV protection sunglasses for a cool and smart look." },
    { name: "Makeup Kit", price: 1099, img: "https://m.media-amazon.com/images/I/71xjVA9kC2L._AC_UF1000.jpg", desc: "All-in-one professional makeup kit." },
    { name: "Men Shoes", price: 1899, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFlWCeC3n1Kpxqx44RulptVRB6ODGRIU3fuw&s", desc: "Comfortable athletic and casual shoes." },
    { name: "Men Watch", price: 1299, img: "https://www.luxurygallery.in/cdn/shop/files/FCA12BSM.jpg", desc: "Premium men's watch to elevate your style." }
];

let electronicProducts = [
    { name: "Smartphone", price: 15999, img: "https://m.media-amazon.com/images/I/61amb0CfMGL._SL1500_.jpg", desc: "Latest smartphone with high-end camera and fast processor." },
    { name: "Laptop", price: 55999, img: "https://m.media-amazon.com/images/I/71jG+e7roXL._SL1500_.jpg", desc: "High-performance laptop for gaming and professional work." },
    { name: "Headphones", price: 1999, img: "https://m.media-amazon.com/images/I/61CGHv6kmWL._SL1500_.jpg", desc: "Noise-cancelling over-ear headphones with deep bass." },
    { name: "Smart Watch", price: 3499, img: "https://m.media-amazon.com/images/I/61ZjlBOp+rL._SL1500_.jpg", desc: "Feature-packed smartwatch with health tracking and notifications." },
    { name: "Bluetooth Speaker", price: 2499, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPzO2aUkPx4r1SIu1Q6_GPnQu-XQG-1F8Pow&s", desc: "Portable Bluetooth speaker with 12-hour battery life." },
    { name: "Tablet", price: 18999, img: "https://m.media-amazon.com/images/I/61NGnpjoRDL._SL1500_.jpg", desc: "Sleek and powerful tablet for entertainment and productivity." },
    { name: "Power Bank", price: 999, img: "https://loremflickr.com/500/500/powerbank", desc: "10000mAh fast-charging power bank for all devices." },
    { name: "Wireless Mouse", price: 599, img: "https://loremflickr.com/500/500/computer,mouse", desc: "Ergonomic wireless mouse with adjustable DPI." }
];

let applianceProducts = [
    { name: "Refrigerator", price: 25999, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAaWk2XvNxLTCMAsLm60VOidU_qarYNByjOg&s", desc: "Energy-efficient double door refrigerator with smart cooling." },
    { name: "Washing Machine", price: 18999, img: "https://5.imimg.com/data5/SELLER/Default/2023/7/326101249/SC/TH/BZ/41818140/lg-fhp1208z5p-fully-automatic-washing-machine-500x500.jpg", desc: "Fully automatic front-loading washing machine." },
    { name: "Microwave Oven", price: 8999, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1gspencattIo4bOH0BFCMKe-85rGOoxocRw&s", desc: "Convection microwave oven for baking, grilling, and reheating." },
    { name: "Air Conditioner", price: 32999, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVCbI6UmBPxeTAZNAxWuLbvhdNfuyYFDB5Yw&s", desc: "Split AC with inverter technology for fast and efficient cooling." },
    { name: "Mixer Grinder", price: 3499, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpLuGTxz2MYVwCEV1ZbdwNdHsnOzR5jK0LAw&s", desc: "Heavy-duty mixer grinder with 3 stainless steel jars." },
    { name: "Electric Kettle", price: 1299, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWZk9ZHy_8xyd4x08vPARf7Tw7X8tx18eYkA&s", desc: "Fast-boiling electric kettle with auto shut-off safety." },
    { name: "Vacuum Cleaner", price: 4599, img: "https://loremflickr.com/500/500/vacuum,cleaner", desc: "Powerful bagless vacuum cleaner for deep cleaning." },
    { name: "Air Purifier", price: 7999, img: "https://loremflickr.com/500/500/purifier", desc: "HEPA air purifier for clean and fresh indoor air." }
];

const allProductLists = {
    "products": products,
    "menProducts": menProducts,
    "electronicProducts": electronicProducts,
    "applianceProducts": applianceProducts,
    "accessoriesProducts": accessoriesProducts
};

let wishlist = [];

function displayProducts(list, id, cartFunc, wishFunc, categoryKey) {
    let html = "";
    if (document.getElementById(id)) {
        list.forEach((p, i) => {
            html += `
            <div class="card" style="cursor: pointer;">
            <img src="${p.img}" onclick="window.location.href='product-details.html?category=${categoryKey}&id=${i}'">
            <h3 onclick="window.location.href='product-details.html?category=${categoryKey}&id=${i}'">${p.name}</h3>
            <p class="price">₹${p.price}</p>
            <div class="wishlist">
            <button onclick="${cartFunc}(${i})" style="flex: 1;">Add to Cart</button>
            <button class="btn-wishlist" onclick="${wishFunc}(${i})" style="flex: 1;">♡ Wishlist</button>
            </div>
            </div>`;
        });
        document.getElementById(id).innerHTML = html;
    }
}

// Only run on the products page
if (document.getElementById('productList')) {
    displayProducts(products, "productList", "addToCart", "addToWish", "products");
    displayProducts(menProducts, "menProductList", "addToCartMen", "addToWishMen", "menProducts");
    displayProducts(accessoriesProducts, "accessoryProductList", "addToCartAccessories", "addToWishAccessories", "accessoriesProducts");
    displayProducts(electronicProducts, "electronicProductList", "addToCartElectronics", "addToWishElectronics", "electronicProducts");
    displayProducts(applianceProducts, "applianceProductList", "addToCartAppliance", "addToWishAppliance", "applianceProducts");

    // Handle filtering by category from home page
    const filterParam = new URLSearchParams(window.location.search).get('filter');
    if (filterParam) {
        const sections = ['section-women', 'section-men', 'section-accessories', 'section-electronics', 'section-appliances'];
        sections.forEach(id => {
            if (document.getElementById(id)) {
                document.getElementById(id).style.display = 'none';
            }
        });

        if (filterParam === 'electronics' && document.getElementById('section-electronics')) {
            document.getElementById('section-electronics').style.display = 'block';
        } else if (filterParam === 'appliances' && document.getElementById('section-appliances')) {
            document.getElementById('section-appliances').style.display = 'block';
        } else if (filterParam === 'fashion') {
            if (document.getElementById('section-women')) document.getElementById('section-women').style.display = 'block';
            if (document.getElementById('section-men')) document.getElementById('section-men').style.display = 'block';
        } else if (filterParam === 'accessories' && document.getElementById('section-accessories')) {
            document.getElementById('section-accessories').style.display = 'block';
        }
    }
}

// DEAL OF THE DAY (Index Page)
function renderDealSection(containerId, productsList, categoryKey, cartFuncName, wishFuncName, itemIndices) {
    if (document.getElementById(containerId)) {
        let html = "";
        itemIndices.forEach(index => {
            const p = productsList[index];
            html += `
            <div class="card" style="cursor: pointer;">
            <img src="${p.img}" onclick="window.location.href='product-details.html?category=${categoryKey}&id=${index}'">
            <h3 onclick="window.location.href='product-details.html?category=${categoryKey}&id=${index}'">${p.name}</h3>
            <p class="price">
                <span style="text-decoration: line-through; color: #999; font-size: 14px; margin-right: 5px;">₹${Math.round(p.price * 1.5)}</span>
                <span style="color: #e63956; font-weight: bold;">₹${p.price}</span>
            </p>
            <div class="wishlist">
            <button onclick="${cartFuncName}(${index})" style="flex: 1;">Add to Cart</button>
            <button class="btn-wishlist" onclick="${wishFuncName}(${index})" style="flex: 1;">♡ Wishlist</button>
            </div>
            </div>`;
        });
        document.getElementById(containerId).innerHTML = html;
    }
}

// Render Fashion Deals
if (document.getElementById('dealOfTheDayList')) {
    let fashionHtml = "";
    // 2 women's, 2 men's
    const fashionDeals = [
        { product: products[0], index: 0, cat: "products", cart: "addToCart", wish: "addToWish" },
        { product: products[1], index: 1, cat: "products", cart: "addToCart", wish: "addToWish" },
        { product: menProducts[1], index: 1, cat: "menProducts", cart: "addToCartMen", wish: "addToWishMen" },
        { product: menProducts[3], index: 3, cat: "menProducts", cart: "addToCartMen", wish: "addToWishMen" }
    ];

    fashionDeals.forEach(deal => {
        const p = deal.product;
        fashionHtml += `
        <div class="card" style="cursor: pointer;">
        <img src="${p.img}" onclick="window.location.href='product-details.html?category=${deal.cat}&id=${deal.index}'">
        <h3 onclick="window.location.href='product-details.html?category=${deal.cat}&id=${deal.index}'">${p.name}</h3>
        <p class="price">
            <span style="text-decoration: line-through; color: #999; font-size: 14px; margin-right: 5px;">₹${Math.round(p.price * 1.5)}</span>
            <span style="color: #e63956; font-weight: bold;">₹${p.price}</span>
        </p>
        <div class="wishlist">
        <button onclick="${deal.cart}(${deal.index})" style="flex: 1;">Add to Cart</button>
        <button class="btn-wishlist" onclick="${deal.wish}(${deal.index})" style="flex: 1;">♡ Wishlist</button>
        </div>
        </div>`;
    });
    document.getElementById('dealOfTheDayList').innerHTML = fashionHtml;
}

// Render Other Deals
renderDealSection('dealElectronicsList', electronicProducts, 'electronicProducts', 'addToCartElectronics', 'addToWishElectronics', [0, 1, 2, 3]);
renderDealSection('dealAccessoriesList', accessoriesProducts, 'accessoriesProducts', 'addToCartAccessories', 'addToWishAccessories', [0, 1, 4, 5]);
renderDealSection('dealAppliancesList', applianceProducts, 'applianceProducts', 'addToCartAppliance', 'addToWishAppliance', [0, 1, 2, 3]);

function updateCartDOM() {
    if (document.getElementById("cartItems")) {
        let list = "";
        cart.forEach((item, i) => {
            list += `<li>${item.name} - ₹${item.price} <button onclick="removeItem(${i})">X</button></li>`;
        });
        document.getElementById("cartItems").innerHTML = list;
    }
    if (document.getElementById("total")) {
        document.getElementById("total").innerText = total;
    }
    // Update local storage
    localStorage.setItem("cartItems", JSON.stringify(cart));
    localStorage.setItem("cartTotal", total);
}

function addToCart(i) { cart.push(products[i]); total += products[i].price; updateCartDOM(); alert(products[i].name + " added!"); }
function addToCartMen(i) { cart.push(menProducts[i]); total += menProducts[i].price; updateCartDOM(); alert(menProducts[i].name + " added!"); }
function addToCartAccessories(i) { cart.push(accessoriesProducts[i]); total += accessoriesProducts[i].price; updateCartDOM(); alert(accessoriesProducts[i].name + " added!"); }
function addToCartElectronics(i) { cart.push(electronicProducts[i]); total += electronicProducts[i].price; updateCartDOM(); alert(electronicProducts[i].name + " added!"); }
function addToCartAppliance(i) { cart.push(applianceProducts[i]); total += applianceProducts[i].price; updateCartDOM(); alert(applianceProducts[i].name + " added!"); }

function addToWish(i) { wishlist.push(products[i]); updateWish(); }
function addToWishMen(i) { wishlist.push(menProducts[i]); updateWish(); }
function addToWishAccessories(i) { wishlist.push(accessoriesProducts[i]); updateWish(); }
function addToWishElectronics(i) { wishlist.push(electronicProducts[i]); updateWish(); }
function addToWishAppliance(i) { wishlist.push(applianceProducts[i]); updateWish(); }

function updateWish() {
    if (document.getElementById("wishItems")) {
        let html = "";
        wishlist.forEach((item, i) => {
            html += `<li>${item.name} <button onclick="removeWish(${i})">X</button></li>`;
        });
        document.getElementById("wishItems").innerHTML = html;
    }
}

function removeWish(i) {
    wishlist.splice(i, 1);
    updateWish();
}

function removeItem(index) {
    if (cart.length > index) {
        total -= cart[index].price;
        cart.splice(index, 1);
        updateCartDOM();
    }
}

// Ensure the cart DOM initializes properly if we're on the products page
if (document.getElementById("cartItems")) {
    updateCartDOM();
}

// Product Details Logic
const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get('category');
const pIndex = urlParams.get('id');

if (document.getElementById('productDetail')) {
    if (category && allProductLists[category] && pIndex !== null) {
        const product = allProductLists[category][pIndex];

        if (product) {
            document.getElementById('productDetail').innerHTML = `
                  <div class="product-image">
                      <img src="${product.img}" alt="${product.name}">
                  </div>
                  <div class="product-info">
                      <h1>${product.name}</h1>
                      <div class="price">₹${product.price}</div>
                      <div class="description">
                          ${product.desc ? product.desc : 'No description available for this product. Premium quality guaranteed.'}
                      </div>
                      <div class="action-buttons">
                          <button class="btn-cart" onclick="addToCartDetail('${category}', ${pIndex})">Add to Cart</button>
                          <button class="btn-wishlist" onclick="alert('Added to Wishlist!')">♡ Wishlist</button>
                      </div>
                  </div>
              `;
        } else {
            showError();
        }
    } else {
        showError();
    }
}

function showError() {
    document.getElementById('productDetail').innerHTML = `<h2>Product not found</h2><a href="products.html" style="color:#ff4d6d">Return to Products</a>`;
}

function addToCartDetail(cat, i) {
    const product = allProductLists[cat][i];
    cart.push(product);
    total += product.price;

    updateCartDOM();
    alert(product.name + " added to Cart!");
}
