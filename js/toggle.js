// Show or hide a section when its button is clicked
document.querySelectorAll(".toggle-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const section = document.getElementById(button.dataset.target);
    section.hidden = !section.hidden;
    button.setAttribute("aria-expanded", !section.hidden);
  });
});
