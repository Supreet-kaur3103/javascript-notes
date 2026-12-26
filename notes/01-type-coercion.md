# 01 · Type coercion & conversion

[← Study roadmap](../README.md) · [Next: truthy & falsy](02-truthy-falsy.md)

**Goal:** Understand how JavaScript handles different data types, convert form inputs intentionally, and avoid unexpected calculations and comparisons.

## 1. Implicit vs explicit conversion

**Implicit** = JavaScript converts automatically. **Explicit** = you deliberately convert with a function.

```mermaid
flowchart TD
    A["String: 25"] --> C["Subtract 5"]
    B["Number: 5"] --> C
    C --> D["Implicit conversion: 25"]
    D --> E["Result: number 20"]
```

| Expression | Result | Type |
|---|---|---|
| `"10" + 5` | `"105"` | string |
| `"10" - 5` | `5` | number |
| `"10" * 5` | `50` | number |
| `"10" / 5` | `2` | number |
| `true + true` | `2` | number |
| `10 + false` | `10` | number |

When primitive operands include a string, `+` concatenates after conversion to string. With `-`, `*`, and `/`, these basic examples use numeric conversion. Arithmetic converts `true` to `1` and `false` to `0`.

JavaScript evaluates consecutive `+` operations left to right:

```mermaid
flowchart LR
    A["'10' + 5 + 2"] --> B["'105' + 2"] --> C["'1052' (string)"]
    D["10 + 5 + '2'"] --> E["15 + '2'"] --> F["'152' (string)"]
```

### Checkout example

```js
let price = "250";
let delivery = "10";
let discount = "20";

console.log(price + delivery - discount); // 24990
console.log(Number(price) + Number(delivery) - Number(discount)); // 240
```

Do not hardcode variable values when calculating. Use the variables themselves so the logic works for new input. Declare your variables with `let` or `const`.

## 2. Number(), parseInt(), parseFloat()

| Input | Number(value) | parseInt(value, 10) | parseFloat(value) |
|---|---:|---:|---:|
| `"99.99px"` | NaN | 99 | 99.99 |
| `"123.45"` | 123.45 | 123 | 123.45 |
| `"£100"` | NaN | NaN | NaN |
| `"100abc"` | NaN | 100 | 100 |
| `"abc100"` | NaN | NaN | NaN |
| `""` | 0 | NaN | NaN |
| `null` | 0 | NaN | NaN |
| `undefined` | NaN | NaN | NaN |
| `true` | 1 | NaN | NaN |
| `false` | 0 | NaN | NaN |

- **Number:** attempts to convert the whole value.
- **parseInt:** reads an integer prefix. Pass radix 10 when parsing ordinary decimal text.
- **parseFloat:** reads a floating-point numeric prefix, which may contain a decimal point.

```mermaid
flowchart TD
    A["'25.50px'"] --> B["Number"]
    A --> C["parseInt, radix 10"]
    A --> D["parseFloat"]
    B --> E["NaN"]
    C --> F["25"]
    D --> G["25.5"]
```

For real form validation, check for empty strings before using `Number()`; empty text is converted to zero. Check for invalid and non-finite numbers as appropriate.

## 3. NaN and undefined

**NaN** means Not a Number: a special value representing an invalid numeric result. Its type is **number**.

```mermaid
flowchart TD
    A["let a;"] --> B["a is undefined"]
    B --> C["a * 10"]
    C --> D["NaN"]
    D --> E["typeof result: number"]
    D --> F["Number.isNaN(result): true"]
```

```js
let price = "apple";
let result = Number(price);

console.log(result);               // NaN
console.log(typeof result);        // "number"
console.log(Number.isNaN(result)); // true
console.log(NaN === NaN);           // false
```

`undefined` is different: for example, a declared variable without an assigned value has the value undefined.

## 4. Loose vs strict equality

```mermaid
flowchart TD
    A["String '5' versus number 5"] --> B["Loose equality =="]
    A --> C["Strict equality ==="]
    B --> D["Coerce string to number"]
    D --> E["true"]
    C --> F["Different types"]
    F --> G["false"]
```

| Expression | Result |
|---|---|
| `5 == "5"` | true |
| `5 === "5"` | false |
| `true == 1` | true |
| `false === 0` | false |
| `null == undefined` | true |
| `null === undefined` | false |
| `"" == 0` | true |
| `NaN === NaN` | false |
| `[] === []` | false (different array references) |
| `[] == false` | true (coercion) |

Prefer `===` and `!==` in most application code unless you deliberately need loose comparison.

## 5. Conditional statements

Example: buy 5–9 items and get 10% off; buy at least 10 and get 20%.

```mermaid
flowchart TD
    A["Quantity"] --> B{"qty >= 10?"}
    B -- Yes --> C["discount = 20"]
    B -- No --> D{"qty >= 5?"}
    D -- Yes --> E["discount = 10"]
    D -- No --> F["discount = 0"]
    C --> G["Calculate final total"]
    E --> G
    F --> G
```

```js
let price = 50;
let quantity = "7";
let qty = Number(quantity);
let subtotal = price * qty;
let discount;

if (qty >= 10) {
    discount = 20;
} else if (qty >= 5) {
    discount = 10;
} else {
    discount = 0;
}

subtotal -= (subtotal * discount) / 100;
console.log(subtotal); // 315
```

| Quantity | Discount | Final total |
|---:|---:|---:|
| 3 | 0% | £150 |
| 5 | 10% | £225 |
| 7 | 10% | £315 |
| 10 | 20% | £400 |

**Order matters:** the first true condition wins. If you check `qty >= 5` first, a quantity of 12 receives the 10% discount instead of 20%.

### Independent if vs if / else if

```js
let score = 0;
if (true) score += 10;
if (true) score += 20;
console.log(score); // 30
```

Independent if blocks are each checked. In an if/else-if chain, remaining conditions are skipped after the first true branch.

## Practise

- [Run the examples](../examples/01-type-coercion.js).
- [Type your own solutions](../exercises/01-type-coercion.js).
- [Compare with answers only afterwards](../solutions/01-type-coercion.js).
- Open the interactive lab in your browser for the visual converters and conditional execution simulator.

## Topic assessment

[Open the dedicated assessment portal](../assessments/index.html#01) in your local browser or on GitHub Pages. Practice for immediate feedback or choose a timed/untimed mock test.
