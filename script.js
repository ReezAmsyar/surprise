const screens = ["welcome", "question", "sure", "really-sure", "gift", "final"];
let yesStillAvailable = true;

function showScreen(id) {
  screens.forEach((screenId) => {
    const screen = document.getElementById(screenId);
    screen.classList.toggle("active", screenId === id);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateQuestionButtons() {
  const yesButton = document.getElementById("yes-btn");
  yesButton.hidden = !yesStillAvailable;
  document.getElementById("question-hint").textContent = yesStillAvailable
    ? "Choose carefully hehe."
    : "Hehe, I think you know which one to choose now. ♡";
}

document.getElementById("continue-btn").addEventListener("click", () => {
  updateQuestionButtons();
  showScreen("question");
});

document.getElementById("yes-btn").addEventListener("click", () => showScreen("sure"));
document.getElementById("no-btn").addEventListener("click", () => showScreen("gift"));

document.getElementById("really-yes-btn").addEventListener("click", () => showScreen("really-sure"));

document.getElementById("sure-no-btn").addEventListener("click", () => {
  yesStillAvailable = false;
  updateQuestionButtons();
  showScreen("question");
});

document.getElementById("last-no-btn").addEventListener("click", () => {
  yesStillAvailable = false;
  updateQuestionButtons();
  showScreen("question");
});

const modal = document.getElementById("gift-modal");
function openGiftModal() {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.getElementById("close-modal").focus();
}
function closeGiftModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}
document.getElementById("open-gift").addEventListener("click", openGiftModal);
document.getElementById("close-modal").addEventListener("click", closeGiftModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeGiftModal();
});

document.getElementById("claim-gift").addEventListener("click", () => {
  closeGiftModal();
  showScreen("final");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("show")) closeGiftModal();
});

const whatsappMessage = "okayy i tak merajuk dah hehe ❤️";
const whatsappNumber = "60132004296";
document.getElementById("whatsapp-link").href =
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
