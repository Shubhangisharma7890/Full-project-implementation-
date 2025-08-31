const products = [
    { id: 1, name: 'Laptop', category: 'electronics', price: 1200 },
    { id: 2, name: 'T-Shirt', category: 'clothing', price: 25 },
    { id: 3, name: 'The Great Gatsby', category: 'books', price: 15 },
    { id: 4, name: 'Smartphone', category: 'electronics', price: 800 },
    { id: 5, name: 'Jeans', category: 'clothing', price: 50 },
    { id: 6, name: '1984', category: 'books', price: 12 },
];

const productListDiv = document.getElementById('product-list');
const categoryFilter = document.getElementById('category-filter');
const sortBy = document.getElementById('sort-by');

let currentProducts = [...products]; // Working copy of products

function renderProducts(productsToRender) {
    productListDiv.innerHTML = ''; // Clear existing products
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>Price: $${product.price}</p>
        `;
        productListDiv.appendChild(productCard);
    });
}

function applyFiltersAndSort() {
    let filteredProducts = [...products];

    // Apply category filter
    const selectedCategory = categoryFilter.value;
    if (selectedCategory !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === selectedCategory);
    }

    // Apply sorting
    const selectedSort = sortBy.value;
    filteredProducts.sort((a, b) => {
        if (selectedSort === 'name-asc') {
            return a.name.localeCompare(b.name);
        } else if (selectedSort === 'name-desc') {
            return b.name.localeCompare(a.name);
        } else if (selectedSort === 'price-asc') {
            return a.price - b.price;
        } else if (selectedSort === 'price-desc') {
            return b.price - a.price;
        }
        return 0;
    });

    currentProducts = filteredProducts;
    renderProducts(currentProducts);
}

// Event Listeners
categoryFilter.addEventListener('change', applyFiltersAndSort);
sortBy.addEventListener('change', applyFiltersAndSort);

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(currentProducts);
});