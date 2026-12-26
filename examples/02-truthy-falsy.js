"use strict";

console.log("\n1. Boolean conversion");
for (const value of [false, "false", 0, "0", "", " ", undefined, null, NaN, [], {}]) {
    console.log(value, "=>", Boolean(value));
}

console.log("\n2. NOT and double NOT");
console.log(!0); // true
console.log(!!0); // false
console.log(!"false"); // false
console.log(!!"false"); // true
console.log(!undefined); // true
console.log(!!NaN); // false

console.log("\n3. Registration");
let username = "";
if (!username) {
    console.log("Name is required.");
} else {
    console.log("Welcome, " + username);
}

console.log("\n4. Membership");
let isMember = true;
let cartTotal = 120;
let discount = 0;
if (isMember && cartTotal >= 100) {
    discount = 15;
}
cartTotal -= (cartTotal * discount) / 100;
console.log(cartTotal); // 102

console.log("\n5. Short-circuit operators");
console.log(0 || 100); // 100
console.log("Hello" || "World"); // "Hello"
console.log(false && 50); // false
console.log(true && 50); // 50
console.log("" || "Guest"); // "Guest"
console.log(10 && 20); // 20
console.log(false || ""); // "" (blank console line)

console.log("\n6. Nullish fallback");
console.log(0 ?? 100); // 0
console.log(null ?? 100); // 100
console.log(undefined ?? 100); // 100
console.log(false ?? true); // false
console.log("" ?? "Guest"); // "" (blank console line)
console.log(NaN ?? 50); // NaN
