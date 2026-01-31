const steps = Array.from(document.querySelectorAll("[data-step]"));

function cycleSteps() {
  if (!steps.length) return;
  let index = 0;
  setInterval(() => {
    steps.forEach((step) => step.classList.remove("active"));
    steps[index].classList.add("active");
    index = (index + 1) % steps.length;
  }, 2200);
}

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("is-ready");
  cycleSteps();
});
