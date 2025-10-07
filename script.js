const handleButton1Click = () => {
  const numberArrays = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].join(", ");

  const content1 = document.getElementById("ex1_content");
  content1.textContent = numberArrays;
}

const handleInput2Change = (event) => {
  const value = event.target.value;
  const content2 = document.getElementById("ex2_content");

  if (/[a-zA-Z]/.test(value)) {
    content2.textContent = "Numer nie może zawierać liter";
    return;
  }

  if (/[^0-9]/.test(value)) {
    content2.textContent = "Numer nie może zawierać znaków specjalnych";
    return;
  }

  if (value.length !== 9) {
    content2.textContent = "Długość numeru musi być równa 9";
    return;
  }

  content2.textContent = "Numer jest poprawny";
}

document.addEventListener("DOMContentLoaded", () => {
  const button1 = document.getElementById("ex1_button");
  button1.addEventListener("click", handleButton1Click);

  const input2 = document.getElementById("ex2_text");
  input2.addEventListener("input", handleInput2Change);
})

