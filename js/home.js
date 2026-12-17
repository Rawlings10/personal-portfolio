// Greeting that changes with the time of day
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();
let english;
let french;

if (hour < 12) {
  english = "Good morning, welcome!";
  french = "Bonjour et bienvenue !";
} else if (hour < 18) {
  english = "Good afternoon, welcome!";
  french = "Bon après-midi et bienvenue !";
} else {
  english = "Good evening, welcome!";
  french = "Bonsoir et bienvenue !";
}

greeting.dataset.en = english;
greeting.dataset.fr = french;
