const generateBtn = document.getElementById("generateBtn");
const hexCode = document.getElementById("hexCode");
const colorBox = document.getElementById("colorBox");

const codehex = "abcdef0123456789";

generateBtn.addEventListener("click", randomGenerateColor);

function randomGenerateColor() {
  let html = `#`;

  for (let i = 0; i < 6; i++) {
    const randomNumber = hexNumber();
    html += codehex.charAt(randomNumber).toUpperCase();
  }

  hexCode.textContent = html;

  colorBox.style.backgroundColor = html;
}

function hexNumber() {
  const numbers = Math.floor(Math.random() * codehex.length);
  return numbers;
}
