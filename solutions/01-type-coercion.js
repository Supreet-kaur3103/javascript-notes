"use strict";

function shoppingCart(price, quantity, delivery) {
    const totalCost = Number(price) * Number(quantity);
    return totalCost + Number(delivery);
}

function checkoutTotal(price, delivery, discount) {
    return Number(price) + Number(delivery) - Number(discount);
}

function tieredDiscount(price, quantity) {
    const qty = Number(quantity);
    const subtotal = price * qty;
    let discount;
    if (qty >= 10) {
        discount = 20;
    } else if (qty >= 5) {
        discount = 10;
    } else {
        discount = 0;
    }
    return subtotal - (subtotal * discount) / 100;
}

if (require.main === module) {
    // Prediction challenge answers
    console.log("1052", "152", 2, 10, NaN, 99, 99.99, "number", true, false);
    const total = shoppingCart("100", 3, 5);
    console.log(total, typeof total); // 305 number
    console.log(checkoutTotal("250", "10", "20")); // 240
    for (const qty of ["3", "5", "7", "10", "12"]) {
        console.log(qty, tieredDiscount(50, qty));
    }
}
module.exports = { shoppingCart, checkoutTotal, tieredDiscount };
