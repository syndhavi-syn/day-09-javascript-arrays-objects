// ==========================================
// DAY 09 - SHOPPING CART MANAGEMENT
// ==========================================

const cart = [
    { id: "P01", name: "Laptop", price: 45000, quantity: 1 },
    { id: "P02", name: "Mouse", price: 650, quantity: 2 },
    { id: "P03", name: "Keyboard", price: 1200, quantity: 1 },
    { id: "P04", name: "Monitor", price: 9500, quantity: 1 },
    { id: "P05", name: "Headphones", price: 1800, quantity: 2 }
];

console.log("===== TASK 8 =====");

// Display all products
console.log("Initial cart:");
console.table(cart);

// Calculate total price of each product
const productTotals = cart.map(product => ({
    name: product.name,
    price: product.price,
    quantity: product.quantity,
    total: product.price * product.quantity
}));

console.log("Product totals:");
console.table(productTotals);

// Calculate total cart value
const cartTotal = cart.reduce(
    (total, product) =>
        total + product.price * product.quantity, 0
);

console.log("Initial cart value:", cartTotal);

// Find most expensive product
const mostExpensive = cart.reduce(
    (highest, product) =>
        product.price > highest.price ? product : highest
);

console.log("Most expensive product:", mostExpensive);

// Find products priced above 1000
const expensiveProducts = cart.filter(
    product => product.price > 1000
);

console.log("Products above 1000:", expensiveProducts);

// Add a new product
const newProduct = {
    id: "P06",
    name: "USB Hub",
    price: 900,
    quantity: 1
};

cart.push(newProduct);

console.log("Added product:", newProduct);

// Remove a product using Product ID
const removeId = "P04";

const removeIndex = cart.findIndex(
    product => product.id === removeId
);

if (removeIndex !== -1) {
    const removedProduct = cart.splice(removeIndex, 1);
    console.log("Removed product:", removedProduct);
} else {
    console.log("Product not found.");
}

// Update quantity of an existing product
const selectedProduct = cart.find(
    product => product.id === "P02"
);

if (selectedProduct) {
    selectedProduct.quantity = 3;
    console.log("Updated product:", selectedProduct);
} else {
    console.log("Product not found.");
}

// Calculate total number of items
const totalItems = cart.reduce(
    (total, product) => total + product.quantity, 0
);

// Calculate updated cart value
const updatedTotal = cart.reduce(
    (total, product) =>
        total + product.price * product.quantity, 0
);

console.log("Updated cart:");
console.table(cart);

console.log("Total number of items:", totalItems);
console.log("Updated cart value:", updatedTotal);