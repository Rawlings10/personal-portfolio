const form = document.getElementById("contact-form");
const success = document.getElementById("success");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Show a message in the chosen language (or clear it)
function setMessage(element, en, fr) {
  element.dataset.en = en;
  element.dataset.fr = fr;
  element.textContent = currentLang === "en" ? en : fr;
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  let isValid = true;

  ["name", "email", "subject", "message"].forEach((id) => {
    const value = document.getElementById(id).value.trim();
    const error = document.getElementById(id + "-error");

    if (value === "") {
      setMessage(error, "This field cannot be empty.", "Ce champ est obligatoire.");
      isValid = false;
    } else if (id === "email" && !emailPattern.test(value)) {
      setMessage(error, "Enter a valid email, like name@example.com.", "Entrez un courriel valide, comme nom@exemple.com.");
      isValid = false;
    } else {
      setMessage(error, "", "");
    }
  });

  if (isValid) {
    setMessage(success, "All fields are valid. This demo does not send the message.", "Tous les champs sont valides. Cette démo n'envoie pas le message.");
    form.reset();
  } else {
    setMessage(success, "", "");
  }
});
