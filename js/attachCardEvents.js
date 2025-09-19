import openModal from "./openModal.js";
import { modalContent } from "./index.js";
import addToCart from "./addToCart.js";

export default function attachCardEvents(allProducts) {
    // debugger;

    document.querySelectorAll('.card').forEach((card, idx) => {
        card.addEventListener('click', () => {
            openModal(allProducts[idx], modalContent, addToCart); // use index from allProducts
            document.body.style.overflow = "hidden";
        });
    });
}