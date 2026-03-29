const text = document.getElementById("text");
const countText = document.getElementById("count");
const limit = 250;
let count = 0;

countText.textContent = count + " / " + limit;

text.addEventListener("input", (e) => {
  count = e.target.value.length;
  countText.textContent = count + " / " + limit;

  if (count === limit) {
    text.style.border = "6px solid red";
    text.style.borderRadius = "10px";
    text.style.color = "red";
    countText.style.color = "red";
  }
});
