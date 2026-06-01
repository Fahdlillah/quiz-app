function showLogin() {
    document.getElementById("signupPage").style.display = "none";
    document.getElementById("loginPage").style.display = "block";
}

function showSignup() {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("signupPage").style.display = "block";
}

function signup() {

    let firstName = document.getElementById("firstName").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let nameRegex = /^[A-Za-z]{2,}$/;
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let passwordRegex = /^(?=.*[A-Z])(?=.*[0-9]).{6,}$/;

    if (!nameRegex.test(firstName)) {
        alert("First name must contain only letters");
        return;
    }
    if (!emailRegex.test(email)) {
        alert("Enter a valid email");
        return;
    }

    if (!passwordRegex.test(password)) {
        alert("Password must contain Minimum 6 characters, must include at least one uppercase letter and one number");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }
    showLogin();
}
