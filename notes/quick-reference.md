# Quick reference & mistake tracker

[← Study roadmap](../README.md)

## Recall these rules

| Concept | Remember |
|---|---|
| `+` | If either primitive operand is a string, concatenate (after conversion). |
| `-`, `*`, `/` | Numeric conversion in the simple examples studied. |
| `Number()` | Convert the whole value; empty string and null become 0. |
| `parseInt()`, `parseFloat()` | Parse a numeric prefix; integer vs decimal. |
| `NaN` | Invalid numeric value, typeof is "number". |
| `undefined` | No assigned/available value in many contexts. |
| `===` | Strict equality, no type coercion. |
| `!`, `!!` | Reverse truthiness; convert to Boolean. |
| `&&` | First falsy operand, otherwise last operand. |
| `\|\|` | First truthy operand, otherwise last operand. |
| `??` | Use fallback only for null or undefined. |
| `if / else if` | First truthy branch only. |
| Separate `if` statements | Each condition is checked independently. |

## Mistakes to watch for

These are useful reminders from our practice.

- [ ] **Hardcoded arithmetic** — use `price * quantity`, not `100 * 3`.
- [ ] **Undeclared variables** — declare `let finalTotal` or `const finalTotal`.
- [ ] **Boolean arithmetic** — true becomes 1, false becomes 0 in ordinary numeric arithmetic.
- [ ] **NaN type** — `typeof NaN` is "number", not "NaN" or "undefined".
- [ ] **Different data types** — `5 === "5"` is false. Convert input, then compare it to the threshold.
- [ ] **Incorrect branch order** — check the highest discount threshold first.
- [ ] **Syntax** — write `else if (condition) { ... }`, including both parentheses.
- [ ] **Boundary cases** — `qty >= 5` includes 5; `qty > 5` does not.
- [ ] **Independent vs chained conditions** — two separate true if blocks can both execute.
- [ ] **Quoted variable names** — `console.log("cartTotal")` prints text; `console.log(cartTotal)` prints the value.
- [ ] **Spelling** — `cartToral` and `cartTotal` are different names.
- [ ] **String truthiness** — `"false"`, `"0"`, and `" "` are truthy; only the empty string is falsy.
- [ ] **NOT vs loose inequality** — `!username` is not the same as `username != false`.
- [ ] **Short-circuit results** — `false && 50` returns false, `10 && 50` returns 50, `false || ""` returns an empty string.
- [ ] **Nullish coalescing** — `null ?? 100` and `undefined ?? 100` both return 100.

## Before starting the project

1. Can I explain the expected type of each input?
2. Have I converted numeric form data intentionally?
3. Did I check invalid input before using it?
4. Are discount thresholds in the correct order, including exact boundary values?
5. Do I need a Boolean test, a truthy fallback, or a nullish fallback?
6. Did I test empty, zero, missing and valid values?

## Topic 03 — Arrays: common traps

- [ ] Last index is length - 1, not length. Use at(-1) for negative indexing.
- [ ] push/unshift return length, pop/shift return the removed item (arguments ignored).
- [ ] After adding/removing an element, recalculate indexes.
- [ ] slice(start,end) excludes end and makes a shallow copy; splice(start,count) mutates and returns removed items.
- [ ] indexOf returns 0 for a match at the first index and -1 for missing. Compare to -1 explicitly.
- [ ] Assignment shares a reference; spread and slice separate only the outer array; structuredClone separates ordinary nested arrays.
- [ ] sort(), reverse() and fill() mutate and return the original array; default sort is string-based, and fill excludes the end index.
- [ ] join makes a string; split makes an array.
- [ ] [a,b] nests arrays; [...a,...b] combines their elements.

[Arrays visual lab](../arrays.html) · [Topic 03 assessment](../assessments/index.html#03)

## Topic 04 — Functions: common traps

- [ ] Missing arguments are undefined; default parameters replace undefined only, not null, false, 0 or "".
- [ ] null * 100 is 0; undefined * 100 is NaN.
- [ ] Use parameter names rather than hardcoding discounts.
- [ ] console.log prints; return supplies a value and exits; no return means undefined.
- [ ] `(a,b) => a*b` returns the product; `(a,b) => { a*b; }` returns undefined.
- [ ] typeof f is "function"; typeof f() describes the returned value.
- [ ] let inside the function creates a local binding; assignment can change an outer binding.
- [ ] Rest is always an array; passing an array without spread produces a nested rest array.
- [ ] Function declarations are hoisted; var starts undefined; let/const have TDZ (even typeof throws).
- [ ] Pass greet as a callback; greet() executes immediately.
- [ ] Each closure factory call creates independent state; aliases share the same closure.
- [ ] An IIFE executes immediately. Its local variables remain scoped.
- [ ] Passing arrays to functions shares the array reference; spread creates a shallow copy.
- [ ] Recursion requires a reachable base case (countdown by two may skip zero).

[Functions visual lab](../functions.html) · [Topic 04 assessment](../assessments/index.html#04)
