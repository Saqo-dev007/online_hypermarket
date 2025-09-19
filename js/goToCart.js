import fetchingData from "./fetchingData.js";
import displayProducts from "./displayProducts.js";
import attachCardEvents from "./attachCardEvents.js";

export default function goToCart() {
    document.querySelector(".hero h2").innerHTML = "Your Cart Products";
    document.querySelector(".hero p").innerHTML = "";
    document.querySelector(".sidebar").style.display = "none";

    productsSection.innerHTML = '';

    const cartProdsInfo = JSON.parse(sessionStorage.getItem("cart"));
    const cartProds = [];

    for (let i = 0; i < cartProdsInfo.length; i++) {
        fetchingData(`https://dummyjson.com/products/${parseInt(Object.keys(cartProdsInfo[i])[0])}`)
            .then(data => {
                data.inCart = Object.values(cartProdsInfo[i])[0];
                cartProds.push(data);
                console.log(data);
            });
    }

    setTimeout(() => {
        displayProducts(attachCardEvents, productsSection, cartProds);
    }, 1000);
}