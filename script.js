const counterEl = document.getElementById("counter");
const decrease = document.getElementById("decrease");
const increase = document.getElementById("increase");
const reset = document.getElementById("reset");

let count = 0;

function updateCounter() {
  counterEl.textContent = count;
}
decrease.addEventListener("click",() => {
  count--;
  updateCounter();
});

increase.addEventListener("click", () => {
  count++;
  updateCounter();
});

reset.addEventListener("click", () => {
count = 0;
updateCounter();
});