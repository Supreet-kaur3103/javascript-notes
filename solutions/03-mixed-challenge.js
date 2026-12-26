"use strict";

function checkout({ price, quantity, isMember, name, stock }) {
    // The practice scenario models price and quantity as strings from form fields.
    if (typeof price !== "string" || typeof quantity !== "string" ||
        !price.trim() || !quantity.trim()) {
        return { error: "Invalid input" };
    }
    const numericPrice = Number(price);
    const qty = Number(quantity);
    if (!Number.isFinite(numericPrice) || numericPrice < 0 ||
        !Number.isInteger(qty) || qty <= 0) {
        return { error: "Invalid input" };
    }
    const subtotal = numericPrice * qty;
    if (!Number.isFinite(subtotal)) return { error: "Invalid input" };
    const discount = isMember === true && subtotal >= 100 ? 15 : 0;
    const total = Number((subtotal - (subtotal * discount) / 100).toFixed(2));
    return {
        name: (typeof name === "string" && name.trim()) || "Guest",
        total,
        displayStock: stock ?? "Unknown"
    };
}

if (require.main === module) {
    console.log(checkout({ price: "50", quantity: "3", isMember: true, name: "", stock: 0 }));
    console.log(checkout({ price: "50", quantity: "1", isMember: false, name: "Sam" }));
    console.log(checkout({ price: "abc", quantity: "2", isMember: true }));
}
module.exports = { checkout };
