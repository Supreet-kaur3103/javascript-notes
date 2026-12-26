"use strict";

console.log("\n1. Implicit coercion");
console.log("10" + 5 + 2); // "1052"
console.log(10 + 5 + "2"); // "152"
console.log("10" - 5 + 2); // 7
console.log(true + true); // 2
console.log(10 + false); // 10

console.log("\n2. Explicit conversion");
console.log(Number("50px")); // NaN
console.log(parseInt("50.99px", 10)); // 50
console.log(parseFloat("50.99px")); // 50.99
console.log(parseInt("£50", 10)); // NaN
console.log(Number("")); // 0
console.log(Number(null)); // 0
console.log(Number(undefined)); // NaN

console.log("\n3. NaN and undefined");
let a;
let b = a * 10;
console.log(a); // undefined
console.log(b); // NaN
console.log(typeof a); // "undefined"
console.log(typeof b); // "number"
console.log(Number.isNaN(b)); // true

console.log("\n4. Equality");
console.log(10 == "10"); // true
console.log(10 === "10"); // false
console.log(true == 1); // true
console.log(false === 0); // false
console.log(null == undefined); // true
console.log(NaN === NaN); // false

console.log("\n5. Checkout");
let price = "250";
let delivery = "10";
let discount = "20";
console.log(price + delivery - discount); // 24990
console.log(Number(price) + Number(delivery) - Number(discount)); // 240

console.log("\n6. Discount branches");
let qty = 12;
let discountPercent = 0;
if (qty >= 10) {
    discountPercent = 20;
} else if (qty >= 5) {
    discountPercent = 10;
}
console.log(discountPercent); // 20

console.log("\n7. Independent conditions");
let score = 0;
if (true) score += 10;
if (true) score += 20;
console.log(score); // 30
