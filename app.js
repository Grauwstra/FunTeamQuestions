const questionText = document.querySelector("#question-text");
const questionCategory = document.querySelector("#question-category");
const categorySelect = document.querySelector("#category-select");
const nextButton = document.querySelector("#next-question");
const copyButton = document.querySelector("#copy-question");
const countMessage = document.querySelector("#question-count");
const statusMessage = document.querySelector("#status-message");
const errorMessage = document.querySelector("#question-error");

let questions = [];
let categories = new Map();
let currentQuestionId = null;

function getAvailableQuestions() {
  const selectedCategory = categorySelect.value;
  return questions.filter((question) => (
    selectedCategory === "all" || question.category === selectedCategory
  ));
}

function showRandomQuestion() {
  const availableQuestions = getAvailableQuestions();
  const candidates = availableQuestions.filter((question) => question.id !== currentQuestionId);
  const pool = candidates.length > 0 ? candidates : availableQuestions;
  const question = pool[Math.floor(Math.random() * pool.length)];

  if (!question) {
    return;
  }

  currentQuestionId = question.id;
  questionText.textContent = question.text;
  questionCategory.textContent = categories.get(question.category) ?? question.category;
  statusMessage.textContent = "";
  copyButton.disabled = false;
}

async function loadQuestions() {
  try {
    const response = await fetch("icebreaker-questions.json");
    if (!response.ok) {
      throw new Error(`Question data request failed (${response.status}).`);
    }

    const data = await response.json();
    if (!Array.isArray(data.questions) || !Array.isArray(data.categories) || data.questions.length === 0) {
      throw new Error("The question data is missing or has an invalid format.");
    }

    questions = data.questions;
    categories = new Map(data.categories.map((category) => [category.id, category.label]));

    categorySelect.replaceChildren();
    categorySelect.add(new Option("All themes", "all"));
    for (const category of data.categories) {
      categorySelect.add(new Option(category.label, category.id));
    }
    categorySelect.disabled = false;
    nextButton.disabled = false;
    countMessage.textContent = `${questions.length} questions across ${data.categories.length} themes`;
    showRandomQuestion();
  } catch (error) {
    questionText.textContent = "We couldn’t load the questions.";
    questionCategory.textContent = "Something went wrong";
    errorMessage.textContent = `${error.message} Please refresh the page to try again.`;
    errorMessage.hidden = false;
    countMessage.textContent = "";
  }
}

nextButton.addEventListener("click", showRandomQuestion);
categorySelect.addEventListener("change", showRandomQuestion);
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(questionText.textContent);
    statusMessage.textContent = "Copied to your clipboard.";
  } catch {
    statusMessage.textContent = "Copy isn’t available in this browser. You can select the question to copy it.";
  }
});

loadQuestions();
