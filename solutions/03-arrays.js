"use strict";
function arraySummary(items) {
  return [items[0], items[items.length-1], items.length];
}
function addUnique(cart,newProduct) {
  if(!cart.includes(newProduct)) cart.push(newProduct);
  return cart;
}
function removeProduct(products,target) {
  const copy = [...products];
  const i = copy.indexOf(target);
  if(i!==-1) copy.splice(i,1);
  return copy;
}
function updateTags(tags) {
  const items = tags === "" ? [] : tags.split(",");
  if(!items.includes("Sale")) items.push("Sale");
  const i = items.indexOf("Mobile");
  if(i!==-1) items.splice(i,1);
  return items.join(",");
}
function sortedPrices(prices) {
  return [...prices].sort((a,b)=>a-b);
}
function addToCategory(categories,categoryIndex,product) {
  const copy = structuredClone(categories);
  copy[categoryIndex].push(product);
  return copy;
}
if(require.main===module){
  console.log(arraySummary([100,250,50,400,150]));
  console.log(addUnique(["iPhone","iPad"],"MacBook"));
  console.log(removeProduct(["iPhone","Samsung","iPad"],"Samsung"));
  console.log(updateTags("Apple,Mobile,Refurbished"));
  console.log(sortedPrices([250,50,100,75,200]));
  console.log(addToCategory([["iPhone"],["iPad","Surface"]],1,"MacBook"));
}
module.exports={arraySummary,addUnique,removeProduct,updateTags,sortedPrices,addToCategory};
