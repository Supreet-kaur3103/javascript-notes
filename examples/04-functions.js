"use strict";
// Run: node examples/04-functions.js
function calculateTotal(price,quantity=1,discount=0){
    return price*quantity*(1-discount/100);
}
console.log("Defaults:",calculateTotal(100,3,10),calculateTotal(100),calculateTotal(100,undefined),calculateTotal(100,null));
function logPrice(){console.log(100);}
const price=logPrice();
console.log("No return:",price,price+5);
const multiply=(a,b)=>a*b;
const missingReturn=(a,b)=>{a*b;};
console.log("Arrow:",multiply(5,2),missingReturn(5,2));
let outerPrice=100;
function local(){let outerPrice=200;return outerPrice;}
console.log("Shadowing:",outerPrice,local(),outerPrice);
function collect(...items){return items;}
const prices=[100,200,300];
console.log("Rest:",collect(prices),collect(...prices),collect());
console.log("Hoisting:",typeof declared);
function declared(){return 100;}
console.log("Function vs value:",typeof declared,typeof declared());
function calculate(a,b,operation){return operation(a,b);}
console.log("Callback:",calculate(10,5,multiply),calculate(10,5,(a,b)=>a+b));
function createMultiplier(num){return total=>total*num;}
const double=createMultiplier(2),triple=createMultiplier(3);
console.log("Closure:",double(10),triple(10),double(50),createMultiplier(5)(10));
function createCart(){let count=0;return ()=>++count;}
const cartA=createCart(),cartB=createCart();
console.log("Counters:",cartA(),cartA(),cartB(),cartA(),cartB());
(()=>{const price=200;console.log("IIFE local:",price);})();
const cart=["iPhone","iPad"];
function addProduct(products,product){return [...products,product];}
const newCart=addProduct(cart,"MacBook");
console.log("Immutable:",cart,newCart,cart===newCart);
function factorial(n){if(n===0)return 1;return n*factorial(n-1);}
function countdown(n){if(n<=0)return [];return [n,...countdown(n-2)];}
console.log("Recursion:",factorial(4),countdown(5));
