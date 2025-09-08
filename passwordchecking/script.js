function password() {
    let pass = document.getElementById("input").value;

    let hasLower = /[a-z]/.test(pass);
    let hasUpper = /[A-Z]/.test(pass);
    let hasNumber = /[0-9]/.test(pass);
    let hasSpecial = /[{}[\]()\/,><|!@#$%^&*]/.test(pass);

    let output = document.getElementById("output");

    if (hasLower && hasUpper && hasNumber && hasSpecial) {
        output.innerText = "Strong password";
    } else {
        output.textContent = "Weak password";
    }
}
