let cart = [];

// AGGIUNGI AL CARRELLO
function addToCart() {
    const qty = Number(document.getElementById("qty").value);
    const price = 3;

    cart.push({ qty, price });

    updateCart();
    showAddedBanner();
}

// AGGIORNA CARRELLO
function updateCart() {
    let total = 0;
    let text = "";

    cart.forEach(item => {
        total += item.qty * item.price;
        text += `${item.qty} x Vasetto<br>`;
    });

    document.getElementById("cartItems").innerHTML =
        text || "Nessun prodotto";

    document.getElementById("total").innerText =
        "Totale: €" + total;
}

// BANNER "AGGIUNTO AL CARRELLO"
function showAddedBanner() {
    let banner = document.getElementById("cartBanner");

    if (!banner) {
        banner = document.createElement("div");
        banner.id = "cartBanner";
        banner.innerText = "Aggiunto al carrello ✔️";
        document.body.appendChild(banner);

        banner.style.position = "fixed";
        banner.style.top = "20px";
        banner.style.left = "20px";
        banner.style.background = "gold";
        banner.style.color = "#8B0000";
        banner.style.padding = "12px 20px";
        banner.style.borderRadius = "8px";
        banner.style.fontWeight = "bold";
        banner.style.zIndex = "9999";
        banner.style.transition = "0.3s";
    }

    banner.style.opacity = "1";

    setTimeout(() => {
        banner.style.opacity = "0";
    }, 1500);
}

// CHECKOUT
function checkout() {
    window.location.href = "checkout.html";
}

// SCROLL HERO BUTTON
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}
