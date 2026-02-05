const toggleButton = document.getElementById("toggleServices");
const serviceList = document.getElementById("serviceList");
const form = document.getElementById("contactForm");
const result = document.getElementById("formResult");

toggleButton.addEventListener("click", () => {
  serviceList.style.display =
    serviceList.style.display === "none" ? "block" : "none";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value;
  result.textContent = `Thanks, ${name}. Your message was submitted.`;
  form.reset();
});
