"use strict";
// Mixed challenge: storefront checkout with basic form validation.
//
// Rules:
// 1. Reject empty/whitespace-only price and quantity before converting.
// 2. Convert input strings using Number().
// 3. Require a finite, non-negative price and a positive integer quantity.
// 4. Give members spending £100 or more a 15% discount; no discount otherwise.
// 5. Use a "Guest" fallback for missing/empty names, and preserve a zero stock value.
// 6. If input is valid, return a result object with name, total and displayStock.
//    Round total to two decimal places. Otherwise return { error: "Invalid input" }.
//
// Test cases:
// checkout({ price: "50", quantity: "3", isMember: true, name: "", stock: 0 })
// => { name: "Guest", total: 127.5, displayStock: 0 }
// checkout({ price: "50", quantity: "1", isMember: false, name: "Sam" })
// => { name: "Sam", total: 50, displayStock: "Unknown" }
// checkout({ price: "abc", quantity: "2", isMember: true })
// => { error: "Invalid input" }

function checkout(input) {
    // TODO: write your logic here.
}

console.log(checkout({ price: "50", quantity: "3", isMember: true, name: "", stock: 0 }));
