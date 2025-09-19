export default function renderCategories(categories, filterRegex = null, func) {
    document.getElementById('categoriesList').innerHTML = '';
    categories.forEach(cat => {
        if (!filterRegex || filterRegex.test(cat)) {
            const label = document.createElement('label');
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.value = cat;
            checkbox.addEventListener('change', func);
            label.appendChild(checkbox);
            label.appendChild(document.createTextNode(cat.replace(/-/g, ' ')));
            document.getElementById('categoriesList').appendChild(label);
        }
    });
}