# Add the next JavaScript topic

The portal is intentionally data-driven so you can grow from 2 topics to a full study handbook.

## Example: add Topic 03 — Arrays

1. Add your notes to `notes/03-arrays.md`.
2. Optionally add `examples/03-arrays.js`, `exercises/03-arrays.js` and `solutions/03-arrays.js`.
3. Copy `assessments/banks/TEMPLATE.js` to `assessments/banks/03-arrays.js`.
4. Replace every sample question with your own arrays questions, use unique IDs, and set `window.REVISION_BANKS["03"]`.
5. In `assessments/topics.js`, replace the existing arrays placeholder with real metadata:

```js
{ id: "03",
  title: "Arrays",
  description: "Indexes, length, methods and practical examples.",
  bank: "banks/03-arrays.js",
  lab: "../index.html#arrays",
  notes: "../notes/03-arrays.md",
  exercise: "../exercises/03-arrays.js",
  questionCount: 30,
  codingCount: 2
}
```

Use actual question counts. If you have no dedicated lab/exercise yet, link to the relevant study notes rather than a file that does not exist.

6. Add the visual lab section to `index.html` with ID `arrays` if desired, and include a link to the portal:

```html
<a class="primary" href="assessments/index.html#03">Take Topic 03 assessment</a>
```

7. Add a link to the assessment at the end of the topic notes and update the README roadmap.
8. Run the test suite and try the new bank locally in a browser; then commit.

## Bank data format

Each bank is a classic JavaScript file, so the portal can load it even using relative local file URLs (no fetch or bundler).

A theory question is an array:

```js
[
  "03-01",               // unique ID (never reuse a previous question ID)
  "Array indexes",       // concept for the score breakdown
  "Output",              // Output, Debug, Reasoning, or another short label
  "console.log([10, 20][1]);", // prompt
  ["10", "20", "undefined", "Error"], // answer choices
  1,                    // zero-based index of the correct option
  "Arrays are zero-indexed, so index 1 is the second item."
]
```

Give each item at least two distinct options and exactly one correct answer. For output questions, represent string outputs using quotation marks and use comma-separated typed values for multiple console arguments.

A coding task is an object with:

- `id`: unique stable identifier.
- `skill`: topic sub-concept.
- `title`, `instructions`: concise task and input/output requirements.
- `functionName`: exact function name expected.
- `starter`: starter function code as a string.
- `tests`: array of objects with `args` (array of actual JavaScript values) and `expected`.
- `solution`: correct example function code.
- `explanation`: short explanation.

The runner compares primitives and ordinary arrays/objects, including NaN and undefined, with small numeric rounding tolerance. Keep challenges synchronous for the current worker runner. Use VS Code for asynchronous projects or DOM tasks; for future topics, the theory assessment can still check asynchronous and DOM concepts without executing them in the worker. A topic can set `coding: []` if its tasks need the browser DOM or another environment.

## Test writing guidance

Use a mixture of:
- direct recall;
- normal output prediction;
- trick questions about types and boundary cases;
- debugging syntax and logic;
- multiple valid-looking code options with one correct answer;
- actual function-writing challenges with normal, edge and boundary test cases.

Keep tricky questions relevant to material already studied. Do not treat JavaScript quirks as substitutes for practical coding.

## Git workflow

```bash
git status
git add .
git commit -m "Add topic 03 arrays and assessment"
git push
```
