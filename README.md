# JavaScript Notes · Visual learning & assessments

A growing JavaScript learning repository for frontend and Shopify development.

**Repository:** [Supreet-kaur3103/javascript-notes](https://github.com/Supreet-kaur3103/javascript-notes)

**Study method:** Visualise → Predict → Type → Run → Explain → Apply → Test.

## Start learning

| Topic | Visual notes | Practise | Assessment portal |
|---|---|---|---|
| 01 · Type coercion & conversion | [Notes](notes/01-type-coercion.md) | [Examples](examples/01-type-coercion.js) · [Exercises](exercises/01-type-coercion.js) · [Solutions](solutions/01-type-coercion.js) | [Topic 01 test](assessments/index.html#01) |
| 02 · Truthy, falsy & logical operators | [Notes](notes/02-truthy-falsy.md) | [Examples](examples/02-truthy-falsy.js) · [Exercises](exercises/02-truthy-falsy.js) · [Solutions](solutions/02-truthy-falsy.js) | [Topic 02 test](assessments/index.html#02) |
| 03 · Arrays | [Notes](notes/03-arrays.md) · [Visual lab](arrays.html) | [Examples](examples/03-arrays.js) · [Exercises](exercises/03-arrays.js) · [Solutions](solutions/03-arrays.js) | [Topic 03 test](assessments/index.html#03) |
| 04 · Functions and parameters | [Notes](notes/04-functions.md) · [Visual lab](functions.html) | [Examples](examples/04-functions.js) · [Exercises](exercises/04-functions.js) · [Solutions](solutions/04-functions.js) | [Topic 04 test](assessments/index.html#04) |

- [Mistake tracker and cheat sheet](notes/quick-reference.md)
- [Mixed coding challenge](exercises/03-mixed-challenge.js) · [Solution](solutions/03-mixed-challenge.js)
- [How to add a new topic](ADD-TOPIC.md)

## Open the interactive learning portal

Extract the ZIP and open **`index.html`** in a browser. Use the Visual Lab for the interactive examples, then click the topic's assessment button. To go straight to tests, open **`assessments/index.html`**.

You can also run the site with VS Code's Live Server extension. No npm install, server, API key or database is required. GitHub's source viewer does not run HTML/JavaScript: enable GitHub Pages if you want a hosted interactive version.

```mermaid
flowchart LR
    A["Visual notes"] --> B["Interactive lab"] --> C["VS Code exercises"] --> D["Topic practice"] --> E["Mock test"] --> F["Review mistakes"]
    F --> G["Retry missed questions"] --> E
```

## Assessment portal

Each topic has its own question bank. The current banks contain:

| Topic | Theory, output & debugging | Coding tasks | Total |
|---|---:|---:|---:|
| Type coercion & conversion | 34 | 2 | 36 |
| Truthy, falsy & logical operators | 34 | 3 | 37 |
| Arrays | 46 | 6 | 52 |
| Functions and parameters | 46 | 9 | 55 |
| **Total** | **160** | **20** | **180** |

- **Practice mode:** all questions, immediate explanations, unlimited retries.
- **Mock test:** choose 10, 20 or the full bank of theory questions plus coding tasks; answer options and theory questions are shuffled. Optional timer, flag questions, navigate freely before submitting.
- **Coding tasks:** type a function and run multiple test cases using a dedicated browser worker. The runner has a 2.5-second timeout. Run only code you wrote yourself. If your browser blocks workers, use VS Code for the exercises instead.
- **Results:** percentage score, 80% mock pass mark, concept-by-concept performance, original answer, correct answer, explanation and example code solutions.
- **Targeted retakes:** practise only missed or unanswered questions from a completed attempt.
- **Local progress:** completed attempts, best mock score and last missed questions are stored in the current browser when local storage is available. A test in progress is **not** restored after reload or closing the page. Results do not sync across computers or accounts.
- **Transparent grading:** each question or fully passing code task earns one point. All code test cases must pass to earn that point. Tests and answers are in the repository; this is a self-study tool, not a secure examination platform.

## Planned learning topics

- [x] 01 — Type coercion & conversion
- [x] 02 — Truthy, falsy & logical operators
- [x] 03 — Arrays
- [x] 04 — Functions and parameters
- [ ] 05 — Array methods
- [ ] 06 — Objects
- [ ] 07 — Closures and lexical scope
- [ ] 08 — Synchronous and asynchronous JavaScript
- [ ] 09 — V8 engine and event loop
- [ ] 10 — Callbacks and callback hell
- [ ] 11 — Promises and Promise methods
- [ ] 12 — Async / await
- [ ] 13 — API calls and HTTP methods
- [ ] 14 — DOM manipulation and pagination
- [ ] 15 — OOJS and constructor functions
- [ ] 16 — Prototypes and array prototypes
- [ ] 17 — call, apply, bind and this
- [ ] 18 — Prototype chaining and inheritance
- [ ] 19 — ES6 classes

Checked topics have notes and assessments available; passing the mock is recorded separately in the portal.

## Code in VS Code

Open the extracted `javascript-notes` folder in VS Code. With Node.js 18+ installed:

```bash
node examples/01-type-coercion.js
node examples/02-truthy-falsy.js
node examples/03-arrays.js
node examples/04-functions.js
node --test tests/*.test.js
```

If your shell does not expand the wildcard, use both explicit filenames:

```bash
node --test tests/revision.test.js tests/assessment.test.js
```

Try the exercise files before opening the solutions. The real-world examples are simplified educational logic, not production-grade checkout implementations.

## Publish to your GitHub repository

The ZIP contains the original local Git history plus an update for the new portal. The origin is already configured:

```bash
git remote -v
git status
git log --oneline
git push -u origin main
```

Create an empty GitHub repository named `javascript-notes` under `Supreet-kaur3103` if it does not yet exist. The remote is `https://github.com/Supreet-kaur3103/javascript-notes.git`. No remote changes have been made by the assistant. Sign in if Git asks.

**Do not force-push** if the remote already has independent commits. If you previously uploaded the first ZIP using a browser rather than pushing its Git history, use the existing clone and copy in the revised source files (without the new ZIP's `.git` folder), commit and push. If the remote already has the first ZIP's original commit via Git, this updated local history can fast-forward it.

If your extraction tool removed the hidden `.git` folder, initialise Git with `git init -b main`, add and commit the files, and configure the origin before pushing.

### Optional: GitHub Pages

In your repository, open **Settings → Pages** and, if your plan/repository supports Pages, choose **Deploy from a branch → main → /(root)**. Check the visibility settings before publishing. GitHub will provide the final Pages URL when deployment completes.

## Add future topics

Use [ADD-TOPIC.md](ADD-TOPIC.md) and the [bank template](assessments/banks/TEMPLATE.js). The portal reads the topic registry and loads each topic's question bank on demand. Adding a bank does not require editing the portal's scoring, navigation or report code.

Commit each new topic:

```bash
git add .
git commit -m "Add functions notes and assessment"
git push
```
