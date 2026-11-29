# CodeLens

A browser-based code explanation tool for beginners, built by Mayank Rathore. Paste a C or Python snippet and get a line-by-line breakdown.

## Run locally

Open `index.html` in your browser. Pick C or Python, then paste code or use **Load example**. Select **Explain code** to get a breakdown. An even/odd C example and a Python factorial example are included.

## Publish with GitHub Pages

1. Create a GitHub repository named `codelens`.
2. Extract the ZIP and upload `index.html`, `style.css`, `app.js`, and `README.md` to the root of the repository.
3. Open the repository's **Settings → Pages**. Choose **Deploy from a branch**, select **main** and **/ (root)**, then select **Save**.
4. GitHub Pages shows the published URL after deployment.

## How it works

JavaScript checks each nonblank line against a list of patterns for common constructs, including input/output, conditions, loops, and functions. The results keep the source line numbers so you can compare them with the editor.

This version runs offline and uses pattern matching. It can miss complex or multiline statements and does not check syntax, run code, or call an AI service.
