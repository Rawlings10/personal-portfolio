// Each skill is an object made from this class
class Skill {
  constructor(name, category, level) {
    this.name = name;
    this.category = category;
    this.level = level; // 1 to 5
  }

  createCard() {
    const card = document.createElement("div");
    card.className = "skill-box";
    card.textContent = this.name;

    const bar = document.createElement("progress");
    bar.max = 5;
    bar.value = this.level;
    bar.setAttribute("aria-label", this.name + " level");
    card.appendChild(bar);
    return card;
  }
}

// Change the last number to rate yourself honestly
const skills = [
  new Skill("HTML5", "frontend", 3),
  new Skill("CSS3", "frontend", 3),
  new Skill("JavaScript", "frontend", 3),
  new Skill("Responsive Design", "frontend", 3),
  new Skill("Variables and Data Types", "concepts", 3),
  new Skill("Conditional Statements", "concepts", 3),
  new Skill("Loops", "concepts", 3),
  new Skill("Functions", "concepts", 3),
  new Skill("Arrays", "concepts", 3),
  new Skill("Objects", "concepts", 3),
  new Skill("Classes and Constructors", "concepts", 3),
  new Skill("Inheritance", "concepts", 3),
  new Skill("Static Methods", "concepts", 3),
  new Skill("DOM Manipulation", "concepts", 3),
  new Skill("Visual Studio Code", "tools", 3),
  new Skill("Browser Developer Tools", "tools", 3),
  new Skill("GitHub", "tools", 3),
  new Skill("GitHub Pages", "tools", 3),
];

const skillList = document.getElementById("skill-list");

function showSkills(category) {
  skillList.innerHTML = "";
  skills
    .filter((skill) => category === "all" || skill.category === category)
    .forEach((skill) => skillList.appendChild(skill.createCard()));
}

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => showSkills(button.dataset.filter));
});

showSkills("all");
