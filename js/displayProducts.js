export default function displayProducts(attachCardEvents, productsSection, allProducts) {
    productsSection.innerHTML = '';
    if (allProducts.length === 0) {
        productsSection.innerHTML = '<div class="placeholder">No products found</div>';
        return;
    }

    allProducts.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <img src="${p.thumbnail}" alt="${p.title}">
          <div class="card-content">
            <h3>${p.title}</h3>
            <p>${p.description.slice(0, 80)}...</p>
            <div class="card-footer">
              <span class="price">$${p.price}</span>
              <span class="rating">⭐ ${p.rating}</span>
            </div>
            <div class="discount">-${p.discountPercentage}%</div>
          </div>
        `;
        productsSection.appendChild(card);
    });

    attachCardEvents(allProducts)
}