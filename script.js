//your JS code here. If required.

let form = document.querySelector("form");
let username = document.getElementById("username");
let password = document.getElementById("password");
let checkbox = document.getElementById("checkbox");
let existing = document.getElementById("existing");

// Check if credentials already exist
window.addEventListener("load", () => {
    if (localStorage.getItem("username") &&
        localStorage.getItem("password")) {
        existing.style.display = "block";
    }
});

// Form submission
form.addEventListener("submit", (event) => {
    event.preventDefault();

    alert("Logged in as " + username.value);

    if (checkbox.checked) {
        localStorage.setItem("username", username.value);
        localStorage.setItem("password", password.value);
        existing.style.display = "block";
    } else {
        localStorage.removeItem("username");
        localStorage.removeItem("password");
        existing.style.display = "none";
    }
});

// Login as existing user
existing.addEventListener("click", (event) => {
    event.preventDefault();

    let savedUsername = localStorage.getItem("username");

    if (savedUsername) {
        alert("Logged in as " + savedUsername);
    }
});
