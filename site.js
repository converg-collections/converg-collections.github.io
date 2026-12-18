"use strict";

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");
const statusLine = document.querySelector(".notice");
let statusTimeout;

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.querySelector("use").setAttribute("href", open ? "#close" : "#menu");
}

toggle.hidden = false;
document.documentElement.classList.add("enhanced");
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest(".mast")) setMenu(false);
});
window.matchMedia("(max-width: 56rem)").addEventListener("change", () => setMenu(false));

function announce(message) {
  clearTimeout(statusTimeout);
  statusLine.textContent = message;
  statusTimeout = setTimeout(() => { statusLine.textContent = ""; }, 3000);
}

function selectSnippet(element) {
  element.scrollIntoView({ block: "center" });
  const range = document.createRange();
  range.selectNodeContents(element);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

for (const button of document.querySelectorAll("[data-copy]")) {
  const snippet = document.getElementById(button.dataset.copy);
  if (!snippet) continue;
  const icon = button.querySelector("use");
  let reset;
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(snippet.textContent);
    } catch {
      selectSnippet(snippet);
      announce("Text selected. Use your device’s Copy command.");
      return;
    }
    clearTimeout(reset);
    icon.setAttribute("href", "#check");
    button.classList.add("copied");
    announce({ install: "Install command copied.", callback: "Callback configuration copied.", play: "Verification play copied." }[snippet.id]);
    reset = setTimeout(() => {
      icon.setAttribute("href", "#copy");
      button.classList.remove("copied");
    }, 2400);
  });
}
