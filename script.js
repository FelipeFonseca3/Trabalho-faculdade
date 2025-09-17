
const form = document.getElementById("simple-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const birthdateInput = document.getElementById("birthdate");
const notification = document.getElementById("notification");

function showNotification(message) {
  notification.textContent = message;
  notification.style.display = "block";

  setTimeout(() => {
    notification.style.display = "none";
  }, 3000);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const birthdate = birthdateInput.value;

  if (!/^[A-Za-zÀ-ÿ]+(\s+[A-Za-zÀ-ÿ]+)+$/.test(name)) {
    showNotification("⚠️ Digite seu nome completo!");
    nameInput.focus();
    return;
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    showNotification("⚠️ Insira um e-mail válido!");
    emailInput.focus();
    return;
  }

  showNotification("✅ Formulário enviado com sucesso!");

  form.reset();
});
