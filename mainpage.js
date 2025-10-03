
function getProducts() {
  fetch('https://dummyjson.com/products')
    .then(response => response.json())
    .then((result) => showProducts(result));
}

function showProducts(result) {
  const { products } = result;
  let product = document.getElementById('product');
  product.innerHTML = "";

  products.map((element) => {
    const { thumbnail, price, title } = element;
    product.innerHTML += `
      <div class="product-card">
        <img src="${thumbnail}" width="150">
        <h2>${title}</h2>
        <p>Price: Rs. ${price}</p>
        <span>Karachi</span>
      </div>
    `;
  });
}
getProducts();

function Form() {
  let form = document.getElementById("adForm");
  form.style.display = (form.style.display === "none" || form.style.display === "") 
                      ? "block" : "none";
}


let ads = JSON.parse(localStorage.getItem("ads")) || [];

window.onload = function () {
  renderAds();
};

function postAd(event) {
  event.preventDefault();

  let picture = document.getElementById("adpicture").value
  let title = document.getElementById("adTitle").value;
  let price = document.getElementById("adPrice").value;
  let phone = document.getElementById("adPhone").value;
  let address = document.getElementById("adAddress").value;

  let ad = { picture ,title, price, phone, address };

  ads.push(ad);
  localStorage.setItem("ads", JSON.stringify(ads));

  renderAds();

  document.getElementById("adForm").reset();
  document.getElementById("adForm").style.display = "none";
}

function renderAds() {
  let container = document.getElementById("userAds");
  container.innerHTML = ""; 

  ads.forEach((ad, index) => {
    let card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${ad.image}" alt="${ad.title}" width="150"
      <h3>${ad.title}</h3>
      <p><b>Price:</b> Rs. ${ad.price}</p>
      <p><b>Phone:</b> ${ad.phone}</p>
      <p><b>Address:</b> ${ad.address}</p>
      <button onclick="deleteAd(${index})" 
        style="background:red;color:white;padding:5px 10px;border:none;border-radius:5px;cursor:pointer;">
        Delete
      </button>
    `;
    container.appendChild(card);
  });
}

function deleteAd(index) {
  ads.splice(index, 1);
  localStorage.setItem("ads", JSON.stringify(ads));
  renderAds();
}


