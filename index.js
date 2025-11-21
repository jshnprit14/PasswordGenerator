const newPass = document.getElementById("newPass");
const slider = document.getElementById("range");
const rangeVal = document.getElementById("rangeVal");
const btn = document.getElementById("genPass");

const upprCase = document.getElementById("capLet");
const lowerCase = document.getElementById("samLet");
const number = document.getElementById("number");
const symbol = document.getElementById("symbol");

rangeVal.textContent = slider.value;

slider.addEventListener("input", (e) => {
  rangeVal.textContent = e.target.value;
});

btn.addEventListener("click", () => {
  let capitalLetter = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let smallLetter = "abcdefghijklmnopqrstuvwxyz";
  let numberStr = "0123456789";
  let symbolStr = "!@#$%^&*()_+-={}[]|:;<>,.?/~`";
  let finalStr = "";

  if (upprCase.checked) finalStr += capitalLetter;
  if (lowerCase.checked) finalStr += smallLetter;
  if (number.checked) finalStr += numberStr;
  if (symbol.checked) finalStr += symbolStr;

  if (finalStr === "") {
    alert("Please select at least one option");
  }

  let result = "";

  for (let i = 0; i < slider.value; i++) {
    let randIndex = Math.floor(Math.random() * finalStr.length);
    result += finalStr.charAt(randIndex);
  }
  newPass.textContent = result;
});

const copyBtn = document.getElementById("copyBtn");

copyBtn.addEventListener("click", () => {
  window.navigator.clipboard.writeText(newPass.innerText);
});
