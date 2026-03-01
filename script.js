const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const successMsg = document.getElementById("successMsg");

function validateEmail(email) {
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  let valid = true;
  successMsg.textContent = "";

  // Name validation
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Name is required.";
    valid = false;
  } else {
    nameError.textContent = "";
  }

  // Email validation
  if (!validateEmail(emailInput.value)) {
    emailError.textContent = "Enter a valid email.";
    valid = false;
  } else {
    emailError.textContent = "";
  }

  // Message validation
  if (messageInput.value.trim() === "") {
    messageError.textContent = "Message cannot be empty.";
    valid = false;
  } else {
    messageError.textContent = "";
  }

  if (valid) {
    successMsg.textContent = "Form submitted successfully!";
    form.reset();
    setTimeout(() => successMsg.textContent = "", 5000);
  }
});
