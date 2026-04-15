let savedUser = "user";
let savedPass = "123";

function hideAll() {
  document.querySelectorAll(".section").forEach(s => s.style.display = "none");
  document.querySelectorAll(".form-container").forEach(f => f.style.display = "none");
}

function showSection(id) {
  hideAll();
  document.getElementById(id).style.display = "block";
}

function showLogin() {
  hideAll();
  document.getElementById("login").style.display = "block";
}

function showSignup() {
  hideAll();
  document.getElementById("signup").style.display = "block";
}

function goHome() {
  showSection("home");
}

function register() {
  savedUser = document.getElementById("newUser").value;
  savedPass = document.getElementById("newPass").value;
  alert("Account Created!");
  goHome();
}

function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  let role = document.getElementById("role").value;

  if ((role === "admin" && user === "admin" && pass === "123") ||
      (role === "user" && user === savedUser && pass === savedPass)) {
    alert("Login Successful!");
    showSection("services");
  } else {
    alert("Invalid Login");
  }
}

// default page
showSection("home");