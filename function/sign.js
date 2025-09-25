const patterns = {
  username: /^[a-zA-Z0-9_]{3,20}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  password:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
};

const signupForm = document.getElementById("signupForm");
const usernameField = document.getElementById("username");
const emailField = document.getElementById("email");
const passwordField = document.getElementById("password");
const confirmPasswordField = document.getElementById("confirmPassword");
const agreeTermsField = document.getElementById("agreeTerms");
const signupBtn = document.getElementById("signupBtn");
const togglePassword = document.getElementById("togglePassword");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

function validateUsername() {
  const username = usernameField.value.trim();
  const usernameError = document.getElementById("usernameError");
  const usernameSuccess = document.getElementById("usernameSuccess");

  usernameError.style.display = "none";
  usernameSuccess.style.display = "none";
  usernameField.classList.remove("is-invalid", "is-valid");

  if (username === "") {
    showError(usernameField, usernameError, "Username is required");
    return false;
  }

  if (username.length < 3) {
    showError(
      usernameField,
      usernameError,
      "Username must be at least 3 characters",
    );
    return false;
  }

  if (!patterns.username.test(username)) {
    showError(
      usernameField,
      usernameError,
      "Username can only contain letters, numbers, and underscores",
    );
    return false;
  }

  showSuccess(usernameField, usernameSuccess, "Username available");
  return true;
}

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

  if (confirmPasswordField.value) {
    validateConfirmPassword();
  }

  return true;
}

function validateConfirmPassword() {
  const password = passwordField.value;
  const confirmPassword = confirmPasswordField.value;
  const confirmPasswordError = document.getElementById("confirmPasswordError");
  const confirmPasswordSuccess = document.getElementById(
    "confirmPasswordSuccess",
  );

  // Reset states
  confirmPasswordError.style.display = "none";
  confirmPasswordSuccess.style.display = "none";
  confirmPasswordField.classList.remove("is-invalid", "is-valid");

  if (confirmPassword === "") {
    showError(
      confirmPasswordField,
      confirmPasswordError,
      "Please confirm your password",
    );
    return false;
  }

  if (password !== confirmPassword) {
    showError(
      confirmPasswordField,
      confirmPasswordError,
      "Passwords do not match",
    );
    return false;
  }

  showSuccess(confirmPasswordField, confirmPasswordSuccess, "Passwords match");
  return true;
}

function validateTerms() {
  const termsError = document.getElementById("termsError");
  termsError.style.display = "none";

  if (!agreeTermsField.checked) {
    showError(
      agreeTermsField,
      termsError,
      "You must agree to the terms and conditions",
    );
    return false;
  }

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

function togglePasswordVisibility(passwordInput, toggleIcon) {
  const type =
    passwordInput.getAttribute("type") === "password" ? "text" : "password";
  passwordInput.setAttribute("type", type);

  if (type === "text") {
    toggleIcon.classList.remove("fa-eye");
    toggleIcon.classList.add("fa-eye-slash");
  } else {
    toggleIcon.classList.remove("fa-eye-slash");
    toggleIcon.classList.add("fa-eye");
  }
}

togglePassword.addEventListener("click", function () {
  togglePasswordVisibility(passwordField, this);
});

toggleConfirmPassword.addEventListener("click", function () {
  togglePasswordVisibility(confirmPasswordField, this);
});

usernameField.addEventListener("input", validateUsername);
usernameField.addEventListener("blur", validateUsername);
emailField.addEventListener("input", validateEmail);
emailField.addEventListener("blur", validateEmail);
passwordField.addEventListener("input", validatePassword);
passwordField.addEventListener("blur", validatePassword);
confirmPasswordField.addEventListener("input", validateConfirmPassword);
confirmPasswordField.addEventListener("blur", validateConfirmPassword);
agreeTermsField.addEventListener("change", validateTerms);

signupForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const isUsernameValid = validateUsername();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmPasswordValid = validateConfirmPassword();
  const isTermsValid = validateTerms();

  if (
    isUsernameValid &&
    isEmailValid &&
    isPasswordValid &&
    isConfirmPasswordValid &&
    isTermsValid
  ) {
    signupBtn.disabled = true;
    signupBtn.innerHTML =
      '<i class="fas fa-spinner fa-spin me-2"></i>Creating Account...';

    setTimeout(() => {
      alert("Account created successfully! (This is just a demo)");

      signupBtn.disabled = false;
      signupBtn.innerHTML =
        '<i class="fas fa-user-plus me-2"></i>Create Account';
    }, 2000);
  } else {
    if (!isUsernameValid) {
      usernameField.focus();
    } else if (!isEmailValid) {
      emailField.focus();
    } else if (!isPasswordValid) {
      passwordField.focus();
    } else if (!isConfirmPasswordValid) {
      confirmPasswordField.focus();
    }
  }
});

function clearValidation(field, errorId, successId) {
  field.addEventListener("focus", function () {
    this.classList.remove("is-invalid", "is-valid");
    document.getElementById(errorId).style.display = "none";
    document.getElementById(successId).style.display = "none";
  });
}

clearValidation(usernameField, "usernameError", "usernameSuccess");
clearValidation(emailField, "emailError", "emailSuccess");
clearValidation(passwordField, "passwordError", "passwordSuccess");
clearValidation(
  confirmPasswordField,
  "confirmPasswordError",
  "confirmPasswordSuccess",
);
