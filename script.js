const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const result = document.getElementById("result");
const loveImg = document.getElementById("loveImg");

// NO button bhaagega
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

// YES pe click -> text + image show
yesBtn.addEventListener("click", () => {
  result.innerText = "But i don't like motu and kalu type of people!!";
  loveImg.style.display = "block";
});
