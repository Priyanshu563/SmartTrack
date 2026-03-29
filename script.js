// ================= LOAD PRODUCTS =================
let products = JSON.parse(localStorage.getItem("products")) || [
    {
        name: "iPhone",
        price: 70000,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569"
    },
    {
        name: "Laptop",
        price: 50000,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    },
    {
        name: "T-Shirt",
        price: 500,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    }
];

// ================= SAVE =================
function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}

// ================= DISPLAY =================
function displayProducts(list) {
    const container = document.getElementById("productList");
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<h2>No Products Found 😢</h2>";
        return;
    }

    list.forEach((p, index) => {
        container.innerHTML += `
            <div class="card">
                <img src="${p.image}" alt="product">
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
                <p>${p.category}</p>
                <button onclick="deleteProduct(${index})">Delete</button>
            </div>
        `;
    });
}

// ================= ADD PRODUCT =================
function addProduct() {
    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    let category = document.getElementById("category").value;
    let image = document.getElementById("image").value;

    if (!name || !price || !image) {
        alert("Please fill all fields!");
        return;
    }

    products.push({
        name,
        price: Number(price),
        category,
        image
    });

    saveProducts();

    // clear input fields
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("image").value = "";

    displayProducts(products);
}

// ================= DELETE =================
function deleteProduct(index) {
    products.splice(index, 1);
    saveProducts();
    displayProducts(products);
}

// ================= FILTER =================
function filterProducts() {
    let value = document.getElementById("filter").value;

    let filtered = value === "all"
        ? products
        : products.filter(p => p.category === value);

    displayProducts(filtered);
}

// ================= SORT =================
function sortProducts() {
    let value = document.getElementById("sort").value;
    let sorted = [...products];

    if (value === "low") {
        sorted.sort((a, b) => a.price - b.price);
    } else {
        sorted.sort((a, b) => b.price - a.price);
    }

    displayProducts(sorted);
}

// ================= INITIAL LOAD =================
displayProducts(products);