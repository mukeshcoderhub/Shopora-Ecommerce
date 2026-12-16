import { getUserDetails } from "./user.js";

const user = await getUserDetails();
const { cart } = user;
let CartTotal = 0;

const cartItemsContainer = document.querySelector(".cart-items");
const cartTotalSpan = document.querySelector("#cartTotal");
const purchaseBtn = document.querySelector("#purchaseBtn");

purchaseBtn.addEventListener("click", () => {
  if (cart.length == 0) {
    return;
  }

  const updatedUser = { ...user, cart: [] };
  localStorage.setItem("user", JSON.stringify(updatedUser));
  alert("Order placed successfully!");
  location.reload();
});

const getCartData = () => {
  //cart total

  CartTotal = cart.reduce((a, e) => {
    return a + e.price;
  }, 0);

  cartTotalSpan.textContent = `${CartTotal.toFixed(2)}`;

  //show cart items

  cartItemsContainer.innerHTML = "";
  cart.forEach((e) => {
    const item = document.createElement("div");
    item.classList.add("cart-item");
    item.dataset.id = e.id;

    item.innerHTML = `<div class="img-div">
              <img
                src=${e.images}
                alt=""
              />
            </div>
            <div class="title-div">${e.title}</div>
            <div class="price-div">
              <span>${e.price}$</span>
              <i id="removeBtn" class="fa-solid fa-circle-minus"></i>
            </div>`;

    cartItemsContainer.append(item);
  });
};

getCartData();

cartItemsContainer.addEventListener("click", (e) => {
  const item = e.target.closest(".cart-item");
  const removeBtn = e.target.closest("#removeBtn");
  if (item) {
    const id = item.dataset.id;
    if (removeBtn) {
      const updatedCart = cart.filter((e) => e.id != id);

      const UpdatedUser = { ...user, cart: updatedCart };
      localStorage.setItem("user", JSON.stringify(UpdatedUser));
      location.reload();
    }
  }
});
