const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-={}[]|:;<>,.?/";

const btn = document.getElementById("btn");
const pass1 = document.getElementById("pass1");
const pass2 = document.getElementById("pass2");

btn.addEventListener("click", generatePasswords);

function generatePasswords() {
  const length = document.getElementById("length").value;
  const useNumbers = document.getElementById("numbers").checked;
  const useSymbols = document.getElementById("symbols").checked;

  let chars = letters;
  if (useNumbers) chars += numbers;
  if (useSymbols) chars += symbols;

  pass1.textContent = generate(chars, length);
  pass2.textContent = generate(chars, length);
}

function generate(chars, length) {
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }
  return password;
}

// Copy on click
[pass1, pass2].forEach(el => {
  el.addEventListener("click", () => {
    navigator.clipboard.writeText(el.textContent);
    alert("Copied!");
  });
});
