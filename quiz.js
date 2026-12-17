// Each topic is one file in data/. Add a line here when you have a new topic.
const TOPICS = [
  { name: "SQL joins", file: "data/joins.json" },
  { name: "NULL values", file: "data/nulls.json" },
];

const el = id => document.getElementById(id);
const make = (tag, className, text = "") => {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
};

// Last scores are kept in this browser only (localStorage), never sent anywhere.
const scores = JSON.parse(localStorage.getItem("checkpoint-scores") || "{}");

let topic = null;    // the topic being played
let round = [];      // the questions in this round
let current = 0;     // which question we are on
let missed = [];     // the ones answered wrong: { q, picked }
let answered = false;
let isRetry = false;

// Show one screen and hide the others.
function screen(name) {
  el("cover").hidden = name !== "cover";
  el("quiz").hidden = name !== "quiz";
  el("results").hidden = name !== "results";
  el("status").hidden = name === "cover";
  el("home").hidden = name === "cover";
  el("paper-name").textContent = name === "cover" ? "" : topic.name;
  window.scrollTo(0, 0);
}

function showCover() {
  screen("cover");
  if (TOPICS.every(t => !t.questions)) {
    el("lead").textContent = 'The questions could not load. Open a terminal in the repo folder, run "python3 -m http.server 8000", then go to http://localhost:8000.';
  }
  el("papers").replaceChildren(...TOPICS.map(t => {
    const button = make("button", "paper");
    const info = make("span", "paper-info");
    const last = scores[t.file];
    info.append(
      make("span", "paper-title", t.name),
      make("span", "paper-meta", t.questions
        ? `${t.questions.length} questions. ${last ? `Last score ${last}.` : "Not tried yet."}`
        : `Couldn't load ${t.file}.`),
    );
    button.append(make("span", "bubble", t.questions ? t.questions.length : "!"), info);
    button.disabled = !t.questions;
    button.onclick = () => { topic = t; start(t.questions, false); };
    return button;
  }));
}

function start(questions, retry) {
  round = questions;
  isRetry = retry;
  current = 0;
  missed = [];
  screen("quiz");
  el("tracker").replaceChildren(...round.map((_, i) => {
    const dot = make("li", "");
    dot.setAttribute("aria-label", `Question ${i + 1}: not answered yet`);
    return dot;
  }));
  show();
}

function show() {
  const q = round[current];
  answered = false;
  el("qnum").textContent = `Q${current + 1}`;
  el("count").textContent = `${current + 1} of ${round.length}`;
  el("question").textContent = q.question;
  el("feedback").textContent = "";
  el("feedback").className = "note";
  el("next").hidden = true;
  el("tracker").children[current].classList.add("now");
  el("options").replaceChildren(...Object.entries(q.options).map(([letter, text]) => {
    const button = make("button", "option");
    button.dataset.letter = letter;
    button.append(make("span", "bubble", letter), make("span", "text", text), make("span", "mark"));
    button.onclick = () => choose(letter);
    return button;
  }));
}

function choose(letter) {
  if (answered) return;
  answered = true;
  const q = round[current];
  const right = letter === q.answer;
  if (!right) missed.push({ q, picked: letter });

  for (const button of el("options").children) {
    button.disabled = true;
    const mark = button.querySelector(".mark");
    if (button.dataset.letter === letter) button.classList.add("picked");
    if (button.dataset.letter === q.answer) {
      button.classList.add("correct");
      mark.textContent = "✓";
    } else if (button.dataset.letter === letter) {
      button.classList.add("wrong");
      mark.textContent = "✗";
    }
  }

  const dot = el("tracker").children[current];
  dot.classList.replace("now", right ? "right" : "wrong");
  dot.setAttribute("aria-label", `Question ${current + 1}: ${right ? "correct" : "wrong"}`);
  el("feedback").textContent = right ? "Correct, well done." : `Not quite. It's ${q.answer}, see passage ${q.passage}.`;
  el("feedback").className = `note ${right ? "good" : "bad"}`;
  el("next").textContent = current + 1 < round.length ? "Next question" : "See my score";
  el("next").hidden = false;
  el("next").focus({ preventScroll: true });
}

function finish() {
  const right = round.length - missed.length;
  if (!isRetry) {
    scores[topic.file] = `${right}/${round.length}`;
    localStorage.setItem("checkpoint-scores", JSON.stringify(scores));
  }
  screen("results");
  el("count").textContent = "Finished";
  el("score").textContent = `${right}/${round.length}`;
  el("score").className = `score ${missed.length === 0 ? "good" : ""}`;
  el("verdict").textContent = missed.length === 0
    ? "Full marks. Nothing to review."
    : missed.length === 1 ? "One to review below." : `${missed.length} to review below.`;
  el("right-count").textContent = `${right} correct`;
  el("wrong-count").textContent = missed.length ? `${missed.length} wrong` : "";
  el("missed").replaceChildren(...missed.map(({ q, picked }) => {
    const item = make("li", "");
    item.append(
      make("p", "missed-q", q.question),
      make("p", "yours", `${picked}. ${q.options[picked]}`),
      make("p", "answer", `${q.answer}. ${q.options[q.answer]}`),
      make("p", "where", `Explained in passage ${q.passage}`),
    );
    return item;
  }));
  el("retry").hidden = missed.length === 0;
  el("retry").textContent = missed.length === 1 ? "Retry the one I missed" : `Retry the ${missed.length} I missed`;
  (missed.length ? el("retry") : el("restart")).focus({ preventScroll: true });
}

el("next").onclick = () => {
  current++;
  if (current < round.length) show();
  else finish();
};
el("retry").onclick = () => start(missed.map(m => m.q), true);
el("restart").onclick = () => start(topic.questions, false);
el("home").onclick = showCover;

// Keyboard: press A, B, C or D to answer.
document.onkeydown = event => {
  if (event.metaKey || event.ctrlKey || event.altKey || el("quiz").hidden) return;
  const letter = event.key.toUpperCase();
  if (round[current] && letter in round[current].options) choose(letter);
};

// Load every topic file, then show the cover.
Promise.all(TOPICS.map(t =>
  fetch(t.file)
    .then(response => response.ok ? response.json() : null)
    .then(data => { t.questions = data; })
    .catch(() => { t.questions = null; })
)).then(showCover);
