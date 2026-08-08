function toggleTheme() {
  let body = document.body;
  let button = document.getElementById("themeBtn");

  body.classList.toggle("light-theme");

  if (body.classList.contains("light-theme")) {
    button.innerHTML = "Light";

    localStorage.setItem("theme", "light");
  } else {
    button.innerHTML = " Dark";

    localStorage.setItem("theme", "dark");
  }
}

/* Apply Saved Theme */

function loadTheme() {
  let savedTheme = localStorage.getItem("theme");

  let button = document.getElementById("themeBtn");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");

    button.innerHTML = " Light";
  } else {
    document.body.classList.remove("light-theme");

    button.innerHTML = " Dark";
  }
}

function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (username == "admin" && password == "1234") {
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("msg").innerHTML = "Invalid Username or Password";
  }
}

loadTheme();
