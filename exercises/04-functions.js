"use strict";
// Complete one exercise at a time. Run: node exercises/04-functions.js
// 1. Use defaults and implicit return; do not hardcode values.
const calculateTotal=(price,quantity=1,discount=0)=>{
    // TODO
};
console.log(calculateTotal(100,3,10)); // 270
console.log(calculateTotal(100)); // 100
console.log(calculateTotal(100,2,null)); // 200

// 2. Early return. Return, don't log.
function stockStatus(stock){
    // TODO
}
console.log(stockStatus(0)); // Out of stock
console.log(stockStatus(10)); // Available

// 3. Use rest and return [customer, prices, prices.length].
function summarize(customer,...prices){
    // TODO
}
console.log(summarize("Supreet",100,200,300)); // ["Supreet",[100,200,300],3]
console.log(summarize("Guest")); // ["Guest",[],0]

// 4. Execute the operation function with a and b and return its result.
function calculate(a,b,operation){
    // TODO
}
const multiply=(a,b)=>a*b;
console.log(calculate(10,5,multiply)); // 50
console.log(calculate(100,20,(a,b)=>a-b)); // 80

// 5. Return a function remembering num. Uncomment tests after implementing.
function createMultiplier(num){
    // TODO
}
// const double=createMultiplier(2),triple=createMultiplier(3);
// console.log(double(10),triple(10),double(50)); // 20 30 100
// console.log(createMultiplier(5)(10)); // 50

// 6. Create independent private counters. Uncomment tests after implementing.
function createCart(){
    // TODO
}
// const cartA=createCart(),cartB=createCart();
// console.log(cartA(),cartA(),cartB(),cartA(),cartB()); // 1 2 1 3 2

// 7. Immutable cart update: original must not be mutated.
function addProduct(products,product){
    // TODO
}
const cart=["iPhone","iPad"];
const newCart=addProduct(cart,"MacBook");
console.log(cart,newCart,cart===newCart); // two separate arrays, false

// 8. Implement factorial for nonnegative integers. Base case: n === 0.
function factorial(n){
    // TODO
}
console.log(factorial(4)); // 24

// 9. Return positive values descending by 2. Base case: n <= 0.
function countdown(n){
    // TODO
}
console.log(countdown(5)); // [5,3,1]
console.log(countdown(6)); // [6,4,2]
