# JavaScript Visual Revision

A hands-on revision handbook for frontend and Shopify development. Learn by looking at the flow, predicting the output, typing the code, and then testing it.

## Study roadmap

- [x] **01 — Type coercion & conversion**: implicit/explicit conversion, arithmetic, NaN, equality, conditionals.
- [x] **02 — Truthy, falsy & logical operators**: Boolean conversion, NOT, AND, OR, short-circuiting and nullish coalescing.
- [ ] **03 — Arrays** (coming next)

The checked boxes indicate topics covered in revision, not a claim of perfect mastery.

## Start here

| Learn | Put it into practice |
|---|---|
| [Topic 1: visual notes](notes/01-type-coercion.md) | [Examples](examples/01-type-coercion.js) · [Exercises](exercises/01-type-coercion.js) · [Solutions](solutions/01-type-coercion.js) |
| [Topic 2: visual notes](notes/02-truthy-falsy.md) | [Examples](examples/02-truthy-falsy.js) · [Exercises](exercises/02-truthy-falsy.js) · [Solutions](solutions/02-truthy-falsy.js) |
| [Mistake tracker & cheat sheet](notes/quick-reference.md) | [Mixed challenge](exercises/03-mixed-challenge.js) · [Solution](solutions/03-mixed-challenge.js) |

### Interactive revision lab

Open **`index.html`** in your browser (double-click the file after extracting the ZIP). All of the visual experiments run locally with no packages, accounts or internet connection.

```mermaid
flowchart LR
    A["Visualise a concept"] --> B["Predict its output"] --> C["Type in VS Code"] --> D["Run & explain"] --> E["Apply to a project"]
```

The lab contains interactive coercion and Boolean converters, an equality comparison, a checkout calculator, a step-by-step conditional flow, short-circuit visualisations, fallbacks, and prediction quizzes.

GitHub renders the Markdown notes and Mermaid diagrams directly, but its normal source-file viewer does not execute HTML/JavaScript. To use the live lab online, enable [GitHub Pages](#optional-enable-github-pages).

## Practise in VS Code

1. Open the extracted `javascript-revision` folder in VS Code.
2. Open the integrated terminal (Terminal → New Terminal).
3. With Node.js installed, run:

```bash
node examples/01-type-coercion.js
node examples/02-truthy-falsy.js
```

4. Open an exercise file. Predict outputs before running the code. Replace the TODO sections and test your solutions.
5. Compare with the matching solution only after trying it.
6. Run the supplied automatic tests:

```bash
node --test tests/revision.test.js
```

No npm installation is required. Node.js 18+ is recommended for the test runner.

## Add this to your own GitHub

This folder already includes a local Git repository with an initial commit. No GitHub repository has been created or published on your behalf.

### Easiest: GitHub Desktop

1. Extract the downloaded ZIP.
2. In GitHub Desktop, choose **File → Add local repository** and select the extracted `javascript-revision` folder.
3. Click **Publish repository**. Use the name `javascript-revision`. Keep it private if you prefer.
4. Verify that the README and notes appear on GitHub.

### Or use the VS Code terminal

Create a **new, empty** GitHub repository named `javascript-revision` (do not add a README, license or .gitignore). Copy its HTTPS URL, then run from the extracted folder:

```bash
git status
git log --oneline
git remote add origin https://github.com/YOUR-USERNAME/javascript-revision.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Sign in when prompted. If you extract the ZIP with a tool that discards hidden files such as `.git`, initialise a fresh repository instead:

```bash
git init -b main
git add .
git commit -m "Add JavaScript revision topics 1 and 2"
git remote add origin https://github.com/YOUR-USERNAME/javascript-revision.git
git push -u origin main
```

Use only one setup route. Do not force-push into an existing repository.

### Optional: enable GitHub Pages

If your repository/account supports Pages, open the repository's **Settings → Pages**, select **Deploy from a branch**, then choose **main** and **/(root)**. Save and wait for the published URL. Review the repository's Pages visibility settings before enabling it.

## Add future revision topics

Use the same folders for each new topic. For example, add `notes/03-arrays.md` and `examples/03-arrays.js`, update this roadmap, and commit:

```bash
git add .
git commit -m "Add arrays revision"
git push
```

## How to study

**Visualise → Predict → Type → Run → Explain → Apply.**

Revisit the mistake tracker before starting a project. Do not just memorise outputs: explain which value originally exists, how JavaScript evaluates it, and what value/type is returned.

The examples model simplified e-commerce business logic for learning; they are not production checkout or stock-management implementations.
