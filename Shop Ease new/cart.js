/* Cart and Checkout Script for ShopEase */

function getAggregatedCart() {
    let grouped = [];
    cart.forEach(item => {
        let existing = grouped.find(i => i.name === item.name);
        if (existing) {
            existing.quantity += 1;
        } else {
            grouped.push({ ...item, quantity: 1 });
        }
    });
    return grouped;
}

function loadCart() {
    if (document.getElementById("cartList")) {
        let html = "";
        let groupedCart = getAggregatedCart();
        groupedCart.forEach((item) => {
            html += `
            <div class="cart-item">
                <img src="${item.img}">
                <div>
                    <h3>${item.name}</h3>
                    <p>Price: ₹${item.price}</p>
                </div>
                <div style="display:flex; align-items:center; gap:10px;">
                    <input type="number" min="1" value="${item.quantity}" onchange="updateQuantity('${item.name.replace(/'/g, "\\'")}', this.value)" style="width: 60px; padding: 5px; border: 1px solid #ccc; border-radius: 4px;">
                    <button class="remove-btn" onclick="removeGroupedCartItem('${item.name.replace(/'/g, "\\'")}')">Remove</button>
                </div>
            </div>
            `;
        });
        document.getElementById("cartList").innerHTML = html;
        document.getElementById("cartTotal").innerText = total;
    }
}

function updateQuantity(name, newQty) {
    newQty = parseInt(newQty);
    if (isNaN(newQty) || newQty < 1) {
        loadCart();
        return;
    }

    let productTemplate = cart.find(item => item.name === name);
    if (!productTemplate) return;

    let currentQty = cart.filter(item => item.name === name).length;

    if (newQty > currentQty) {
        let diff = newQty - currentQty;
        for (let i = 0; i < diff; i++) {
            cart.push(productTemplate);
            total += productTemplate.price;
        }
    } else if (newQty < currentQty) {
        let diff = currentQty - newQty;
        for (let i = 0; i < diff; i++) {
            let idx = cart.findIndex(item => item.name === name);
            if (idx > -1) {
                total -= cart[idx].price;
                cart.splice(idx, 1);
            }
        }
    }

    const badge = document.getElementById('cartBadge');
    if (badge) badge.innerText = cart.length;

    localStorage.setItem("cartItems", JSON.stringify(cart));
    localStorage.setItem("cartTotal", total);
    loadCart();
}

function removeGroupedCartItem(name) {
    let itemsToRemove = cart.filter(item => item.name === name);
    itemsToRemove.forEach(item => {
        let idx = cart.findIndex(i => i.name === name);
        if (idx > -1) {
            total -= cart[idx].price;
            cart.splice(idx, 1);
        }
    });

    const badge = document.getElementById('cartBadge');
    if (badge) badge.innerText = cart.length;

    localStorage.setItem("cartItems", JSON.stringify(cart));
    localStorage.setItem("cartTotal", total);
    loadCart();
}

function goToCheckout() {
    localStorage.setItem("cartItems", JSON.stringify(cart));
    localStorage.setItem("cartTotal", total);
    window.location.href = "checkout.html";
}

// Wait until DOM is ready to load cart on the cart page
if (document.getElementById("cartList")) {
    loadCart();
}

// Checkout Logic
function loadOrder() {
    if (document.getElementById("orderItems")) {
        let html = "";
        let groupedCart = getAggregatedCart();
        groupedCart.forEach(item => {
            html += `
            <div class="checkout-item">
            <img src="${item.img}">
            <div>
            <h4>${item.name}</h4>
            <p>₹${item.price} x ${item.quantity}</p>
            </div>
            </div>
            `;
        });

        document.getElementById("orderItems").innerHTML = html;
        document.getElementById("orderTotal").innerText = total;
    }
}

if (document.getElementById("orderItems")) {
    loadOrder();
}


function placeOrder() {
    let name = document.getElementById("name").value;
    let phone = document.getElementById("mobile").value;
    let address = document.getElementById("address").value;

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    if (name === "" || phone === "" || address === "") {
        alert("Please fill all details");
        return;
    }

    alert("Order placed successfully 🎉");

    localStorage.removeItem("cartItems");
    localStorage.removeItem("cartTotal");

    window.location.href = "index.html";
}
