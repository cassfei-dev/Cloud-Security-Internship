// Runs when the Check button is clicked
function checkPassword() {
    const password = document.getElementById("password").value;
    let score = 0;
    let tips = "";

    if (password.length >= 12) {
        score++;
    } else {
        tips += "Use at least 12 characters. ";
    }

    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) {
        score++;
    } else {
        tips += "Mix uppercase and lowercase letters. ";
    }

    if (/[0-9]/.test(password)) {
        score++;
    } else {
        tips += "Add a number. ";
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    } else {
        tips += "Add a symbol. ";
    }

    let level = "Weak";
    if (score === 4) {
        level = "Strong";
    } else if (score >= 2 && password.length >= 8) {
        level = "Medium";
    }

    document.getElementById("result").textContent = level + ". " + tips;
}

document.getElementById("checkButton").addEventListener("click", checkPassword);
