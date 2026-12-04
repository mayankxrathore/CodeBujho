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
print(factorial(number))`,
  java: "public class Main {\n    public static void main(String[] args) {\n        int[] marks = {72, 85, 90};\n        int total = 0;\n\n        for (int mark : marks) {\n            total += mark;\n        }\n\n        System.out.println(\"Total: \" + total);\n    }\n}",
  html: "<!doctype html>\n<html lang=\"en\">\n<head>\n    <meta charset=\"utf-8\">\n    <title>My first page</title>\n</head>\n<body>\n    <h1>Campus Coding Club</h1>\n    <p>We learn by building small projects.</p>\n    <a href=\"https://example.com\">Visit our website</a>\n</body>\n</html>",
  cpp: "#include <iostream>\n\nint main() {\n    int number;\n    std::cin >> number;\n\n    if (number % 2 == 0) {\n        std::cout << \"Even\" << '\\n';\n    } else {\n        std::cout << \"Odd\" << '\\n';\n    }\n    return 0;\n}"
};

const commonRules = [
  [/^}\s*else\s+if\b|^else\s+if\b|^elif\b/, "Pehli conditions false thin. Ab ye agli condition check karta hai."],
  [/^(?:}\s*)?else\b/, "Agar pehle ki saari conditions false hain, toh ye block chalta hai."],
  [/^if\b.*%\s*2\s*==\s*0/, "Number ko 2 se divide karne par remainder 0 aaya? Agar haan, toh number even hai aur ye block chalega."],
  [/^if\b/, "Condition true hai toh andar ka code chalta hai."],
  [/^while\b/, "Jab tak condition true hai, loop ka code baar-baar chalta hai."],
  [/^for\b/, "Loop ke har round mein andar ka code chalta hai."],
  [/^return\b/, "Function yahin khatam hota hai. Agar return ke baad koi value hai, toh woh caller ko milti hai."],
  [/^break\b/, "Yahan se program sabse andar wale loop ya switch se bahar aa jaata hai."],
  [/^continue\b/, "Is round ka baaki code skip hota hai aur loop agle round par jaata hai."],
  [/^[\w.]+\s*(?:\+=|-=|\*=|\/=)/, "Variable ki abhi wali value par operation karke result usi variable mein rakhta hai."],
  [/^[\w.]+\s*=(?!=)/, "Pehle right side ka result nikalta hai, phir use left side wale variable mein rakhta hai."],
  [/^\w+\s*\(/, "Function ko call karta hai. Brackets ke andar likhi values uske arguments hain."]
];

const languageRules = {
  c: [
    [/^\/\/|^\/\*/, "Ye programmer ke liye comment hai."],
    [/^#\s*include\b/, "Header file include karta hai taaki usmein declare kiye gaye functions aur naam use kar sako."],
    [/^#\s*define\b/, "Ye macro banata hai jise preprocessor compilation se pehle expand karta hai."],
    [/^int\s+main\s*\(/, "C program yahan main function se chalna shuru karta hai."],
    [/^}\s*;?\s*(?:\/\/.*)?$/, "Ye closing brace is block ko khatam karta hai."],
    [/^{/, "Ye opening brace ek naya block shuru karta hai."],
    [/^scanf\s*\(/, "Format string ke hisaab se input padhta hai. Jaise scanf mein &n dene par value n mein save hoti hai."],
    [/^printf\s*\(/, "Terminal par diya gaya text ya formatted value dikhata hai."],
    [/^(?:int|long|char|float|double|void|size_t)\s+[*\s]*\w+\s*\([^;]*\)\s*\{?$/, "Yahan function define ho raha hai. Shuru mein likha type uska return type hai."],
    [/^(?:int|long|char|float|double|size_t)\s+/, "Variable ka type aur naam declare karta hai. Agar saath mein value di hai, toh woh uski shuruaati value hai."]
  ],
  python: [
    [/^return\s+n\s*\*\s*factorial\(n\s*-\s*1\)/, "Pehle factorial(n - 1) ka jawab leta hai, phir use n se multiply karke wapas bhejta hai."],
    [/^#/, "Ye comment code padhne wale ke liye likha gaya hai."],
    [/^(?:from\s+.+\s+)?import\b/, "Module se code laata hai taaki use is program mein use kar sako."],
    [/^class\b/, "Class banata hai. Isse ek jaise attributes aur methods wale objects bana sakte ho."],
    [/^def\b/, "Function define karta hai. Brackets ke andar diye naam uske parameters hain."],
    [/^return\s+1(?:\s*#.*)?$/, "Function yahin rukta hai aur 1 wapas bhejta hai."],
    [/^\w+\s*=\s*int\(input\(/, "User ka input text ke roop mein milta hai. int usse integer mein badalta hai aur result variable mein save hota hai."],
    [/^\w+\s*=\s*input\(/, "User se text input lekar variable mein save karta hai."],
    [/^print\s*\(/, "Brackets ke andar jo expression hai, uska result screen par dikhata hai."]
  ],
  java: [
    [/^\/[/*]/, "Ye programmer ke liye comment hai."],
    [/^package\s+[\w.]+/, "Ye file jis package ka hissa hai, uska naam batata hai."],
    [/^import\s+/, "Doosre package ki class ya member ko is file mein use karne deta hai."],
    [/^(?:(?:public|private|protected|abstract|final|static)\s+)*(?:class|interface|enum)\s+/, "Yahan type define hota hai. Class mein data aur methods rakhe ja sakte hain."],
    [/^(?:(?:public|protected|private|final)\s+)*static\s+void\s+main\s*\(/, "Java program yahan se start hota hai. String[] args command-line arguments rakhta hai."],
    [/^System\.out\.println\s*\(/, "Console par value print karta hai, phir cursor agli line pe jaata hai."],
    [/^System\.out\.printf\s*\(/, "Format string ke hisaab se values console par print karta hai."],
    [/^System\.out\.print\s*\(/, "Console par value print karta hai, bina automatically agli line pe jaaye."],
    [/^(?:Scanner\s+\w+\s*=\s*)?new\s+Scanner\s*\(\s*System\.in\s*\)/, "Scanner banata hai jo standard input se values padh sakta hai."],
    [/\b\w+\.next(?:Int|Long|Double|Float|Boolean|Line)?\s*\(/, "Scanner input padhta hai. Method decide karta hai ki number, word ya poori line chahiye."],
    [/^for\s*\([^;]*:[^;]*\)/, "Enhanced for loop hai. Array ya collection ki har value ko ek-ek karke leta hai."],
    [/^(?:(?:public|private|protected|static|final|abstract|synchronized)\s+)*[\w<>\[\],.?]+\s+\w+\s*\([^;]*\)\s*(?:throws\s+[\w., ]+)?\s*\{?\s*$/, "Yahan method define hota hai. Brackets mein parameters aur naam se pehle return type hota hai."],
    [/^(?:final\s+)?(?:byte|short|int|long|float|double|boolean|char|String)\s*\[\s*\]\s+\w+/, "Array declare karta hai, jismein ek hi type ki multiple values hoti hain."],
    [/^(?:(?:public|private|protected|static|final)\s+)*(?:byte|short|int|long|float|double|boolean|char|String|var)\s+\w+\b/, "Variable declare karta hai. Agar saath mein value hai, toh woh starting value hai."],
    [/^try\b/, "Is block ke andar exception aa sakta hai, jise catch handle kar sakta hai."],
    [/^}?\s*catch\s*\(/, "Matching exception aane par ye block chalta hai."],
    [/^{\s*$/, "Ye brace ek naya block shuru karta hai."],
    [/^}\s*;?$/, "Ye brace current block ko band karta hai."]
  ],
  cpp: [
    [/^\/[/*]/, "Ye programmer ke liye comment hai."],
    [/^#\s*include\b/, "Header include karta hai, taaki uske declared functions aur types use kar sako."],
    [/^#\s*define\b/, "Preprocessor macro banata hai."],
    [/^using\s+namespace\s+std\s*;/, "Standard library ke names bina std:: prefix ke likh sakte ho."],
    [/^using\s+(?:std::|\w+\s*=)/, "Kisi existing name ko scope mein laata hai ya type ko ek naya naam deta hai."],
    [/^int\s+main\s*\(/, "C++ program yahan main function se start hota hai."],
    [/^(?:std::)?cout\s*<</, "Left-shift jaisa dikhne wala << yahan values ko output stream mein bhejta hai."],
    [/^(?:std::)?cin\s*>>/, ">> standard input se value padhta hai aur diye gaye variable mein daalta hai."],
    [/^(?:std::)?(?:vector|array|map|set|pair)\s*</, "Standard library ka container declare karta hai. Angle brackets mein uske elements ka type diya hai."],
    [/^(?:class|struct)\s+\w+/, "Class ya struct define karta hai, jismein data members aur methods ho sakte hain."],
    [/^(?:public|private|protected)\s*:/, "Aage aane wale class members ka access level set karta hai."],
    [/^for\s*\([^;]*:[^;]*\)/, "Range-based for loop hai. Collection ki har value ko ek-ek karke leta hai."],
    [/^(?:const\s+)?(?:unsigned\s+)?(?:int|long|short|float|double|bool|char|auto|void|(?:std::)?string)\s+[*&\s]*\w+\s*\([^;]*\)\s*\{?\s*$/, "Function define karta hai. Naam se pehle return type aur brackets mein parameters hote hain."],
    [/^(?:const\s+)?(?:unsigned\s+)?(?:int|long|short|float|double|bool|char|auto|(?:std::)?string)\s+[*&\s]*\w+\b/, "Variable declare karta hai. Agar saath mein value hai, toh woh starting value hai."],
    [/^{\s*$/, "Ye brace ek naya block shuru karta hai."],
    [/^}\s*;?$/, "Ye brace current block ko band karta hai."]
  ]
};

const htmlTags = {
  html: "Poore HTML document ka root element hai.",
  head: "Page ki metadata rakhta hai, jaise title aur stylesheet links.",
  body: "Page par dikhne wala content iske andar aata hai.",
  meta: "Browser ko page ke baare mein info deta hai, jaise character encoding ya viewport.",
  title: "Browser tab ka title set karta hai.",
  link: "Page ko external resource se jodta hai, jaise CSS stylesheet.",
  script: "JavaScript include karne ka tag hai. CodeBujho ise execute nahi karta.",
  style: "Page ke liye CSS rules isi document mein likhne deta hai.",
  a: "Clickable link banata hai. href batata hai ki click se kahan jaana hai.",
  img: "Image dikhata hai. src uska address aur alt uska text description hota hai.",
  p: "Text ka ek paragraph banata hai.",
  div: "Elements ko ek general-purpose container mein group karta hai.",
  span: "Text ya inline content ke chhote hisse ko group karta hai.",
  strong: "Text ko strong importance deta hai. Browser aksar ise bold dikhata hai.",
  em: "Text par emphasis deta hai. Browser aksar ise italic dikhata hai.",
  ul: "Bullet wali list banata hai.",
  ol: "Ordered list banata hai. Default mein list items numbered hote hain.",
  li: "List ka ek item banata hai.",
  form: "Inputs ko ek form mein group karta hai, jise submit kiya ja sakta hai.",
  label: "Form control ka text label banata hai.",
  input: "Data enter karne ya option select karne ke liye form control banata hai.",
  button: "Clickable button banata hai.",
  table: "Data ko rows aur columns mein dikhane ke liye table banata hai.",
  tr: "Table ki ek row banata hai.",
  th: "Table ka heading cell banata hai.",
  td: "Table ka data cell banata hai.",
  br: "Text mein line break daalta hai."
};

function explainHtmlLine(line) {
  if (/^<!doctype\s+html\s*>/i.test(line)) return "Browser ko batata hai ki ye HTML document hai aur standards mode mein render hona chahiye.";
  if (/^<!--/.test(line)) return "Ye HTML comment hai. Page ke visible content mein nahi dikhta.";
  const closing = line.match(/^<\/([a-z][\w:-]*)\s*>/i);
  if (closing) return closing[1].toLowerCase() + " element yahan close hota hai.";
  const opening = line.match(/^<([a-z][\w:-]*)(?=[\s/>])/i);
  if (opening) {
    const name = opening[1].toLowerCase();
    if (/^h[1-6]$/.test(name)) return "Level " + name[1] + " ki heading banata hai. h1 sabse high-level heading hai.";
    if (Object.hasOwn(htmlTags, name)) return htmlTags[name];
    return name + " element yahan shuru hota hai. Tag ke attributes uski settings ya extra info de sakte hain.";
  }
  return null;
}

function explain(code, language) {
  const rules = [...(Object.hasOwn(languageRules, language) ? languageRules[language] : []), ...commonRules];
  let htmlBlock = null;
  return code.split(/\r?\n/).flatMap((source, index) => {
    const line = source.trim();
    if (!line) return [];
    let explanation;
    if (language === "html") {
      if (htmlBlock === "comment") {
        explanation = "Ye HTML comment ka hissa hai, page par nahi dikhta.";
        if (line.includes("-->")) htmlBlock = null;
      } else if (htmlBlock && !new RegExp("^</" + htmlBlock + "\\b", "i").test(line)) {
        explanation = htmlBlock === "script" ? "Ye script ka content hai. HTML mode JavaScript ko line-by-line explain nahi karta." : "Ye style block ka CSS hai. HTML mode CSS rules ko line-by-line explain nahi karta.";
        if (new RegExp("</" + htmlBlock + "\\b", "i").test(line)) htmlBlock = null;
      } else {
        htmlBlock = null;
        explanation = explainHtmlLine(line);
        if (line.startsWith("<!--") && !line.includes("-->")) htmlBlock = "comment";
        const block = line.match(/^<(script|style)(?=[\s>])/i)?.[1]?.toLowerCase();
        if (block && !new RegExp("</" + block + "\\b", "i").test(line)) htmlBlock = block;
      }
    } else {
      explanation = rules.find(([pattern]) => pattern.test(line))?.[1];
    }
    return [{ number: index + 1, source, explanation: explanation ?? "Ye pattern pehchaan mein nahi aaya. Is line ko aas-paas ke code ke saath dekho.", matched: Boolean(explanation) }];
  });
}

// Build a finite sample for common literal scanf formats without editing the program.
function sampleCInput(code, first = 12) {
  const sourceTokens = /\bscanf\s*\(\s*"((?:\\[\s\S]|[^"\\])*)"|\b(getchar)\s*\(|\/\/[^\r\n]*|\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/g;
  const numbers = [first, 8, 3, 5];
  const samples = [];
  let index = 0;
  for (const match of code.matchAll(sourceTokens)) {
    if (samples.length >= 48) break;
    if (match[2]) {
      samples.push("A");
      continue;
    }
    if (match[1] === undefined) continue;
    const tokens = match[1].match(/%%|%\*?\d*(?:hh|ll|[hlLjzt])?[diuoxXfFeEgGaAcspn]|\\[nrt]|[^%\\]+|./g) || [];
    let line = "", previous = false, count = 0;
    for (const token of tokens) {
      if (count >= 16) break;
      if (token === "%n") continue;
      if (token.startsWith("%") && token !== "%%" && token.length > 1) {
        const type = token.at(-1);
        if (type === "n") continue;
        const length = Math.max(1, Math.min(12, Number(token.match(/^%\*?(\d+)/)?.[1] || 1)));
        const number = numbers[index++ % numbers.length];
        if (previous && type !== "c") line += " ";
        if (type === "s") line += "hello".slice(0, length === 1 && !/^%\*?\d/.test(token) ? 5 : length);
        else if (type === "c") line += "A".repeat(length);
        else if (/[aefg]/i.test(type)) line += "2.5";
        else if (/[oxp]/i.test(type)) line += "7";
        else line += String(number).slice(0, length === 1 && !/^%\*?\d/.test(token) ? undefined : length);
        previous = true;
        count++;
      } else {
        line += token === "%%" ? "%" : /^\\[nrt]$/.test(token) ? " " : token;
        previous = false;
      }
    }
    if (count) samples.push(line.trimStart());
  }
  return samples.join("\n");
}

if (typeof module !== "undefined") module.exports = { explain, examples, sampleCInput };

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
      status.textContent = "Paste code or load an example first.";
      code.focus();
      return;
    }
    const fragment = document.createDocumentFragment();
    const summary = document.createElement("p");
    summary.className = "summary";
    summary.textContent = `Recognized ${entries.filter(entry => entry.matched).length} of ${entries.length} non-empty lines.`;
    fragment.append(summary);
    for (const entry of entries) {
      const section = document.createElement("div");
      section.className = "entry";
      const label = document.createElement("strong");
      label.textContent = `Line ${entry.number}`;
      const snippet = document.createElement("code");
      snippet.textContent = entry.source;
      const detail = document.createElement("p");
      detail.lang = "hi-Latn";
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

  // Keep in-progress edits separate while switching between languages.
  const drafts = new Map();
  function showCode(value) {
    code.value = value;
    code.scrollTop = 0;
    code.scrollLeft = 0;
    resetResult();
    if (value.trim()) render();
  }
  byId("example").addEventListener("click", () => {
    drafts.delete(language.value);
    showCode(examples[language.value] ?? "");
  });
  byId("clear").addEventListener("click", () => {
    drafts.delete(language.value);
    showCode("");
    status.textContent = "Editor cleared. Type or paste your code.";
    code.focus();
  });
  byId("explain").addEventListener("click", () => {
    render();
    if (code.value.trim() && window.matchMedia("(max-width: 760px)").matches) {
      byId("explanation-title").focus();
    }
  });
  code.addEventListener("input", () => {
    const current = language.value;
    if (code.value.trim() && code.value !== examples[current]) drafts.set(current, code.value);
    else drafts.delete(current);
    resetResult();
  });
  code.addEventListener("scroll", () => { numbers.scrollTop = code.scrollTop; });
  language.addEventListener("change", () => {
    const current = language.value;
    showCode(drafts.get(current) ?? examples[current] ?? "");
  });
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      status.textContent = "Explanation copied.";
    } catch {
      status.textContent = "Select and copy the text manually.";
    }
  });
  showCode(examples[language.value] ?? "");
}

// The worker keeps long-running snippets off the editor's UI thread.
function outputWorker() {
  self.onmessage = async ({data}) => {
    let output = "";
    const samplesUsed = [];
    function write(value) {
      output += value;
      if (output.length > 64000) throw Error("Output is limited to 64,000 characters.");
    }
    try {
      const base = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
      if (data.language === "python") {
        importScripts(base + "pyodide.js");
        const py = await loadPyodide({indexURL: base});
        const inputs = data.input === "" ? [] : data.input.split(/\r?\n/);
        let index = 0;
        const sampleValues = ["5", "8", "3", "12"];
        py.setStdin({stdin: () => {
          if (!data.autoInput) return index < inputs.length ? inputs[index++] : undefined;
          if (index >= 64) return undefined;
          const value = sampleValues[index++ % sampleValues.length];
          samplesUsed.push(value);
          return value;
        }});
        const decoder = new TextDecoder();
        const writeBytes = bytes => {
          write(decoder.decode(bytes, {stream: true}));
          return bytes.length;
        };
        py.setStdout({write: writeBytes});
        py.setStderr({write: writeBytes});
        self.postMessage({ready: true});
        await py.runPythonAsync(data.code);
        py.runPython("import sys; sys.stdout.flush(); sys.stderr.flush()");
        write(decoder.decode());
      } else {
        // JSCPP exposes a message handler, not window.JSCPP, inside a worker.
        const appHandler = self.onmessage;
        const send = self.postMessage;
        importScripts("https://cdn.jsdelivr.net/gh/felixhao28/JSCPP@gh-pages/dist/JSCPP.es5.min.js");
        const run = self.onmessage;
        self.onmessage = appHandler;
        if (typeof run !== "function" || run === appHandler) {
          throw Error("Could not load the C runner. Check your connection and try again.");
        }
        self.postMessage({ready: true});
        const source = data.code.replace(/^(\s*int\s+main\s*\()\s*void\s*\)/m, "$1)");
        let result;
        self.postMessage = message => {
          if (message.type === "stdio.write") write(message.data);
          if (message.id === "codebujho-run") result = message;
        };
        try {
          run.call(self, {data: ["codebujho-run", "run", source, data.input, {}]});
        } finally {
          self.postMessage = send;
        }
        if (!result || result.err) throw Error(result?.msg || "The C runner did not return a result.");
        if (result.data) throw Error("Program exit code " + result.data);
      }
      self.postMessage({output, samplesUsed});
    } catch (error) {
      self.postMessage({output: output.slice(0,64000), samplesUsed, error: String(error.message || error)});
    }
  };
}

if (typeof document !== "undefined") {
  const get = id => document.getElementById(id);
  let worker, timer;
  function showSamples(values) {
    const summary = get("sample-used");
    const compact = values.length > 8 ? values.slice(0, 8).join(", ") + " (+" + (values.length - 8) + " more)" : values.join(", ");
    summary.hidden = values.length === 0;
    summary.textContent = values.length ? "Sample input: " + compact : "";
  }
  function finish(message) {
    clearTimeout(timer);
    if (worker) worker.terminate();
    worker = null;
    get("run").disabled = false;
    get("stop").disabled = true;
    get("runStatus").textContent = message;
  }
  get("stop").onclick = () => finish("Program stopped.");
  get("run").onclick = () => {
    const code = get("code").value;
    if (!code.trim()) return finish("Enter some code first.");
    const language = get("language").value;
    if (language !== "c" && language !== "python") return finish("This language is explanation-only.");
    const autoInput = !get("custom-input").checked;
    const input = autoInput
      ? (language === "c" ? sampleCInput(code, code.trim() === examples.c.trim() ? 5 : 12) : "")
      : get("stdin").value;
    showSamples(autoInput && input ? input.split(/\r?\n/) : []);
    get("stdout").textContent = "";
    get("run").disabled = true;
    get("stop").disabled = false;
    get("runStatus").textContent = "Loading the runner…";
    const url = URL.createObjectURL(new Blob(["(" + outputWorker.toString() + ")()"], {type:"text/javascript"}));
    try {
      worker = new Worker(url);
      worker.onmessage = ({data}) => {
        if (data.ready) {
          clearTimeout(timer);
          timer = setTimeout(() => finish("Time limit reached. Check your loops and input."), 10000);
          get("runStatus").textContent = "Running…";
          return;
        }
        if (autoInput && language === "python") showSamples(data.samplesUsed || []);
        get("stdout").textContent = [data.output, data.error].filter(Boolean).join("\n") || "(No output.)";
        finish(data.error ? "Run failed. See the message below." : "Run completed.");
      };
      worker.onerror = e => finish(e.message || "Could not load the runner. Check your connection.");
      timer = setTimeout(() => finish("Could not load the runner. Check your connection and try again."), 90000);
      worker.postMessage({code, language, input, autoInput});
    } catch (error) {
      finish(String(error.message || error));
    } finally {
      URL.revokeObjectURL(url);
    }
  };
  function resetOutput() {
    finish("");
    showSamples([]);
    get("stdout").textContent = "Run your code to see the output here.";
  }
  get("custom-input").addEventListener("change", () => {
    const custom = get("custom-input").checked;
    get("custom-input-field").hidden = !custom;
    get("input-mode").textContent = custom
      ? "Enter your own values below."
      : "Sample inputs are automatic. Just run your code.";
    resetOutput();
  });
  for (const [id, event] of [["code","input"],["stdin","input"],["language","change"],["example","click"],["clear","click"]]) {
    get(id).addEventListener(event, resetOutput);
  }
}
