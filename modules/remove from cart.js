const cart = require("../data/cart");

function removeFromCart(id) {
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id == id) {
            cart.splice(i, 1);
            console.log("Product Removed");
            break;
        }
    }
}

module.exports = removeFromCart;