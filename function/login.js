const patterns = {
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  password:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
};

const loginForm = document.getElementById("loginForm");
const emailField = document.getElementById("email");
const passwordField = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const togglePassword = document.getElementById("togglePassword");

function validateEmail() {
  const email = emailField.value.trim();
  const emailError = document.getElementById("emailError");
  const emailSuccess = document.getElementById("emailSuccess");

  emailError.style.display = "none";
  emailSuccess.style.display = "none";
  emailField.classList.remove("is-invalid", "is-valid");

  if (email === "") {
    showError(emailField, emailError, "Email is required");
    return false;
  }

  if (!patterns.email.test(email)) {
    showError(emailField, emailError, "Please enter a valid email address");
    return false;
  }

  showSuccess(emailField, emailSuccess, "Valid email");
  return true;
}

function validatePassword() {
  const password = passwordField.value;
  const passwordError = document.getElementById("passwordError");
  const passwordSuccess = document.getElementById("passwordSuccess");

  passwordError.style.display = "none";
  passwordSuccess.style.display = "none";
  passwordField.classList.remove("is-invalid", "is-valid");

  if (password === "") {
    showError(passwordField, passwordError, "Password is required");
    return false;
  }

  if (password.length < 8) {
    showError(
      passwordField,
      passwordError,
      "Password must be at least 8 characters",
    );
    return false;
  }

  if (!patterns.password.test(password)) {
    showError(
      passwordField,
      passwordError,
      "Password must contain uppercase, lowercase, number and special character",
    );
    return false;
  }

  showSuccess(passwordField, passwordSuccess, "Strong password");
  return true;
}

function showError(field, errorElement, message) {
  field.classList.add("is-invalid");
  errorElement.textContent = message;
  errorElement.style.display = "block";
}

function showSuccess(field, successElement, message) {
  field.classList.add("is-valid");
  successElement.textContent = message;
  successElement.style.display = "block";
}

togglePassword.addEventListener("click", function () {
  const type =
    passwordField.getAttribute("type") === "password" ? "text" : "password";
  passwordField.setAttribute("type", type);

  if (type === "text") {
    this.classList.remove("fa-eye");
    this.classList.add("fa-eye-slash");
  } else {
    this.classList.remove("fa-eye-slash");
    this.classList.add("fa-eye");
  }
});

emailField.addEventListener("input", validateEmail);
emailField.addEventListener("blur", validateEmail);
passwordField.addEventListener("input", validatePassword);
passwordField.addEventListener("blur", validatePassword);

// Form submission
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Validate all fields
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();

  if (isEmailValid && isPasswordValid) {
    loginBtn.disabled = true;
    loginBtn.innerHTML =
      '<i class="fas fa-spinner fa-spin me-2"></i>Signing In...';

    setTimeout(() => {
      alert("Login successful! (This is just a demo)");

      loginBtn.disabled = false;
      loginBtn.innerHTML = '<i class="fas fa-sign-in-alt me-2"></i>Sign In';
    }, 2000);
  } else {
    if (!isEmailValid) {
      emailField.focus();
    } else if (!isPasswordValid) {
      passwordField.focus();
    }
  }
});

emailField.addEventListener("focus", function () {
  this.classList.remove("is-invalid", "is-valid");
  document.getElementById("emailError").style.display = "none";
  document.getElementById("emailSuccess").style.display = "none";
});

passwordField.addEventListener("focus", function () {
  this.classList.remove("is-invalid", "is-valid");
  document.getElementById("passwordError").style.display = "none";
  document.getElementById("passwordSuccess").style.display = "none";
});
