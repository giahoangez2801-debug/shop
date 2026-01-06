let cart = JSON.parse(localStorage.getItem("cart")) || [];

function buy(name, price) {
    const item = cart.find(p => p.name === name);

    if (item) {
        item.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }

    renderCart();
    saveCart();
}

function renderCart() {
    const ul = document.getElementById("cart");
    ul.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;

        ul.innerHTML += `
            <li>
                ${item.name} - ${item.qty} x ${item.price} đ
                <button onclick="changeQty('${item.name}', 1)">+</button>
                <button onclick="changeQty('${item.name}', -1)">-</button>
            </li>
        `;
    });

    document.getElementById("total").innerText = total;
}

function changeQty(name, amount) {
    const item = cart.find(p => p.name === name);
    item.qty += amount;

    if (item.qty <= 0) {
        cart = cart.filter(p => p.name !== name);
    }

    renderCart();
    saveCart();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

renderCart();
