"use strict";
const calculateTotal=(price,quantity=1,discount=0)=>price*quantity*(1-discount/100);
function stockStatus(stock){if(stock<=0)return "Out of stock";return "Available";}
function summarize(customer,...prices){return [customer,prices,prices.length];}
function calculate(a,b,operation){return operation(a,b);}
const multiply=(a,b)=>a*b;
function createMultiplier(num){return total=>total*num;}
function createCart(){let count=0;return ()=>++count;}
function addProduct(products,product){return [...products,product];}
function factorial(n){if(n===0)return 1;return n*factorial(n-1);}
function countdown(n){if(n<=0)return [];return [n,...countdown(n-2)];}
const double=createMultiplier(2),triple=createMultiplier(3);
const cartA=createCart(),cartB=createCart();
const cart=["iPhone","iPad"],newCart=addProduct(cart,"MacBook");
console.log(calculateTotal(100,3,10),calculateTotal(100),calculateTotal(100,2,null));
console.log(stockStatus(0),stockStatus(10));
console.log(summarize("Supreet",100,200,300),summarize("Guest"));
console.log(calculate(10,5,multiply),calculate(100,20,(a,b)=>a-b));
console.log(double(10),triple(10),double(50),createMultiplier(5)(10));
console.log(cartA(),cartA(),cartB(),cartA(),cartB());
console.log(cart,newCart,cart===newCart);
console.log(factorial(4),countdown(5),countdown(6));
