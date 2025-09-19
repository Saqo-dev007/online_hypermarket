export default function openModal(product, modalContent, addToCart) {
    const dims = product.dimensions ?
        `W:${product.dimensions.width}, H:${product.dimensions.height}, D:${product.dimensions.depth}` : 'N/A';
    const gallery = product.images?.map(img => `<img src="${img}" alt="${product.title}">`).join('') || '';
    modalContent.innerHTML = `
      <h2>${product.title}</h2>
      <img src="${product.thumbnail}" alt="${product.title}">
      <div class="modal-details">
        <p><strong>Description:</strong> ${product.description}</p>
        <p><strong>Category:</strong> ${product.category}</p>
        <p><strong>Brand:</strong> ${product.brand || 'N/A'}</p>
        <p><strong>Stock:</strong> ${product.stock}</p>
        <p><strong>Price:</strong> $${product.price} (-${product.discountPercentage}%)</p>
        <p><strong>Rating:</strong> ⭐ ${product.rating}</p>
        <p><strong>Dimensions:</strong> ${dims}</p>
        <p><strong>Weight:</strong> ${product.weight || 'N/A'}</p>
        <p><strong>Warranty:</strong> ${product.warrantyInformation || 'N/A'}</p>
        <p><strong>Return Policy:</strong> ${product.returnPolicy || 'N/A'}</p>
        <p><strong>Shipping:</strong> ${product.shippingInformation || 'N/A'}</p>
        <p><strong>Minimum Order Qty:</strong> ${product.minimumOrderQuantity || 'N/A'}</p>
        <p><strong>Tags:</strong> ${(product.tags || []).join(', ')}</p>
        ${product.inCart > 0 ? "<p><strong>In cart:</strong> " + product.inCart + "</p>" : ""}
      </div>
      <div class="gallery">${gallery}</div>
      <button class="add-to-cart">Add to cart</button>
    `;
    modalOverlay.classList.add('active');

    // gallery click -> replace main img
    modalContent.querySelectorAll('.gallery img').forEach(img => {
        img.addEventListener('click', () => {
            modalContent.querySelector('img').src = img.src;
        });
    });

    // add to cart system
    document.querySelector(".add-to-cart").addEventListener("click", addToCart(product));
}