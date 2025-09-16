// SIGNUP
function signup() {
  const username = document.getElementById("signupUsername").value;
  const password = document.getElementById("signupPassword").value;

  if (!username || !password) {
    alert("Please fill all fields");
    return;
  }

  // Save to localStorage
  localStorage.setItem("user", JSON.stringify({ username, password }));
  document.getElementById("signupMessage").innerText = "Signup successful. You can now log in.";
}

// LOGIN
function login() {
  const inputUsername = document.getElementById("loginUsername").value;
  const inputPassword = document.getElementById("loginPassword").value;

  const saved = JSON.parse(localStorage.getItem("user"));

  if (!saved) {
    document.getElementById("loginMessage").innerText = "No account found. Please sign up.";
    return;
  }

  if (inputUsername === saved.username && inputPassword === saved.password) {
    window.location.href = "form.html";
  } else {
    document.getElementById("loginMessage").innerText = "Invalid credentials.";
  }
}
