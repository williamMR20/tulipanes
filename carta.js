const letter = document.querySelector(".letter");
const openLetter = document.querySelector(".open-letter");

openLetter.addEventListener("click", () => letter.showModal());

letter.addEventListener("click", (event) => {
  if (event.target !== letter) return;
  const { left, right, top, bottom } = letter.getBoundingClientRect();
  const clickedBackdrop = event.clientX < left || event.clientX > right
    || event.clientY < top || event.clientY > bottom;
  if (clickedBackdrop) letter.close();
});
