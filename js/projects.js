// All projects are stored as an array of objects
const projects = [
  { title: "DION", type: "game", tech: "Unity", page: "project8.html", image: "images/DION.png",
    en: "Multiplayer survival game set in Mali. Internship at Baobab Games.", fr: "Jeu de survie multijoueur au Mali. Stage chez Baobab Games." },
  { title: "Sentiment", type: "game", tech: "[technology]", page: "project7.html", image: "images/Sentiment.png",
    en: "Team game jam project: keep monsters out of a family home.", fr: "Projet de game jam en équipe : empêchez les monstres d’entrer dans la maison." },
  { title: "Splink", type: "game", tech: "Unreal Engine", page: "project1.html", image: "images/Splink2.png",
    en: "Collect elements to advance to the next level.", fr: "Trouvez les éléments pour passer au niveau suivant." },
  { title: "Escape Room", type: "game", tech: "Unreal Engine", page: "project2.html", image: "images/EscapeRoomDemo.png",
    en: "Escape a haunted house and rescue the hostages.", fr: "Fuyez une maison hantée et sauvez les otages." },
  { title: "Parallax", type: "game", tech: "Unreal Engine", page: "project3.html", image: "images/Parallax.png",
    en: "Solo Brackeys game jam entry: find the robot infected with a virus.", fr: "Projet solo pour la game jam de Brackeys : trouvez le robot infecté par un virus." },
  { title: "Cards War", type: "game", tech: "[technology]", page: "project4.html", image: "images/CardsWar.png",
    en: "A mix of board game and action game.", fr: "Un mélange de jeu de plateau et d'action." },
  { title: "The Level is Empty", type: "game", tech: "[technology]", page: "project5.html", image: "images/LevelIsEmptyDemo.png",
    en: "Game jam: find the exit of a dark world with a scanner.", fr: "Game jam : trouvez la sortie d'un monde obscur avec un scanner." },
  { title: "fanXsy", type: "game", tech: "Unity, Unreal Engine", page: "project6.html", image: "images/fanXsy.png",
    en: "An action adventure game.", fr: "Un jeu d'action et d'aventure." }
  // Course work: copy a line above, use type: "course" and page: "projects/project-01/index.html"
];

const list = document.getElementById("project-list");
const search = document.getElementById("search");
let category = "all";

function makeElement(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

function createCard(project) {
  const card = makeElement("article", "", "project-card");

  const image = document.createElement("img");
  image.src = project.image;
  image.alt = "Screenshot of " + project.title;

  const details = makeElement("p", project[currentLang] + " (" + project.tech + ")");
  details.hidden = true;

  const button = makeElement("button", currentLang === "en" ? "Details" : "Détails", "project-btn");
  button.type = "button";
  button.addEventListener("click", () => {
    details.hidden = !details.hidden;
  });

  const link = makeElement("a", currentLang === "en" ? "View project" : "Voir le projet", "project-btn");
  link.href = project.page;

  card.append(image, makeElement("h3", project.title), button, " ", link, details);
  return card;
}

function showProjects() {
  const word = search.value.trim().toLowerCase();
  const matches = projects.filter((project) =>
    (category === "all" || project.type === category) &&
    project.title.toLowerCase().includes(word));

  list.innerHTML = "";
  matches.forEach((project) => list.appendChild(createCard(project)));
  document.getElementById("no-results").hidden = matches.length > 0;
}

search.addEventListener("input", showProjects);
document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    category = button.dataset.filter;
    showProjects();
  });
});

// Wait until main.js has set the language, then redraw when it changes
document.addEventListener("DOMContentLoaded", () => {
  showProjects();
  document.querySelector(".lang-toggle").addEventListener("click", showProjects);
});
