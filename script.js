const text = document.getElementById("text");
const limit = 250;
text.addEventListener("input", (e) => {
  console.log(e.target.value.length);
  if (e.target.value.length === limit) {
    text.style.display = "none";
  }
});
