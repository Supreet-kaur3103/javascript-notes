"use strict";
// Write each function by hand before opening the solutions.
// Use return rather than console.log inside your functions to enable testing.

// 1. Return [first, last, length] for a nonempty array, without hardcoded indexes.
function arraySummary(items) {
  // TODO
}
// Expected: [100,150,5]
console.log(arraySummary([100,250,50,400,150]));

// 2. Add newProduct only if it isn't already present. Return the updated cart.
function addUnique(cart, newProduct) {
  // TODO
}
// Expected: ["iPhone","iPad","MacBook"]
console.log(addUnique(["iPhone","iPad"],"MacBook"));

// 3. Remove target from a copy, if it exists. Preserve the original.
function removeProduct(products, target) {
  // TODO
}
console.log(removeProduct(["iPhone","Samsung","iPad"],"Samsung")); // ["iPhone","iPad"]

// 4. Convert comma-separated tags into an array, add "Sale" if absent,
// remove "Mobile" if present, then join into a string.
function updateTags(tags) {
  // TODO
}
console.log(updateTags("Apple,Mobile,Refurbished")); // Apple,Refurbished,Sale

// 5. Sort prices numerically from low to high without changing the input.
function sortedPrices(prices) {
  // TODO
}
console.log(sortedPrices([250,50,100,75,200])); // [50,75,100,200,250]

// 6. Deep-copy nested product categories, then add product to categoryIndex.
// Keep the original inner and outer arrays unchanged. Assume a valid index.
function addToCategory(categories, categoryIndex, product) {
  // TODO
}
console.log(addToCategory([["iPhone"],["iPad","Surface"]],1,"MacBook"));
// Expected: [["iPhone"],["iPad","Surface","MacBook"]]
