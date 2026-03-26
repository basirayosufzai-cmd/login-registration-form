// ----------------------
// LOGIN FORM
// ----------------------
const loginBox = document.querySelectorAll(".form-box")[0];
if (loginBox) {
    const loginEmail = loginBox.querySelector("input[type='email']");
    const loginPass = loginBox.querySelector("input[type='password']");
    const loginBtn = loginBox.querySelector(".btn-main");

    const loginMsg = document.createElement("p");
    loginMsg.style.fontSize = "13px";
    loginMsg.style.marginTop = "10px";
    loginMsg.style.fontWeight = "bold";
    loginBox.appendChild(loginMsg);

    loginBtn.addEventListener("click", function () {
        if (loginEmail.value === "" || loginPass.value === "") {
            loginMsg.style.color = "red";
            loginMsg.textContent = "Please fill all fields";
        } else {
            loginMsg.style.color = "green";
            loginMsg.textContent = "Login successful!";
        }
    });
}



// ----------------------
// REGISTRATION FORM
// ----------------------
const registerBox = document.querySelectorAll(".form-box")[1];
if (registerBox) {
    const inputs = registerBox.querySelectorAll("input");
    const continueBtn = registerBox.querySelector(".btn-main");
    const agreeCheck = registerBox.querySelector("#terms");

    const regMsg = document.createElement("p");
    regMsg.style.fontSize = "13px";
    regMsg.style.marginTop = "10px";
    regMsg.style.fontWeight = "bold";
    registerBox.appendChild(regMsg);

    continueBtn.addEventListener("click", function () {
        let empty = false;

        inputs.forEach(input => {
            if (input.type !== "checkbox" && input.value === "") {
                empty = true;
            }
        });

        if (empty) {
            regMsg.style.color = "red";
            regMsg.textContent = "Please fill all fields";
            return;
        }

        if (!agreeCheck.checked) {
            regMsg.style.color = "red";
            regMsg.textContent = "You must agree with Terms and Conditions";
            return;
        }

        regMsg.style.color = "green";
        regMsg.textContent = "Registration successful!";
    });
}
