import { getProductData } from "./products.js";
import { getUserDetails } from "./user.js";

const productData = await getProductData();
const productsContainer = document.querySelector(".products");
const filterContainer = document.querySelector(".filters");

const showProductData = (data) => {
  productsContainer.innerHTML = "";
  data.forEach((e) => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.dataset.id = e.id;
    productDiv.innerHTML = `<img
            src=${e.images}
            alt=""
          />
          <p class="title">${e.title}</p>
          <div class="price-sec">
            <div class="price-sec-right">
              <p id="disscountPrice">${e.price}$</p>
              <span id="orignalPrice">${(e.price / (1 - e.discountPercentage / 100)).toFixed(2)}$</span><span id="disscount">${e.discountPercentage}% off</span>
            </div>
            <span id="category">${e.category}</span>
          </div>

          <button class="addToCart">Add to Cart</button>`;
    productsContainer.append(productDiv);
  });
};

showProductData(productData);

const filtersSet = [
  ...new Map(productData.map((item) => [item.category, item])).values(),
];

filtersSet.forEach((e) => {
  const filterButton = document.createElement("button");
  filterButton.textContent = `${e.category}`;
  filterButton.classList.add("filter-btn");
  filterButton.dataset.categoryType = `${e.category}`;
  filterContainer.append(filterButton);
});

filterContainer.addEventListener("click", (e) => {
  const button = e.target.closest(".filter-btn");

  if (button) {
    const categoryType = button.dataset.categoryType;

    const filterProducts = productData.filter((e) => {
      return e.category === categoryType;
    });

    showProductData(filterProducts);
  }
});

productsContainer.addEventListener("click", (e) => {
  const product = e.target.closest(".product");
  const addToCart = e.target.closest(".addToCart");

  if (product && addToCart) {
    const id = product.dataset.id;

    const user = getUserDetails();
    if (!user) {
      alert("Login first");
      window.location.href = "index.html";
      return;
    }

    const addTocartProduct = productData.find((p) => p.id == id);

    const isAlreadyExits = user.cart.find((p) => p.id == id);

    if (isAlreadyExits) {
      alert("Item already added to cart,  Please checkout your cart!");
      return;
    }

    const updatedCart = [...user.cart, addTocartProduct];

    const updatedUser = {
      ...user,
      cart: updatedCart,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));
    alert("Items added to cart successfully!");
  }
});
