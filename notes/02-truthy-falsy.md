# 02 · Truthy, falsy & logical operators

[← Topic 1](01-type-coercion.md) · [Study roadmap](../README.md)

**Goal:** Understand how JavaScript decides whether a condition is truthy, combines conditions, and chooses fallback values.

## 1. Truthiness

An if statement automatically checks the Boolean interpretation of its condition.

These ordinary JavaScript values are falsy:

| Falsy value | Meaning |
|---|---|
| `false` | Boolean false |
| `0`, `-0`, `0n` | Numeric zero, negative zero, BigInt zero |
| `""` | Empty string |
| `undefined` | Undefined |
| `null` | Null |
| `NaN` | Invalid numeric value |

Everything else is truthy in ordinary JavaScript, including negative numbers, non-empty strings, empty arrays and empty objects. The browser's legacy `document.all` is an unusual falsy object.

```mermaid
flowchart TD
    A["false (boolean)"] --> B["Falsy"]
    C["'false' (string)"] --> D["Truthy"]
    E["'' (empty string)"] --> F["Falsy"]
    G["' ' (one space)"] --> H["Truthy"]
```

The content of a non-empty string does not change its truthiness.

```js
Boolean(false);   // false
Boolean("false"); // true
Boolean(0);       // false
Boolean("0");     // true
Boolean("");      // false
Boolean(" ");     // true
Boolean([]);      // true
Boolean({});      // true
```

## 2. Logical NOT and double NOT

`!` converts a value to Boolean and reverses it. `!!` gives the same result as `Boolean(value)`.

```mermaid
flowchart LR
    A["'Hello' (truthy)"] --> B["! = false"] --> C["!! = true"]
    D["NaN (falsy)"] --> E["! = true"] --> F["!! = false"]
```

| Expression | Result |
|---|---|
| `!0` | true |
| `!!0` | false |
| `!"false"` | false |
| `!!"false"` | true |
| `!undefined` | true |
| `!!NaN` | false |

### Registration example

```js
let username = "";

if (!username) {
    console.log("Name is required.");
} else {
    console.log("Welcome, " + username);
}
```

For a real form, use `!username.trim()` if whitespace-only names must be rejected. For basic truthiness, use `!username`, not `username != false`: loose comparison can reject strings like `"0"` unexpectedly.

## 3. AND and OR

| A | B | A && B | A OR B |
|---|---|---|---|
| false | false | false | false |
| false | true | false | true |
| true | false | false | true |
| true | true | true | true |

For Boolean conditions, AND (`&&`) requires both conditions to be true. OR (`||`) requires at least one.

### Membership discount

```js
let isMember = true;
let cartTotal = 120;
let discount = 0;

if (isMember && cartTotal >= 100) {
    discount = 15;
}

cartTotal -= (cartTotal * discount) / 100;
console.log(cartTotal); // 102
```

## 4. Short-circuit evaluation — return values, not always booleans

```mermaid
flowchart TD
    A["left && right"] --> B{"Is left falsy?"}
    B -- Yes --> C["Return left (skip right)"]
    B -- No --> D["Evaluate and return right"]
    E["left OR right"] --> F{"Is left truthy?"}
    F -- Yes --> G["Return left (skip right)"]
    F -- No --> H["Evaluate and return right"]
```

| Expression | Returned value |
|---|---|
| `0 && 50` | 0 |
| `0 \|\| 50` | 50 |
| `10 && 50` | 50 |
| `10 \|\| 50` | 10 |
| `false \|\| ""` | `""` |
| `"Hello" && false` | false |
| `false && 50` | false, not 0 |
| `"Hello" \|\| "World"` | `"Hello"` |
| `"" \|\| "Guest"` | `"Guest"` |

**Golden rule:** Truthiness guides the decision, but the original operand is returned, without converting the returned value into Boolean.

```js
let productImage = "";
let displayImage = productImage || "placeholder.jpg";
console.log(displayImage); // "placeholder.jpg"
```

## 5. Nullish coalescing (??)

Only `null` and `undefined` trigger the fallback. Zero, false, empty strings and NaN are preserved.

```mermaid
flowchart TD
    A["left ?? right"] --> B{"Is left null or undefined?"}
    B -- Yes --> C["Evaluate and return right"]
    B -- No --> D["Return left"]
```

| Left value | `left \|\| 100` | `left ?? 100` |
|---|---|---|
| 0 | 100 | 0 |
| false | 100 | false |
| `""` | 100 | `""` |
| NaN | 100 | NaN |
| null | 100 | 100 |
| undefined | 100 | 100 |

For example, a product's stock count of zero must not be replaced with a positive default. Use a clear unknown-state fallback for missing inventory:

```js
let stock = 0;
console.log(stock || "Unknown"); // "Unknown" (wrong for known zero)
console.log(stock ?? "Unknown"); // 0
```

Note: `??` does not validate NaN or other invalid data. Mixing it directly with `&&` or `||` requires parentheses.

## Practise

- [Run examples](../examples/02-truthy-falsy.js).
- [Type your own solutions](../exercises/02-truthy-falsy.js).
- [Compare with answers afterwards](../solutions/02-truthy-falsy.js).
- [Mixed project challenge](../exercises/03-mixed-challenge.js).

## Topic assessment

[Open the dedicated assessment portal](../assessments/index.html#02) in your local browser or on GitHub Pages. Practice for immediate feedback or choose a timed/untimed mock test.
