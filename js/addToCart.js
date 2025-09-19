export default function addToCart(product) {
    return function () {
        let cart = JSON.parse(sessionStorage.getItem("cart")) || null;
        const { id } = product;

        let obj = {};

        if (cart) {
            if (!product.howMuchIsThereInCart) {
                product.howMuchIsThereInCart = 1;
                obj[id] = product.howMuchIsThereInCart;
                sessionStorage.setItem("cart", JSON.stringify([...cart, obj]));
            } else {
                // cart.find(obj => Object.keys(obj)[0] == id)[id]++;

                let found = false;
                cart = cart.map(item => {
                    if (item.hasOwnProperty(id)) {
                        found = true;
                        return { [id]: product.howMuchIsThereInCart++ }; // replace value
                    }
                    return item;
                });

                // 4. Save back to sessionStorage
                sessionStorage.setItem("cart", JSON.stringify(cart));
            }



        }
    }
}