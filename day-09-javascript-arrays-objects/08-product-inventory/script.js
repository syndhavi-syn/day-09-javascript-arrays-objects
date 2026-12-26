// ==========================================
// DAY 09 - PRODUCT INVENTORY MANAGEMENT
// ==========================================

const inventory = [
    {
        id: "P01", name: "Laptop",
        category: "Electronics", price: 45000, stock: 8
    },
    {
        id: "P02", name: "Mouse",
        category: "Accessories", price: 650, stock: 12
    },
    {
        id: "P03", name: "Keyboard",
        category: "Accessories", price: 1200, stock: 3
    },
    {
        id: "P04", name: "Monitor",
        category: "Electronics", price: 9500, stock: 0
    },
    {
        id: "P05", name: "Headphones",
        category: "Electronics", price: 1800, stock: 6
    },
    {
        id: "P06", name: "USB Hub",
        category: "Accessories", price: 900, stock: 4
    },
    {
        id: "P07", name: "Notebook",
        category: "Stationery", price: 120, stock: 20
    },
    {
        id: "P08", name: "Pen",
        category: "Stationery", price: 30, stock: 0
    }
];

console.log("===== TASK 9 =====");

// Display all inventory records
console.log("Complete inventory:");
console.table(inventory);

// Display available products
const availableProducts = inventory.filter(
    product => product.stock > 0
);

console.log("Available products:", availableProducts);

// Filter by category
const selectedCategory = "Electronics";

const categoryProducts = inventory.filter(
    product => product.category === selectedCategory
);

console.log("Products in selected category:", categoryProducts);

// Find products with stock below 5
const lowStock = inventory.filter(
    product => product.stock < 5
);

console.log("Stock below 5:", lowStock);

// Find out-of-stock products
const outOfStock = inventory.filter(
    product => product.stock === 0
);

console.log("Out-of-stock products:", outOfStock);

// Calculate total inventory value
const inventoryValue = inventory.reduce(
    (total, product) =>
        total + product.price * product.stock, 0
);

console.log("Total inventory value:", inventoryValue);

// Sort products by price
const sortedProducts = [...inventory].sort(
    (a, b) => a.price - b.price
);

console.log("Products sorted by price:");
console.table(sortedProducts);

// Search for a product by name
const searchName = "Mouse";

const foundProduct = inventory.find(
    product =>
        product.name.toLowerCase() === searchName.toLowerCase()
);

console.log("Product search:", foundProduct || "Product not found");

// Update stock quantity
const updateId = "P04";

const productToUpdate = inventory.find(
    product => product.id === updateId
);

if (productToUpdate) {
    productToUpdate.stock = 5;
    console.log("Updated product:", productToUpdate);
} else {
    console.log("Product not found.");
}

console.log("Updated inventory:");
console.table(inventory);