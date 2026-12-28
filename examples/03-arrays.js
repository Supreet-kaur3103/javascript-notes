"use strict";
console.log("\n1. Index, length and type");
const prices = [100,250,50,400,150];
console.log(prices[0], prices[prices.length-1], prices.at(-1), prices[-1], prices.length);
console.log(typeof prices, Array.isArray(prices));

console.log("\n2. Mutation and return values");
const nums = [10,20,30];
console.log("push:", nums.push(40), nums);
console.log("pop:", nums.pop(2), nums);
console.log("unshift:", nums.unshift(5), nums);
console.log("shift:", nums.shift(), nums);

console.log("\n3. Slice versus splice");
const array = [10,20,30,40,50];
console.log(array.slice(1,3), array);
console.log(array.slice(-2), array.at(-2));
console.log(array.splice(1,3), array);
const catalogue = ["iPhone","Samsung","iPad","MacBook"];
catalogue.splice(1,1,"Google Pixel");
catalogue.splice(2,0,"AirPods");
catalogue.splice(4,1);
console.log(catalogue);

console.log("\n4. Search");
console.log(catalogue.indexOf("iPhone"), catalogue.indexOf("Sony"), catalogue.includes("iPhone"));
const fruit = ["Apple","Mango","Apple","Orange","Apple"];
console.log(fruit.indexOf("Apple"), fruit.lastIndexOf("Apple"));

console.log("\n5. Combine and nested arrays");
const a = [10,20], b = [30,40];
console.log(a.concat(b,50), [...a,...b], [a,b], [a,b][1][0]);
const [first, , third, ...remaining] = prices;
console.log(first, third, remaining);

console.log("\n6. References and copies");
const original = [10,20,30];
const reference = original;
const copy = [...original];
reference.push(40);
copy.push(50);
console.log(original, reference, copy, original===reference, original===copy);
const nested = [[10,20],[30,40]];
const shallow = [...nested];
const deep = structuredClone(nested);
shallow[0].push(50);
console.log(nested, shallow, deep, nested[0]===shallow[0], nested[0]===deep[0]);

console.log("\n7. String and array conversion");
let tags = "Apple,Mobile,Refurbished";
let list = tags.split(",");
list.push("Sale");
const i = list.indexOf("Mobile");
if(i!==-1) list.splice(i,1);
console.log(list.join(","));

console.log("\n8. Sort, reverse and fill");
const values = [9,100,2,20,11];
console.log([...values].sort(), [...values].sort((a,b)=>a-b), [...values].reverse());
const stock = [10,20,30,40,50];
const filled = stock.fill(0,1,3);
console.log(stock, filled, stock===filled);
console.log(Array.from("Shopify"), Array.from({length:3}).fill(0));
