const el = id => document.getElementById(id);
let questions = [];
let current = 0;
let score = 0;

function show() {
  const q = questions[current];
  el("progress").textContent = `Question ${current + 1} of ${questions.length}`;
  el("bar-fill").style.width = `${(current / questions.length) * 100}%`;
  el("question").textContent = q.question;
  el("feedback").textContent = "";
  el("feedback").className = "";
  el("next").hidden = true;
  el("options").replaceChildren(...Object.entries(q.options).map(([letter, text]) => {
    const button = document.createElement("button");
    const badge = document.createElement("span");
    badge.className = "letter";
    badge.textContent = letter;
    button.append(badge, text);
    button.dataset.letter = letter;
    button.onclick = () => choose(letter);
    return button;
  }));
}

function choose(letter) {
  const q = questions[current];
  const right = letter === q.answer;
  if (right) score++;
  for (const button of el("options").children) {
    button.disabled = true;
    if (button.dataset.letter === q.answer) button.classList.add("correct");
    else if (button.dataset.letter === letter) button.classList.add("wrong");
  }
  el("feedback").textContent = right ? "Correct!" : `Not quite. The answer is ${q.answer}.`;
  el("feedback").className = right ? "good" : "bad";
  el("next").textContent = current + 1 < questions.length ? "Next question" : "See my score";
  el("next").hidden = false;
  el("next").focus();
}

el("next").onclick = () => {
  current++;
  if (current < questions.length) return show();
  el("bar-fill").style.width = "100%";
  el("progress").textContent = "Finished";
  el("question").textContent = `You scored ${score} out of ${questions.length}`;
  el("options").replaceChildren();
  el("feedback").textContent = "";
  el("next").hidden = true;
};

fetch("data/joins.json")
  .then(response => response.json())
  .then(data => { questions = data; show(); })
  .catch(() => { el("question").textContent = "The questions could not be loaded."; });