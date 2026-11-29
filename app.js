"use strict";

const examples = {
  c: `#include <stdio.h>

int main(void) {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);

    if (n % 2 == 0) {
        printf("Even");
    } else {
        printf("Odd");
    }
    return 0;
}`,
  python: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

number = int(input("Enter a number: "))
print(factorial(number))`
};

const commonRules = [
  [/^}\s*else\s+if\b|^else\s+if\b|^elif\b/, "Checks another condition if earlier conditions were false."],
  [/^(?:}\s*)?else\b/, "Runs this branch when the earlier conditions were false."],
  [/^if\b.*%\s*2\s*==\s*0/, "Checks whether division by 2 leaves a remainder of zero. This is the even-number test."],
  [/^if\b/, "Checks a condition before running this block."],
  [/^while\b/, "Repeats this block while the condition is true."],
  [/^for\b/, "Repeats this block for each iteration of the loop."],
  [/^return\b/, "Ends the function and passes back the value shown, if any."],
  [/^break\b/, "Exits the nearest loop or switch."],
  [/^continue\b/, "Skips the rest of this iteration and moves to the next one."],
  [/^[\w.]+\s*(?:\+=|-=|\*=|\/=)/, "Updates the variable using its current value."],
  [/^[\w.]+\s*=(?!=)/, "Evaluates the expression on the right and stores the result in the name on the left."],
  [/^\w+\s*\(/, "Calls a function with the arguments inside the parentheses."]
];

const languageRules = {
  c: [
    [/^\/\/|^\/\*/, "Starts a comment for the reader."],
    [/^#\s*include\b/, "Includes a header so this file can use the declarations from it."],
    [/^#\s*define\b/, "Defines a preprocessor macro."],
    [/^int\s+main\s*\(/, "Defines main, where a C program starts."],
    [/^}\s*;?\s*(?:\/\/.*)?$/, "Closes a code block."],
    [/^{/, "Opens a code block."],
    [/^scanf\s*\(/, "Reads input using the format string and stores values at the addresses provided."],
    [/^printf\s*\(/, "Prints text or formatted values to the terminal."],
    [/^(?:int|long|char|float|double|void|size_t)\s+[*\s]*\w+\s*\([^;]*\)\s*\{?$/, "Starts a function definition. The first type tells you what it returns."],
    [/^(?:int|long|char|float|double|size_t)\s+/, "Declares a typed variable, with an initial value if one is given."]
  ],
  python: [
    [/^return\s+n\s*\*\s*factorial\(n\s*-\s*1\)/, "Calls factorial with n minus 1, then multiplies the result by n."],
    [/^#/, "Adds a comment for the reader."],
    [/^(?:from\s+.+\s+)?import\b/, "Imports reusable code from a module."],
    [/^class\b/, "Defines a class for creating objects with shared behavior."],
    [/^def\b/, "Defines a reusable function. The names in parentheses are its parameters."],
    [/^return\s+1(?:\s*#.*)?$/, "Ends the function and sends back the value 1."],
    [/^\w+\s*=\s*int\(input\(/, "Reads text from the user, converts it to an integer, and stores it."],
    [/^\w+\s*=\s*input\(/, "Reads text from the user and stores it."],
    [/^print\s*\(/, "Displays the result of evaluating the expression inside the parentheses."]
  ]
};

function explain(code, language) {
  const rules = [...languageRules[language], ...commonRules];
  return code.split(/\r?\n/).flatMap((source, index) => {
    const line = source.trim();
    if (!line) return [];
    const match = rules.find(([pattern]) => pattern.test(line));
    return [{ number: index + 1, source, explanation: match?.[1] ?? "No matching explanation. This line may depend on surrounding code.", matched: Boolean(match) }];
  });
}

if (typeof module !== "undefined") module.exports = { explain, examples };

if (typeof document !== "undefined") {
  const byId = id => document.getElementById(id);
  const code = byId("code");
  const language = byId("language");
  const numbers = byId("numbers");
  const result = byId("result");
  const status = byId("status");
  const copy = byId("copy");
  const placeholder = result.firstElementChild.cloneNode(true);
  let copyText = "";

  function syncNumbers() {
    numbers.textContent = Array.from({ length: code.value.split("\n").length }, (_, i) => i + 1).join("\n");
    numbers.scrollTop = code.scrollTop;
  }

  function resetResult() {
    syncNumbers();
    result.replaceChildren(placeholder.cloneNode(true));
    copy.disabled = true;
    copyText = "";
    status.textContent = "";
  }

  function render() {
    const entries = explain(code.value, language.value);
    if (!entries.length) {
      status.textContent = "Paste some code or load an example first.";
      code.focus();
      return;
    }
    const fragment = document.createDocumentFragment();
    const summary = document.createElement("p");
    summary.className = "summary";
    summary.textContent = `Recognized ${entries.filter(entry => entry.matched).length} of ${entries.length} nonblank lines.`;
    fragment.append(summary);
    for (const entry of entries) {
      const section = document.createElement("div");
      section.className = "entry";
      const label = document.createElement("strong");
      label.textContent = `Line ${entry.number}`;
      const snippet = document.createElement("code");
      snippet.textContent = entry.source;
      const detail = document.createElement("p");
      detail.textContent = entry.explanation;
      section.append(label, snippet, detail);
      fragment.append(section);
    }
    result.replaceChildren(fragment);
    result.scrollTop = 0;
    copyText = entries.map(entry => `Line ${entry.number}: ${entry.source}\n${entry.explanation}`).join("\n\n");
    copy.disabled = false;
    status.textContent = "Explanation ready.";
  }

  byId("example").addEventListener("click", () => {
    code.value = examples[language.value];
    syncNumbers();
    render();
  });
  byId("clear").addEventListener("click", () => {
    code.value = "";
    resetResult();
    code.focus();
  });
  byId("explain").addEventListener("click", render);
  code.addEventListener("input", resetResult);
  code.addEventListener("scroll", () => { numbers.scrollTop = code.scrollTop; });
  language.addEventListener("change", resetResult);
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      status.textContent = "Copied to clipboard.";
    } catch {
      status.textContent = "Clipboard unavailable. You can select and copy the explanation.";
    }
  });
  code.value = examples.c;
  syncNumbers();
  render();
}
