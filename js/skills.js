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
    card.textContent = this.name + " (" + this.level + "/5)";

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
  new Skill("HTML5", "frontend", 4.5),
  new Skill("CSS3", "frontend", 4),
  new Skill("JavaScript", "frontend", 3.5),
  new Skill("Responsive Design", "frontend", 3),
  new Skill("Variables and Data Types", "concepts", 5),
  new Skill("Conditional Statements", "concepts", 5),
  new Skill("Loops", "concepts", 5),
  new Skill("Functions", "concepts", 5),
  new Skill("Arrays", "concepts", 5),
  new Skill("Objects", "concepts", 4.5),
  new Skill("Classes and Constructors", "concepts", 4.5),
  new Skill("Inheritance", "concepts", 4.5),
  new Skill("Static Methods", "concepts", 5),
  new Skill("DOM Manipulation", "concepts", 4),
  new Skill("C#", "languages", 4.5),
  new Skill("Java", "languages", 4),
  new Skill("C++", "languages", 3.5),
  new Skill("SQL", "languages", 3),
  new Skill("Python", "languages", 3),
  new Skill("Unreal Engine", "game", 5),
  new Skill("Unity", "game", 4.5),
  new Skill("Blender", "game", 4),
  new Skill("Networking", "game", 3),
  new Skill("Visual Studio Code", "tools", 5),
  new Skill("Browser Developer Tools", "tools", 5),
  new Skill("GitHub", "tools", 5),
  new Skill("GitHub Pages", "tools", 3),
  new Skill("Perforce", "tools", 5),
  new Skill("Unity Version Control", "tools", 4.5),
  new Skill("Agile", "tools", 5)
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
