d
function showLogin() {
    hideAll();
    document.getElementById("login").classList.add("active");
}

function showSignup() {
    hideAll();
    document.getElementById("signup").classList.add("active");
}

function goBack() {
    hideAll();
    document.getElementById("welcome").classList.add("active");
}

function hideAll() {
    document.getElementById("welcome").classList.remove("active");
    document.getElementById("login").classList.remove("active");
    document.getElementById("signup").classList.remove("active");
}

function loginUser() {
    let username = document.querySelector("#login input[type = 'text']").value;
    let password = document.querySelector("#login input[type = 'password']").value;

    fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === "success") {
            window.location.href = "interface2.html";
        } else {
            alert("Invalid credentials");
        }
    });
}

function signupUser() {
    let inputs = document.querySelectorAll("#signup input");

    let username = inputs[0].value;
    let password = inputs[1].value;
    let confirm = inputs[2].value;

    if (password !== confirm) {
        alert("Passwords do not match");
        return;
    }

    fetch("http://127.0.0.1:5000/signup", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === "success") {
            alert("Account created!");
            window.location.href = "interface2.html";
        } else if (data.status === "exists") {
            alert("Username already exists");
        }
    });
}