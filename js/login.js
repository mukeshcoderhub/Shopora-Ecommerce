const loginOpenBtn = document.getElementById("loginOpenBtn");
const loginContainer = document.getElementById("loginContainer");
const loginCloseBtn = document.getElementById("closeLoginBtn");
const logoutBtn = document.getElementById("logoutBtn");

const form = document.querySelector("form");
const userInfo = document.querySelector(".user-info");

loginOpenBtn.addEventListener("click", () => {
  loginContainer.classList.toggle("remove");
});

loginCloseBtn.addEventListener("click", () => {
  loginContainer.classList.toggle("remove");
});

//logout

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("user");
  logoutBtn.classList.add("remove");
  loginOpenBtn.classList.remove("remove");
  userInfo.classList.add("remove");
});

//login user and save data in localstorage

const loginUser = async (name, phone) => {
  if (!name || !phone) {
    if (!name) return alert("Enter name");
    if (!phone) return alert("Enter phone");
  }
  const regex = /^[6-9]\d{9}$/;

  if (!regex.test(phone.trim())) {
    return alert("Enter correct Phone");
  }

  const user = {
    name: name,
    phone: phone,
    cart: [],
    wishlist: [],
    orders: [],
  };

  localStorage.setItem("user", JSON.stringify(user));
  getUserData();
  window.location.reload();
};

//get user data
const getUserData = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    return;
  }

  const nameSpan = document.querySelector("#user-info-name");
  nameSpan.textContent = `${user.name}`;

  loginContainer.classList.add("remove");
  loginOpenBtn.classList.add("remove");
  userInfo.classList.remove("remove");
  logoutBtn.classList.remove("remove");
};

getUserData();

//form handling

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name");
  const phone = document.getElementById("phone");

  loginUser(name.value, phone.value);
});
