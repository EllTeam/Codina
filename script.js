function run() {
  const code = document.getElementById("code").value;
  const out = document.getElementById("out");
  out.textContent = "";

  const lines = code.split("\n");

  for (let line of lines) {
    line = line.trim();

    if (line.startsWith("print ")) {
      let text = line.slice(6);
      text = text.replaceAll('"', "");
      out.textContent += text + "\n";
    }
  }

