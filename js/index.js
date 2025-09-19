import fetchingData from "./fetchingData.js";
import renderCategories from "./renderCategories.js";
import attachCardEvents from "./attachCardEvents.js";
import displayProducts from "./displayProducts.js";
import goToCart from "./goToCart.js";

sessionStorage.setItem("cart", JSON.stringify([]));

const searchInput = document.getElementById('categorySearch');
const productsSection = document.getElementById('productsSection');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
let allProducts = [];

fetchingData('https://dummyjson.com/products/category-list')
    .then(resp => renderCategories(resp, null, filterProducts));

searchInput.addEventListener('input', () => {
    const value = searchInput.value.trim();
    let regex = null;

    try {
        if (value) regex = new RegExp(value, 'i');
    } catch (e) {
        console.warn('Invalid regex');
    }

    fetchingData('https://dummyjson.com/products/category-list')
        .then(resp => renderCategories(resp, regex, filterProducts));
});

function filterProducts() {
    let checked = Array.from(document.getElementById('categoriesList').querySelectorAll('input:checked')).map(c => c.value);
    if (checked.length > 0) {
        checked = [...checked, ...Array.from(categoriesList.querySelectorAll('input:checked')).map(c => c.value)];
    } else {
        checked = Array.from(categoriesList.querySelectorAll('input:checked')).map(c => c.value);
    }

    let filtered = allProducts;

    if (checked.length > 0) {
        filtered = allProducts.filter(p => checked.includes(p.category));
    }

    displayProducts(attachCardEvents, productsSection, filtered);
}

modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = "auto";
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = "auto";
    }
});

document.querySelector("header .cart i").addEventListener("click", goToCart);

fetchingData('https://dummyjson.com/products?limit=300')
    .then(data => {
        allProducts = data.products;
        displayProducts(attachCardEvents, productsSection, allProducts);

        console.log(allProducts);
    });

export const modalContent = document.getElementById('modalContent');