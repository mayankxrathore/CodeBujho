# CodeBujho

**[Try the live demo →](https://mayankxrathore.github.io/CodeBujho/)**

CodeBujho is a browser-based tool that explains code line by line in Hinglish. Pick a starter example or paste your own code to see what each line does.

**Supported languages:** C, C++, Java, Python, and HTML.

## How to use it

1. Pick a language. Its starter code and explanation load automatically.
2. Edit the example or choose **Write your own code** to start with a blank editor.
3. Select **Explain code** to see the breakdown, then **Copy** if you want to save it in your notes.

Your edits are kept when you switch languages in the same tab. Use **Load example** to reset a language to its starter code.

The interface is in English, and explanations use built-in patterns. The live demo does not run programs or render pasted HTML.

## Run locally

Run this from the repository root:

```sh
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). On Windows, use `py -m http.server 8000` if needed.

No build step is required. GitHub Pages can serve the project directly from the repository root.

Created by **Mayank Rathore**.
