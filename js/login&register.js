// ==========< variabels (properties) >==============

const container = document.querySelector(".container");
const loginLink = document.querySelector(".signInLink");
const registerLink = document.querySelector(".signUpLink");
const loginForm = document.querySelector(".form.login .form-box");
const registerForm = document.querySelector(".form.register .form-box");
const email = document.querySelector(".email");
const LoginName = document.querySelector(".loginName");
const loginPassword = document.querySelector(".loginPass");
const registerName = document.querySelector(".registerName");
const registerEmail = document.querySelector(".registerEmail");
const registerPass = document.querySelector(".registerPass");
const tostMessage = document.querySelector(".tost-message ");

// ==========< animation toggel login and register >==============
registerLink.addEventListener("click", () => {
  container.classList.add("active");
});
loginLink.addEventListener("click", () => {
  container.classList.remove("active");
});

// =================< login functions >============================

loginForm.addEventListener("input", () => {
  validatLoginFields();
});
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const userPassword = loginPassword.value.trim();
  const userName = LoginName.value.trim();
  if (validatLoginFields()) {
    const user = {
      userName: userName,
      userPassword: userPassword,
    };
    const loginUser = JSON.parse(localStorage.getItem("user"));
    if (loginUser) {
      if (
        user.userName === loginUser.userName &&
        user.userPassword === loginUser.userPassword
      ) {
        setTost(
          "Welcome back! You’ve logged in successfully",
          "#c378f8",
          loginForm
        );
        setTimeout(() => {
          location.assign("home.html");
        }, 2000);
      } else {
        setTost("Email or password is wrong", "#fb503e", loginForm);
      }
    } else {
      setTost(
        "We couldn’t find your account. Create one now",
        "#fb503e",
        "add",
        loginForm
      );
    }
  } else {
    console.log("some thing rong");
    loginForm.reset();
  }
});
function validatLoginFields() {
  const userPassword = loginPassword.value.trim();
  const userName = LoginName.value.trim();
  let valid = true;
  if (!userName || userName === "") {
    setError(LoginName, "Name Is Required");
    valid = false;
  } else {
    removeError(LoginName);
  }
  if (!userPassword || userPassword === "") {
    setError(loginPassword, "Password is Required");
    valid = false;
  } else {
    removeError(loginPassword);
  }
  return valid;
}
// ==============================================================================
// =================< register functions >============================

registerForm.addEventListener("input", () => {
  validatRegisterFields();
});
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const userPassword = registerPass.value.trim();
  const userEmail = registerEmail.value.trim();
  const userName = registerName.value.trim();
  console.log(validatRegisterFields());
  if (validatRegisterFields()) {
    const user = {
      userName: userName,
      userEmail: userEmail,
      userPassword: userPassword,
    };
    localStorage.setItem("user", JSON.stringify(user));
    setTost(
      "Registration successful. Please log in to continue",
      "#c378f8",
      "remove",
      registerForm
    );
  } else {
    console.log("some thing rong");
    registerForm.reset();
  }
});
function validatRegisterFields() {
  const userPassword = registerPass.value.trim();
  const userEmail = registerEmail.value.trim();
  const userName = registerName.value.trim();
  let valid = true;
  if (!userName || userName === "") {
    setError(registerName, "Name Is Required");
    valid = false;
  } else {
    removeError(registerName);
  }
  if (!userPassword || userPassword === "") {
    setError(registerPass, "Password is Required");
    valid = false;
  } else {
    removeError(registerPass);
  }
  if (!userEmail || userEmail === "") {
    setError(registerEmail, "Email Is Required");
    valid = false;
  } else {
    removeError(registerEmail);
  }
  return valid;
}
// ==============================================================================
// =====================< global functions >=====================================
function setError(ele, msg) {
  const parent = ele.parentElement;
  const errorElement = parent.querySelector(".error-message");
  errorElement.innerText = msg;
}
function removeError(ele) {
  const parent = ele.parentElement;
  const errorElement = parent.querySelector(".error-message");
  errorElement.innerText = "";
}
function setTost(msg, color, method, form) {
  tostMessage.innerHTML = msg;
  tostMessage.style.backgroundColor = color;
  tostMessage.style.transform = "translateX(0)";
  setTimeout(() => {
    tostMessage.style.transform = "translateX(-400px)";
    if (method) {
      container.classList[method]("active");
    }
    form.reset();
  }, 3000);
}
// ===================< block register and login if there is auser >=====
const loginUser = JSON.parse(localStorage.getItem("user"));
const currentPage = window.location.pathname.split("/").pop();

if (loginUser && currentPage === "login&register.html") {
  location.assign("home.html");
}
// =================< if url contain active >========================
const url = location.href.split("?").pop();
if (url === "active") {
  container.classList.add("active");
}
