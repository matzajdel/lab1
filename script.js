document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("ex1_button");
  button.addEventListener("click", handleButtonClick);
})

const handleButtonClick = () => {
  const numberArrays = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].join(", ");

  const content = document.getElementById("ex1_content");
  content.textContent = numberArrays;
}