# CodeBujho

A small browser playground for learning C and Python. The interface is in English; line-by-line code explanations are in Hinglish.

## Use it

1. Choose C or Python, then paste your code or select **Load example**.
2. Select **Explain code** to see what each line does. **Copy** copies the explanation.
3. Enter the program input and select **Run code**. For Python, put each input on a separate line. Select **Stop** to cancel a run.

Try the C example with `5` for `Odd` or `8` for `Even`. The Python factorial example returns `120` for `5`.

The explanations work offline. Running code requires an internet connection to load Pyodide or JSCPP. The C runner supports a subset of standard C, and Python packages are not installed automatically.

## Run locally

From the repository root, run `python -m http.server 8000`, then open `http://localhost:8000`. On Windows, use `py -m http.server 8000` if needed.

## Deploy

GitHub Pages can serve the project directly from the root of the default branch. No build step is required.

Created by Mayank Rathore.
