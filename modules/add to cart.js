const products = require("../data/products");
const cart = require("../data/cart");

function addToCart(id) {
    for (let i = 0; i < products.length; i++) {
        if (products[i].id == id) {
            cart.push(products[i]);
            console.log("Product Added");
        }
    }
}

module.exports = addToCart;