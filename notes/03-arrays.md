# 03 · Arrays

[← Truthy and falsy](02-truthy-falsy.md) · [Visual lab](../arrays.html) · [Assessment](../assessments/index.html#03)

## 1. Create, read and identify arrays

```js
const products = ["iPhone", "Samsung", "iPad", "MacBook"];
products[0];                   // "iPhone"
products[products.length - 1]; // "MacBook"
products[4];                   // undefined
products.at(-1);              // "MacBook"
typeof products;               // "object"
Array.isArray(products);       // true
```

| Index | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Product | iPhone | Samsung | iPad | MacBook |
| Negative index with .at() | -4 | -3 | -2 | -1 |

The last index is length − 1. Ordinary bracket indexing does not count backwards: `products[-1]` is undefined for this array. A comma in `console.log(a, b)` prints two values; use `a + b` to add numbers.

## 2. Adding, removing and replacing

| Method | Action | Returned value |
|---|---|---|
| push(items) | Add at end | New length |
| unshift(items) | Add at start | New length |
| pop() | Remove last | Removed value (undefined if empty) |
| shift() | Remove first | Removed value (undefined if empty) |
| array[index] = newValue | Replace existing element | Assigned value |

All modify the original array. push and unshift accept multiple items. pop and shift ignore arguments.

```mermaid
flowchart LR
    A["10, 20, 30"] -->|push 40| B["10, 20, 30, 40"]
    B -->|shift| C["20, 30, 40"]
    C -->|unshift 5| D["5, 20, 30, 40"]
    D -->|pop| E["5, 20, 30"]
```

```js
const products = ["iPhone", "Samsung", "iPad"];
products.push("MacBook");    // returns 4
products.shift();            // returns "iPhone"
products[0] = "Google Pixel";
products.unshift("AirPods");
products.pop();
console.log(products);       // ["AirPods", "Google Pixel", "iPad"]
```

A const array can be mutated; the variable cannot be reassigned to a different array.

## 3. slice vs splice

| | slice(start, end) | splice(start, deleteCount, ...items) |
|---|---|---|
| Meaning of second argument | End index, excluded | Number to remove |
| Mutates original | No | Yes |
| Return value | New extracted array | Array of removed elements |
| Add/replace | No | Yes |

```js
let numbers = [10, 20, 30, 40, 50];
let a = numbers.slice(1, 3);  // [20, 30]
let b = numbers.splice(1, 3); // [20, 30, 40]
console.log(numbers);         // [10, 50]
```

For the original five-element array:
- `slice(-2)` → [40, 50]
- `slice(-2, -1)` → [40]
- `at(-2)` → 40
- `slice()` → shallow copy of entire array

Splice can insert without deleting: `products.splice(2, 0, "AirPods")`. Negative start positions count from the end; if deleteCount is omitted, splice removes through the end. An explicit zero deleteCount removes nothing.

## 4. Search and duplicate prevention

```js
const products = ["iPhone", "Samsung", "iPad"];
products.indexOf("iPhone");  // 0
products.indexOf("Sony");    // -1
products.includes("iPhone"); // true
products.lastIndexOf("iPad");// 2
```

```mermaid
flowchart TD
    A["Search product"] --> B{"cart.includes(product)?"}
    B -- Yes --> C["Already in cart"]
    B -- No --> D["cart.push(product)"]
```

**Do not use if(index) to test indexOf.** Zero is falsy, and -1 is truthy! Use `index !== -1`, or `includes()` if you only need a Boolean. Searches are case-sensitive. With duplicates, indexOf finds the first, and lastIndexOf the last. Both return -1 if absent.

## 5. Combine and destructure

```js
const a = [10, 20];
const b = [30, 40];

const flat = [...a, ...b]; // [10, 20, 30, 40]
const other = a.concat(b, 50); // [10, 20, 30, 40, 50]
const nested = [a, b]; // [[10, 20], [30, 40]]
nested[1][0]; // 30: select the second inner array, then its first element
```

```js
const prices = [100, 200, 300, 400, 500];
const [first, , third, ...remaining] = prices;
// first: 100, third: 300, remaining: [400, 500]
```

Spread unpacks; rest collects. Destructuring does not remove the elements from the source array.

## 6. References, shallow copies and deep copies

```mermaid
flowchart TD
    A["a"] --> X["Original array"]
    B["b = a"] --> X
    C["c = [...a]"] --> Y["New outer array"]
```

```js
let a = [10, 20, 30];
let b = a;
let c = [...a];
b.push(40);
c.push(50);
console.log(a, b, c); // [10,20,30,40], [10,20,30,40], [10,20,30,50]
```

Copy timing matters: c was copied before 40 was added.

For `a = [[10,20],[30,40]]`:

| b assignment | Same outer? | Same inner? |
|---|---|---|
| b = a | Yes | Yes |
| b = [...a] | No | Yes |
| b = a.slice() | No | Yes |
| b = structuredClone(a) | No | No |

```mermaid
flowchart TD
    A["Original outer array"] --> X["Shared inner array: 10,20"]
    A --> Y["Shared inner array: 30,40"]
    B["Shallow copy outer array"] --> X
    B --> Y
    C["Deep copy outer array"] --> U["Independent inner array: 10,20"]
    C --> V["Independent inner array: 30,40"]
```

Strict equality between arrays checks object identity, not contents. structuredClone makes an independent copy of ordinary nested arrays; it supports many structured data types, but not arbitrary functions or DOM nodes.

## 7. Strings and arrays

```js
let tags = "Apple,Mobile,Refurbished";
let list = tags.split(",");
list.push("Sale");
const index = list.indexOf("Mobile");
if (index !== -1) list.splice(index, 1);
tags = list.join(",");
console.log(tags); // "Apple,Refurbished,Sale"
```

join converts an array into a string; split is a **string** method that returns an array. Separators are literal for these examples.

## 8. Sorting and reversing

```js
const prices = [250, 50, 100, 75, 200];
const costs = [...prices];
costs.sort((a, b) => a - b);
// prices: [250,50,100,75,200]
// costs: [50,75,100,200,250]
```

Default sort compares string representations: [9,100,2,20,11] becomes [100,11,2,20,9]. A numeric comparator returns a negative value (a before b), zero (equal ordering) or a positive value (b before a). Ascending: a−b; descending: b−a. reverse reverses the existing order; it does not sort. Both sort and reverse mutate and return the same array reference.

## 9. Fill and create

```js
let stock = [10, 20, 30, 40, 50];
let result = stock.fill(0, 1, 3);
// stock and result: [10,0,0,40,50]
// stock === result: true

Array.from("Shopify"); // ["S","h","o","p","i","f","y"]
Array.from({ length: 3 }).fill(0); // [0,0,0]
```

fill(value, start, end) excludes the end, mutates and returns the original array. Array.from creates a fresh array from iterable or array-like inputs; for a length-only object, its elements are undefined.

## Mutating methods at a glance

| Method | Mutates? | Return |
|---|---|---|
| push, unshift | Yes | New length |
| pop, shift | Yes | Removed element |
| splice | Yes | Removed elements (array) |
| sort, reverse, fill | Yes | Same array |
| slice, concat | No | New shallow array |
| indexOf, lastIndexOf | No | Index or -1 |
| includes | No | Boolean |
| at | No | Element or undefined |
| join | No | String |
| split (string method) | No | Array |
| Array.from | Creates | New array |

## Recall mistakes to avoid

- Check the value returned by a method separately from the modified array.
- When removing/inserting items, recalculate their indexes.
- Use indexOf !== -1, never an unqualified truthiness check for existence.
- slice and fill exclude the end; splice uses a delete count.
- Spread copies the outer array only; nested references can be shared.
- Default sort is string-based. Copy first if the input must remain unchanged.

## Practice

- Run [examples](../examples/03-arrays.js).
- Type [coding exercises](../exercises/03-arrays.js) before viewing [solutions](../solutions/03-arrays.js).
- Open the [interactive arrays lab](../arrays.html).
- Take [Topic 03 practice or mock test](../assessments/index.html#03).

Callback-based array methods such as map, filter, reduce and forEach will be covered in Topic 05, after functions.
