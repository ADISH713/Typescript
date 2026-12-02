"use strict";
const products = [
    {
        id: "P101",
        name: "RC Car",
        price: 5000,
        stock: 10
    },
    {
        id: "P102",
        name: "RC Truck",
        price: 8000,
        stock: 5
    }
];
function getInventorySummary() {
    const totalProducts = products.length;
    const totalStock = products.reduce((total, product) => total + product.stock, 0);
    return [totalProducts, totalStock];
}
const [totalProducts, totalStock] = getInventorySummary();
console.log("Total products", totalProducts);
console.log("Total stock", totalStock);
