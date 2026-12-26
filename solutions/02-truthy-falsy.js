"use strict";

function register(username) {
    return !username ? "Name is required." : "Welcome, " + username;
}

function memberTotal(isMember, cartTotal) {
    let discount = 0;
    if (isMember && cartTotal >= 100) {
        discount = 15;
    }
    return cartTotal - (cartTotal * discount) / 100;
}

function productDisplay(productImage, stock) {
    return {
        displayImage: productImage || "placeholder.jpg",
        displayStock: stock ?? "Unknown"
    };
}

if (require.main === module) {
    console.log(true, false, false, 0, 50, "", 0, 100); // predictions
    console.log(register(""));
    console.log(register("Guest"));
    console.log(memberTotal(true, 120)); // 102
    console.log(memberTotal(false, 120)); // 120
    console.log(memberTotal(true, 80)); // 80
    console.log(productDisplay("", 0));
}
module.exports = { register, memberTotal, productDisplay };
