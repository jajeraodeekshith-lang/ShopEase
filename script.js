/* Shared Script for ShopEase */

/* HERO SLIDER (index.html) */
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlides() {
    if (slides.length === 0) return; // Only run on index page
    slides.forEach(s => s.style.display = "none");
    index++;
    if (index > slides.length) {
        index = 1;
    }
    slides[index - 1].style.display = "block";
}

if (slides.length > 0) {
    setInterval(showSlides, 4000);
}

// Ensure the local storage for cart is accessible everywhere
let cart = JSON.parse(localStorage.getItem("cartItems")) || [];
let total = Number(localStorage.getItem("cartTotal")) || 0;

function goToCart() {
    window.location.href = "cart.html";
}

// Authentication check
window.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    // Update the right part of the navbar
    const navRight = document.querySelector('.nav-right');
    if (navRight) {
        // Find existing login button
        const loginBtns = Array.from(navRight.querySelectorAll('a')).filter(a => a.getAttribute('href') === 'login.html' || a.textContent.trim().toLowerCase() === 'login');

        if (isLoggedIn) {
            loginBtns.forEach(btn => btn.style.display = 'none'); // Hide login btn
            
            // Add modern Shopping Bag Icon and Logout Button
            const authSection = document.createElement('div');
            authSection.style.display = 'flex';
            authSection.style.alignItems = 'center';
            authSection.style.gap = '20px';
            authSection.style.marginLeft = '15px';
            
            authSection.innerHTML = `
                <div onclick="goToCart()" style="cursor: pointer; position: relative; display: flex; align-items: center; justify-content: center; width: 45px; height: 45px; border-radius: 50%; background: #f8f9fa; transition: background 0.3s; box-shadow: 0 2px 5px rgba(0,0,0,0.05);" onmouseover="this.style.background='#eee'" onmouseout="this.style.background='#f8f9fa'">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                    <span id="cartBadge" style="position: absolute; top: -2px; right: -2px; background: #ff4d6d; color: white; border-radius: 50%; padding: 2px 6px; font-size: 11px; font-weight: bold; border: 2px solid white;">${cart.length}</span>
                </div>
                <button onclick="logout()" class="shop-btn" style="border:none; cursor:pointer; background: #222;">Logout</button>
            `;
            navRight.appendChild(authSection);
        }
    }
});

function logout() {
    localStorage.setItem('isLoggedIn', 'false');
    window.location.href = 'index.html';
}
