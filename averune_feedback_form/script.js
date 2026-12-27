/*
  AVERUNE feedback form
  1) Deploy the Google Apps Script from Code.gs as a Web App.
  2) Paste the deployed Web App URL below.
*/
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxjTuGdjUMbvEoBUpUzUSyjicwsnWoafx36UG1Rc_73fL6lj8lE8GRBGCo2tnggmGPF/exec";

const form = document.getElementById("feedback-form");
const successPanel = document.getElementById("success-panel");
const progressBar = document.getElementById("progress-bar");
const progressLabel = document.getElementById("progress-label");
const toast = document.getElementById("toast");

const ratings = { overall: 0, clarity: 0, engagement: 0, relevance: 0 };

document.querySelectorAll(".stars").forEach(group => {
  const key = group.dataset.name;
  for (let value = 1; value <= 5; value++) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "star";
    button.textContent = "★";
    button.setAttribute("aria-label", `${value} out of 5`);
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      ratings[key] = value;
      [...group.children].forEach((star, index) => {
        const active = index < value;
        star.classList.toggle("active", active);
        star.setAttribute("aria-pressed", String(active));
      });
      updateProgress();
    });
    group.appendChild(button);
  }
});

function updateProgress() {
  const fields = [
    ...form.querySelectorAll('textarea[required]'),
    ...form.querySelectorAll('input[name="recommend"]')
  ];
  const textDone = fields.filter(el => el.type === "radio"
    ? form.querySelector('input[name="recommend"]:checked')
    : el.value.trim().length > 0).length;
  const ratingDone = Object.values(ratings).filter(v => v > 0).length;
  const percent = Math.round(((textDone + ratingDone) / (fields.length + 4)) * 100);
  progressBar.style.width = `${percent}%`;
  progressLabel.textContent = `${percent}% completed`;
}
form.addEventListener("input", updateProgress);
form.addEventListener("change", updateProgress);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

form.addEventListener("submit", async event => {
  event.preventDefault();

  const missingRating = Object.entries(ratings).find(([, value]) => !value);
  if (missingRating) {
    showToast("Please rate all four areas before submitting.");
    document.querySelector(`[data-name="${missingRating[0]}"]`).scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  if (!form.reportValidity()) return;
  if (GOOGLE_SCRIPT_URL.includes("PASTE_YOUR")) {
    showToast("Connect your Google Sheet first by adding the Apps Script URL in script.js.");
    return;
  }

  const button = form.querySelector(".submit-btn");
  const buttonText = button.querySelector("span");
  button.disabled = true;
  buttonText.textContent = "Submitting...";

  const data = Object.fromEntries(new FormData(form).entries());
  const payload = {
    ...data,
    overall: ratings.overall,
    clarity: ratings.clarity,
    engagement: ratings.engagement,
    relevance: ratings.relevance,
    submittedAt: new Date().toISOString(),
    source: "AVERUNE Launch Webinar Feedback"
  };

  try {
    // no-cors is used because Google Apps Script Web Apps do not expose
    // browser CORS response headers. The request is sent, but the browser
    // cannot read the server response. Check the Google Sheet to verify rows.
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });

    form.hidden = true;
    successPanel.hidden = false;
    progressBar.style.width = "100%";
    progressLabel.textContent = "100% completed";
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    console.error("Feedback submission error:", error);
    showToast("Could not send your response. Please check your connection and try again.");
    button.disabled = false;
    buttonText.textContent = "Submit feedback";
  }
});

document.getElementById("another-response").addEventListener("click", () => {
  form.reset();
  Object.keys(ratings).forEach(key => {
    ratings[key] = 0;
    const group = document.querySelector(`[data-name="${key}"]`);
    [...group.children].forEach(star => {
      star.classList.remove("active");
      star.setAttribute("aria-pressed", "false");
    });
  });
  form.hidden = false;
  successPanel.hidden = true;
  const button = form.querySelector(".submit-btn");
  button.disabled = false;
  button.querySelector("span").textContent = "Submit feedback";
  updateProgress();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

updateProgress();
