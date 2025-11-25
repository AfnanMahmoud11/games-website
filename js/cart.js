const cart = document.querySelector(".products-members");
const emptyCart = document.querySelector(".empty-cart");
const totalPrice = document.querySelector(".total-price");
let items = JSON.parse(localStorage.getItem("ProductsInCart"));
let total = 0;
// ==================================================================================
function drowProducts() {
  if (items) {
    const productItems = items.map((item) => {
      total += item.price;
      return `
         <div class="card">
          <div class="img-container">
           <i class="fa-regular fa-heart"></i>
            <img src="images/card-design/left-line.png" alt="line" class="design-img left-line"/>
          <img
            src="images/card-design/top-line.png"
            alt="line"
            class="design-img top-line"
          />
         <img src="images/card-design/circle.png" alt="line" class="design-img circle" />
         <img src="images/card-design/circle-img.png" alt="line" class="design-img circle-image"/>
        <img class="img" width=200 src=${item.image} alt=${item.gameName} />
        <img src="images/card-design/right-line.png" alt="line" class="design-img right-line"/>
        <div class="design-img bottom-line">${
          item.category[0] + " " + "game"
        }</div>
          </div>
          <h4>${item.gameName}</h4>
          <div class="buttons">
          <button onclick="romoveFromCart(${item.id})">Remove from card</button>
          <button class="plus" price=${item.price}>+</button>
          <p>1</p>
          <button class="mines" price=${item.price}>-</button>
          </div>
        </div>
        `;
    });
    cart.innerHTML = productItems.join("");
    totalPrice.innerHTML = `Total Price Is (${total}) $`;
  } else {
    emptyCart.innerHTML = `<P class="empty-cart">No Products In Cart</p>`;
  }
}
drowProducts();

// ===================< fav products >===============================
const heartIcon = document.querySelectorAll(
  ".products-members .card .img-container .heart"
);
heartIcon.forEach((ele) => {
  ele.addEventListener("click", () => {
    if (!user) {
      location.assign("login&register.html");
    } else {
      ele.classList.toggle("fa-regular");
      ele.classList.toggle("fa-solid");
    }
  });
});

//====================< increrase and decreies products >=============
const plusBtn = document.querySelectorAll(".card .buttons .plus");
const minesBtn = document.querySelectorAll(".card .buttons .mines");
plusBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    const counterElement = btn.parentElement.querySelector("p");
    let count = parseInt(counterElement.textContent);
    count++;
    counterElement.textContent = count;
    total += parseInt(btn.getAttribute("price"));
    totalPrice.innerHTML = `Total Price Is (${total}) $`;
  });
});
minesBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    const counterElement = btn.parentElement.querySelector("p");
    let count = parseInt(counterElement.textContent);
    count--;
    counterElement.textContent = count;
    total -= parseInt(btn.getAttribute("price"));
    totalPrice.innerHTML = `Total Price Is (${total}) $`;
  });
});
//====================< remove product from cart >=============
if (localStorage.getItem("user")) {
  function romoveFromCart(id) {
    let newproducts = items.filter((item) => item.id !== id);
    localStorage.setItem("ProductsInCart", JSON.stringify(newproducts));
    location.reload();
    // setTost("product added to cart successfuly", "#c378f8");
  }
}
