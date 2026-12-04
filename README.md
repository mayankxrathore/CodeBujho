# CodeBujho

A small browser-based explainer for learning C, C++, Java, Python, and HTML. The interface is in English; line-by-line code explanations are in Hinglish.

## Use it

1. Choose a language. Its starter example and explanation load automatically. If you edited that language’s code earlier in the same tab, your draft is restored. Select **Load example** to reset to the starter code.
2. Edit the example directly or select **Write your own code** to clear the editor. Type or paste your code, then select **Explain code**. Select **Copy** to copy the explanation.

The explanations use built-in patterns and work offline. The live demo explains code without executing it or previewing HTML. The earlier C and Python runner is still in the repository.

## Run locally

From the repository root, run `python -m http.server 8000`, then open `http://localhost:8000`. On Windows, use `py -m http.server 8000` if needed.

## Deploy

GitHub Pages can serve the project directly from the root of the default branch. No build step is required.

Created by Mayank Rathore.
