# CodeBujho

A small browser playground for learning C and Python. The interface is in English; line-by-line code explanations are in Hinglish.

## Use it

1. Choose C or Python, then paste your code or select **Load example**.
2. Select **Explain code** to see what each line does. **Copy** copies the explanation.
3. Select **Run code**. The runner supplies sample values automatically for common C `scanf` formats and Python `input()` calls, and shows the sample values separately from your output. Turn on **Use custom input** to enter your own values, one per line, or to run programs that need a specific input format or more values. Select **Stop** to cancel a run.

The C example runs with a sample `5` and prints `Odd`. To try `Even`, turn on custom input and enter `8`. The Python factorial example uses a sample `5` and prints `120`.

The explanations work offline. Running code requires an internet connection to load Pyodide or JSCPP. The C runner supports a subset of standard C, and Python packages are not installed automatically.

## Run locally

From the repository root, run `python -m http.server 8000`, then open `http://localhost:8000`. On Windows, use `py -m http.server 8000` if needed.

## Deploy

GitHub Pages can serve the project directly from the root of the default branch. No build step is required.

Created by Mayank Rathore.
