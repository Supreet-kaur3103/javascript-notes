# Topic 04 — Functions and parameters

[Visual lab](../functions.html) · [Examples](../examples/04-functions.js) · [Exercises](../exercises/04-functions.js) · [Assessment](../assessments/index.html#04)

## 1. Function basics

A function holds reusable logic. Parameters receive values; arguments are the values passed in the call.

```js
function multiply(a, b) {
    return a * b;
}
multiply(5, 4);   // 20
multiply("5", 4); // 20 (coercion)
multiply(5);      // NaN (b is undefined)
```

```mermaid
flowchart LR
 A["Arguments: 5, 4"] --> B["Parameters: a = 5, b = 4"]
 B --> C["return a × b"]
 C --> D["20"]
```

## 2. Default parameters

```js
function calculateTotal(price, quantity = 1, discount = 0) {
    return price * quantity * (1 - discount / 100);
}
```

| Call | Result |
|---|---:|
| calculateTotal(100, 3, 10) | 270 |
| calculateTotal(100) | 100 |
| calculateTotal(100, undefined) | 100 |
| calculateTotal(100, 0) | 0 |
| calculateTotal(100, null) | 0 |
| calculateTotal(100, "2") | 200 |

Missing or explicit undefined activates a default. null, 0, false and empty strings are supplied values. Multiplication converts null, false and "" to 0. A null discount converts to 0 in arithmetic, so there is no discount.

## 3. Return vs console.log and early return

```js
function getPrice() {
    console.log(100);
}
let price = getPrice(); // prints 100; stores undefined
console.log(price + 5); // NaN
```

```js
function getPrice() {
    return 100;
}
let price = getPrice(); // stores 100; no output yet
console.log(price + 5); // 105
```

| console.log | return |
|---|---|
| Prints | Sends value to caller |
| Usually used to debug | Allows reuse in calculations |
| Does not return printed value | Immediately exits function |

```js
function checkStock(stock) {
    if (stock <= 0) return "Out of stock";
    return "Available";
}
```

Any statements after a guaranteed return on the same execution path are unreachable.

## 4. Declaration, expression and arrow syntax

```js
function add(a, b) { return a + b; }
```
```js
const add = function(a, b) { return a + b; };
```
```js
const add = (a, b) => { return a + b; };
```

Each snippet is independent. The short arrow form is:

```js
const add = (a, b) => a + b;
const bad = (a, b) => { a + b; }; // returns undefined
const getPrice = () => 100;
const double = price => price * 2;
```

One simple parameter can omit parentheses; zero, multiple, and default parameters need them. A braced body needs an explicit return. To implicitly return an object literal, wrap it in parentheses: `name => ({name})`.

## 5. Scope & shadowing

```js
let price = 100;
function updatePrice() {
    let price = 200;
    return price;
}
console.log(price, updatePrice(), price); // 100, 200, 100
```

```mermaid
flowchart TD
 A["Outer scope: price = 100"] --> B["Function scope: let price = 200"]
 B --> C["Return 200"]
 A --> D["Outer price remains 100"]
```

Without the inner let, assignment updates the outer variable. A locally declared variable is not directly accessible from outside its scope. let and const are also block-scoped.

## 6. Rest & spread

```js
function checkout(customer, ...prices) {
    return [customer, prices, prices.length];
}
checkout("Supreet", 100, 200); // ["Supreet", [100,200], 2]
checkout("Guest");            // ["Guest", [], 0]
```

```js
const prices = [100, 200, 300];
function collect(...items) { return items; }
collect(prices);    // [[100,200,300]] length 1
collect(...prices); // [100,200,300]   length 3
```

Rest collects arguments and must be last. Spread expands iterable values into arguments. An empty rest parameter is an empty array.

## 7. Hoisting and typeof

Before declaration/initialization:

| Declaration | typeof before | After initialization |
|---|---|---|
| function calculate() {} | "function" | "function" |
| const calculate = () => 100 | ReferenceError | "function" |
| let calculate = () => 100 | ReferenceError | "function" |
| var calculate = () => 100 | "undefined" | "function" |

A function declaration is available early. var is initialized to undefined; let and const bindings cannot be accessed during the Temporal Dead Zone. Even typeof throws for an uninitialized lexical binding.

```js
const calculate = () => 100;
typeof calculate;   // "function" (the function)
typeof calculate(); // "number"   (the returned value)
```

## 8. Callbacks and higher-order functions

```js
function greet() { console.log("Hello"); }
function process(callback) {
    console.log("Start");
    callback();
    console.log("End");
}
process(greet);   // Start, Hello, End
// process(greet()); // Hello, Start, then TypeError; End is unreachable
```

```mermaid
flowchart LR
 A["process(greet)"] --> B["Start"]
 B --> C["callback() → Hello"]
 C --> D["End"]
```

A higher-order function accepts and/or returns a function. A callback need not be asynchronous.

```js
function calculate(a, b, operation) {
    return operation(a, b);
}
calculate(10, 5, (a,b) => a*b); // 50
calculate(10, 5, (a,b) => { a*b; }); // undefined
```

## 9. Closures: returning functions

```js
function createMultiplier(num) {
    return total => total * num;
}
const double = createMultiplier(2);
const triple = createMultiplier(3);
double(10); // 20
triple(10); // 30
createMultiplier(5)(10); // 50
```

| Call | Remembered num | total | Result |
|---|---:|---:|---|
| createMultiplier(2) | 2 | — | Function |
| double(10) | 2 | 10 | 20 |
| triple(10) | 3 | 10 | 30 |
| double(50) | 2 | 50 | 100 |

```js
function createCart() {
    let count = 0;
    return () => ++count;
}
const a = createCart();
const b = createCart();
a(); // 1
a(); // 2
b(); // 1
a(); // 3
b(); // 2
```

Each factory call creates a new lexical environment. The returned function can remember variables from that environment even after its enclosing function has finished. Assigning b = a instead shares the same function and closure.

## 10. IIFE

```js
let price = 100;
(() => {
    let price = 200;
    console.log(price);
})(); // 200
console.log(price); // 100
```

Wrapping parentheses form a function expression; final parentheses immediately execute it. Useful for initializing a feature and keeping variables private.

## 11. Pure vs impure functions

A pure function produces the same output for the same inputs without externally observable side effects.

```js
const cart = ["iPhone", "iPad"];
function addProduct(products, product) {
    return [...products, product];
}
const newCart = addProduct(cart, "MacBook");
// cart: ["iPhone", "iPad"]
// newCart: ["iPhone", "iPad", "MacBook"]
// cart === newCart: false
```

Using products.push(product) instead mutates the original array. Both variables would reference the same array (=== true). Spread creates a shallow copy, not a deep one.

```mermaid
flowchart LR
 A["cart"] --> B["Original array"]
 C["newCart"] --> D["New array (with MacBook)"]
 B -. "spread" .-> D
```

## 12. Recursion

Recursive functions call themselves. A base case must eventually be reached.

```js
function factorial(n) {
    if (n === 0) return 1;
    return n * factorial(n - 1);
}
factorial(4); // 24
```

```mermaid
flowchart TD
 A["4 × factorial(3)"] --> B["4 × 3 × factorial(2)"]
 B --> C["4 × 3 × 2 × factorial(1)"]
 C --> D["4 × 3 × 2 × 1 × factorial(0)"]
 D --> E["4 × 3 × 2 × 1 × 1 = 24"]
```

For countdown by two, n === 0 misses zero when n starts odd. Use n <= 0 to stop at or below zero. Unbounded synchronous recursion eventually throws a RangeError.

## Before the mock

- [ ] Missing / undefined / null / zero: know which activate defaults.
- [ ] No return vs console output.
- [ ] Arrow braces require explicit return.
- [ ] typeof function vs typeof function().
- [ ] Scope: local declaration vs outer assignment.
- [ ] Rest collects; spread expands; no remaining args means [].
- [ ] Hoisting: declaration vs var vs let/const.
- [ ] Pass callback reference, not a premature invocation.
- [ ] Factory calls create independent closure state.
- [ ] Array mutation vs spread copy.
- [ ] Recursion must reach its base case.

[Take the Topic 04 assessment →](../assessments/index.html#04)
