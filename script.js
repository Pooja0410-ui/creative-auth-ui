const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.querySelector(".login");
const signupForm = document.querySelector(".signup");

loginTab.onclick = () => {
  loginTab.classList.add("active");
  signupTab.classList.remove("active");
  loginForm.classList.add("active");
  signupForm.classList.remove("active");
};

signupTab.onclick = () => {
  signupTab.classList.add("active");
  loginTab.classList.remove("active");
  signupForm.classList.add("active");
  loginForm.classList.remove("active");
};

function togglePass(id) {
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

document.getElementById("signupForm").addEventListener("submit", e => {
  e.preventDefault();
  const pass = document.getElementById("signupPass").value;
  const confirm = document.getElementById("confirmPass").value;

  if (pass !== confirm) {
    document.getElementById("signupError").innerText =
      "Passwords do not match";
  } else {
    document.getElementById("signupError").innerText = "";
    alert("Signup successful (frontend demo)");
  }
});
