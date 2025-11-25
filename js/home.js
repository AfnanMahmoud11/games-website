const user = JSON.parse(localStorage.getItem("user"));
const userContent = document.querySelector(".user-content");
const loginContent = document.querySelector(".login ");
const loginBtn = document.querySelector("#login");
const registerBtn = document.querySelector("#sign_up");
const accountName = document.querySelector(".user-name");
const productContainer = document.querySelector(".products-members");
const categoryButton = document.querySelectorAll(".products .buttons button");
const searchForm = document.querySelector(".search");
const CartCounter = document.querySelector(
  "header .user-content .user-option .cart-counter"
);
const cartIcon = document.querySelector(
  "header .user-content .user-option .cart-icon"
);
const cartItem = document.querySelector(
  "header .user-content .user-option .cart-item"
);
const tostMessage = document.querySelector(".tost-message ");
const logout = document.querySelector("header .logout");
// ========================================================
const products = [
  {
    id: 1,
    image: "../images/fight-games/game1.png",
    gameName: "Transformers",
    category: ["fight"],
    price: 200,
  },
  {
    id: 2,
    image: "../images/fight-games/game2.png",
    gameName: "wrestling",
    category: ["fight"],
    price: 700,
  },
  {
    id: 3,
    image: "../images/fight-games/game3.png",
    gameName: "The Chronicles of Riddick",
    category: ["fight", "new"],
    price: 1000,
  },
  {
    id: 4,
    image: "../images/fight-games/game4.png",
    gameName: "Iron man",
    category: ["fight", "new"],
    price: 200,
  },
  {
    id: 5,
    image: "../images/fight-games/game5.png",
    gameName: "Robots",
    category: ["fight"],
    price: 1700,
  },
  {
    id: 6,
    image: "../images/fight-games/game6.png",
    gameName: "Monster war",
    category: ["fight", "new"],
    price: 500,
  },
  {
    id: 7,
    image: "../images/fight-games/game7.png",
    gameName: "Captain America",
    category: ["fight", "new"],
    price: 2000,
  },
  {
    id: 8,
    image: "../images/sports-games/game1.jpg",
    gameName: "basketball",
    category: ["sport", "new"],
    price: 2100,
  },
  {
    id: 9,
    image: "../images/sports-games/game2.jpg",
    gameName: "sports flash games",
    category: ["sport"],
    price: 300,
  },
  {
    id: 10,
    image: "../images/sports-games/game3.jpg",
    gameName: "nenja",
    category: ["sport", "new"],
    price: 800,
  },
  {
    id: 11,
    image: "../images/sports-games/game4.jpg",
    gameName: "basketball v2",
    category: ["sport"],
    price: 100,
  },
  {
    id: 12,
    image: "../images/sports-games/game5.jpg",
    gameName: "fifa 2020",
    category: ["sport", "new"],
    price: 2000,
  },
];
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
if (user) {
  accountName.innerHTML = user.userName;
}

// ==================< filter & search >=========================
let items;
items = products;
categoryButton.forEach((cat) => {
  cat.addEventListener("click", () => {
    let category = cat.getAttribute("value");
    items = products.filter((item) => {
      return item.category.includes(category);
    });
    drowProducts();
  });
});

searchForm.addEventListener("input", () => {
  const searchKey = searchForm.querySelector("input").value;
  items = products.filter((item) => {
    return item.gameName
      .toLocaleLowerCase()
      .includes(searchKey.toLocaleLowerCase());
  });
  drowProducts();
});

// ==================< make cards >=========================
function drowProducts() {
  const productItems = items.map((item) => {
    return `
         <div class="card">
          <div class="img-container">
            <i class="heart fa-regular fa-heart"></i>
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
          <button class="cart-btn" onclick="addToCart(${
            item.id
          })">add to card</button>
          <button>live Demo</button>
          </div>
        </div>
        `;
  });
  productContainer.innerHTML = productItems.join("");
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
// ===================< add to cart >===============================

let cartproducts = localStorage.getItem("ProductsInCart")
  ? JSON.parse(localStorage.getItem("ProductsInCart"))
  : [];

if (cartproducts) {
  cartproducts.map((ele) => {
    cartItem.innerHTML += `
    <ul>
      <li>
       <img width="70" src=${ele.image} alt="product image"/>
       <p>${ele.gameName}</p>
      </li>
     </ul>
     `;
  });
  if (cartproducts.length > 0) {
    CartCounter.style.display = "flex";
    CartCounter.innerHTML = cartproducts.length;
  }
}

function addToCart(id) {
  if (user) {
    if (cartproducts.find((item) => item.id === id)) {
      setTost("this product already in the cart", "#fb503e");
    } else {
      let selectedItem = products.find((item) => item.id === id);
      cartItem.innerHTML += `
    <ul>
      <li>
       <img width="70" src=${selectedItem.image} alt="product image"/>
       <p>${selectedItem.gameName}</p>
      </li>
     </ul>
     `;

      cartproducts = [...cartproducts, selectedItem];
      localStorage.setItem("ProductsInCart", JSON.stringify(cartproducts));
      let cartCounterLength = cartItem.querySelectorAll("ul li");
      if (cartCounterLength.length > 0) {
        CartCounter.style.display = "flex";
        CartCounter.innerHTML = cartCounterLength.length;
      }
      setTost("product added to cart successfuly", "#c378f8");
    }
    const cartBtn = document.querySelectorAll(".cart-btn");
    cartBtn.forEach((ele) => {
      ele.addEventListener("click", () => {
        ele.innerHTML = "Remove From Cart";
      });
    });
  } else {
    location.assign("login&register.html");
  }
}

// =====================< global functions >=====================================
function setTost(msg, color) {
  tostMessage.innerHTML = msg;
  tostMessage.style.backgroundColor = color;
  tostMessage.style.transform = "translateX(0)";
  setTimeout(() => {
    tostMessage.style.transform = "translateX(-400px)";
  }, 2000);
}
// ======================< toggel apper of cart item >===========================
cartIcon.addEventListener("click", () => {
  cartItem.classList.toggle("active");
});
cartItem.querySelector("button").addEventListener("click", () => {
  location.assign("cart.html");
});
// =====================< logout >================================================
logout.addEventListener("click", () => {
  localStorage.removeItem("user");
  location.assign("login&register.html");
});
