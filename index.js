const URL = "https://fakestoreapi.com/products";
let productsContainer = document.getElementById("productsContainer");
let productCount = document.getElementById("productCount");
const fetchProducts = async () => {
  productsContainer.innerHTML = `<div class="loader"></div>`;
  try {
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    const products = await response.json();
    productsContainer.innerHTML = ``;
    displayProducts(products);
  } catch (error) {
    productsContainer.innerText = "Failed to fetch products , try again";
    console.log(error);
  }
};
fetchProducts();
function displayProducts(products) {
  productCount.innerText = `${products.length} Products`;
  products.forEach((product) => {
    let productCard = document.createElement("div");
    productCard.innerHTML = `
        <div class="product-card">
            <div class="product-image-wrapper">
                <img class="product-image" src="${product.image}" alt="${product.title}">
                    <span class="product-id">
                        #${product.id}
                        </span>
            </div>
            <div class="product-content">
                <p class="product-category">
                        ${product.category}
                </p>
                <h3 class="product-title">
                    ${product.title}
                </h3>
                <p class="product-description">
                    ${product.description}
                </p>
                <div class="product-footer">
                    <p class="price-label">Price</p>
                    <p class="product-price">$${product.price}</p>
                </div>
            </div>
        </div>
`;
    productsContainer.appendChild(productCard);
  });
}
