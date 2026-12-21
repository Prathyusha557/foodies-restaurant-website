
let cart = [];
let total = 0;

function addToCart(name, price) {

    cart.push({ name, price });
    total += price;

    updateCart();

    alert(name + " added to cart!");
}

function updateCart() {

    document.getElementById("cart-count").innerText =
        "Total Items: " + cart.length;

    document.getElementById("cart-total").innerText =
        "Total Amount: ₹" + total;

    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    cart.forEach(function(item) {

        let li = document.createElement("li");

        li.innerText = item.name + " - ₹" + item.price;

        cartItems.appendChild(li);

    });
}

function clearCart() {

    cart = [];
    total = 0;

    updateCart();

}

