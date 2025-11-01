document.addEventListener("DOMContentLoaded", () => {

    const navButtons = document.querySelectorAll(".navBtn");
    navButtons.forEach(button => {
        button.addEventListener("click", () => {
            const target = button.getAttribute("data-target");
            if (target) window.location.href = target;
        });
    });

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartSection = document.getElementById("cart-section");
    const cartCount = document.getElementById("cartCount");
    const orderBtn = document.getElementById("orderBtn");
    const openCartBtn = document.getElementById("openCartBtn");

    function saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartDisplay();
    }

    function addToCart(name, price) {
        const item = cart.find(i => i.name === name);
        if (item) {
            item.qty++;
        } else {
            cart.push({ name: name, price: price, qty: 1 });
        }
        saveCart();
        alert(`✅ ${name} додано до кошика!`);
    }

    function removeFromCart(name) {
        cart = cart.filter(item => item.name !== name);
        saveCart();
    }

    function updateCartDisplay() {
        const cartItems = document.getElementById("cartItems");
        const totalPriceEl = document.getElementById("totalPrice");

        cartItems.innerHTML = "";
        let total = 0;

        cart.forEach(item => {
            total += item.price * item.qty;
            const div = document.createElement("div");
            div.classList.add("cart-item");
            div.innerHTML = `
                <span>${item.name} (${item.qty} шт)</span>
                <span>${item.price * item.qty} грн</span>
                <button>❌</button>
            `;
            div.querySelector("button").addEventListener("click", () => {
                removeFromCart(item.name);
            });
            cartItems.appendChild(div);
        });

        totalPriceEl.textContent = total + " грн";

        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        cartCount.textContent = totalItems;
    }

    document.querySelectorAll(".addToCart").forEach(btn => {
        btn.addEventListener("click", () => {
            const name = btn.getAttribute("data-name");
            const price = parseFloat(btn.getAttribute("data-price"));
            addToCart(name, price);
        });
    });

    openCartBtn.addEventListener("click", () => {
        if (cartSection.style.display === "none") {
            cartSection.style.display = "block";
            cartSection.style.opacity = 0;
            let opacity = 0;
            const fadeIn = setInterval(() => {
                opacity += 0.05;
                cartSection.style.opacity = opacity;
                if (opacity >= 1) clearInterval(fadeIn);
            }, 15);
        } else {
            cartSection.style.display = "none";
        }
    });

    orderBtn.addEventListener("click", () => {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        if (totalItems === 0) {
            alert("Ваш кошик пустий!");
        } else if (totalItems === 1) {
            alert("Ви успішно замовили 1 блюдо!");
            cart = [];
        } else {
            alert(`Ви успішно замовили ${totalItems} блюда!`);
            cart = [];
        }
        saveCart();
        cartSection.style.display = "none";
    });

    const themeBtn = document.getElementById("themeBtn");
    const footer = document.querySelector("footer");

    function setTheme(theme) {
        if (theme === "light") {
            document.body.classList.add("light-theme");
            themeBtn.style.backgroundColor = "#FFD580";
            themeBtn.style.color = "#1F1F2E";

            cartSection.style.backgroundColor = "#f0f0f0";
            cartSection.style.color = "#1F1F2E";

            footer.style.backgroundColor = "#f0f0f0";
            footer.style.color = "#1F1F2E";

            document.querySelectorAll(".cart").forEach(btn => {
                btn.style.backgroundColor = "#FFD580";
                btn.style.color = "#1F1F2E";
            });

        } else {
            document.body.classList.remove("light-theme");
            themeBtn.style.backgroundColor = "#44445A";
            themeBtn.style.color = "#FFD580";

            cartSection.style.backgroundColor = "#2A2B47";
            cartSection.style.color = "#FFD580";

            footer.style.backgroundColor = "#2A2B47";
            footer.style.color = "#FFD580";

            document.querySelectorAll(".cart").forEach(btn => {
                btn.style.backgroundColor = "#44445A";
                btn.style.color = "#FFD580";
            });
        }
        localStorage.setItem("theme", theme);
        updateCartDisplay();
    }

    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);

    themeBtn.addEventListener("click", () => {
        const currentTheme = document.body.classList.contains("light-theme") ? "light" : "dark";
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        setTheme(newTheme);
    });

    updateCartDisplay();
});
