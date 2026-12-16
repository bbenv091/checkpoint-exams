const el = id => document.getElementById(id);
let questions = [];
let current = 0;
let score = 0;

function show() {
  const q = questions[current];
  el("progress").textContent = `Question ${current + 1} of ${questions.length}`;
  el("question").textContent = q.question;
  el("feedback").textContent = "";
  el("next").hidden = true;
  el("options").replaceChildren(...Object.entries(q.options).map(([letter, text]) => {
    const button = document.createElement("button");
    button.textContent = `${letter}. ${text}`;
    button.onclick = () => choose(letter);
    return button;
  }));
}

function choose(letter) {
  const q = questions[current];
  const right = letter === q.answer;
  if (right) score++;
  el("feedback").textContent = right ? "Correct" : `Not quite. The answer is ${q.answer}.`;
  for (const button of el("options").children) button.disabled = true;
  el("next").hidden = false;
}

el("next").onclick = () => {
  current++;
  if (current < questions.length) return show();
  el("question").textContent = `You scored ${score} out of ${questions.length}`;
  el("progress").textContent = "Finished";
  el("options").replaceChildren();
  el("feedback").textContent = "";
  el("next").hidden = true;
};

fetch("data/joins.json")
  .then(response => response.json())
  .then(data => { questions = data; show(); })
  .catch(() => { el("question").textContent = "The questions could not be loaded."; });