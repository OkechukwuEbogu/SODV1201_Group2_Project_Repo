//login.js
document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("loginForm");

  if (!form) return;

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      alert("Invalid email or password");
      return;
    }

    if (user.role !== role) {
      alert("Wrong role selected");
      return;
    }

    // Save logged in user
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    if (role === "owner") {
      window.location.href = "owner.html";
    } else {
      window.location.href = "coworker.html";
    }
  });

});





//signup.js

document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("signupForm");

  if (!form) return;

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if user already exists
    const exists = users.find(user => user.email === email);

    if (exists) {
      alert("User already exists");
      return;
    }

    const newUser = {
      firstName,
      lastName,
      email,
      password,
      role
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");

    window.location.href = "index.html";
  });

});