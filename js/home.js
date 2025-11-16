const user = JSON.parse(localStorage.getItem("user"));
const userContent = document.querySelector(".user-content");
const loginContent = document.querySelector(".login ");
const loginBtn = document.querySelector("#login");
const registerBtn = document.querySelector("#sign_up");
const accountName = document.querySelector(".user-name");
// ========================================================
// =============< toggel between user and login >==========
if (user) {
  userContent.style.display = "flex";
  loginContent.style.display = "none";
} else {
  loginContent.style.display = "block";
  userContent.style.display = "none";
}
// =============< move to login and register >==============
loginBtn.addEventListener("click", () => {
  location.assign("login&register.html");
});
registerBtn.addEventListener("click", () => {
  location.assign("login&register.html" + "?active");
});
// =====================================
if (user) {
  accountName.innerHTML = user.userName;
}
