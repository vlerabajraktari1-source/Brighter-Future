function showPassword() {
    let password = document.getElementById("password");

    if (password.type == "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}

function registerSuccess() {
    alert("Registration successful! Welcome to Brighter Future.");
    window.location.href = "index.html";
}