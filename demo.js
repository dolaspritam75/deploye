function togglePassword() {
    let pass = document.getElementById("password");
    if (pass.type === "password") {
        pass.type = "text";
    } else {
        pass.type = "password";
    }
}

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let msg = document.getElementById("message");

    if (user === "admin" && pass === "1234") {
        msg.style.color = "lightgreen";
        msg.textContent = "Login Successful ✅";
    } else {
        msg.style.color = "red";
        msg.textContent = "Invalid Username or Password ❌";
    }
});