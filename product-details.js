// Get the product details container
const productDetailsContainer = document.getElementById("productDetails");

// Get the product code from the URL
const urlParams = new URLSearchParams(window.location.search);
const productCode = urlParams.get("code");

// Load and display the selected product
async function loadProductDetails() {
    try {
        // Check whether a product code was provided
        if (!productCode) {
            throw new Error("No product was selected.");
        }

        // Fetch product data
        const response = await fetch("data/products.json");

        if (!response.ok) {
            throw new Error("Unable to load product information.");
        }

        const products = await response.json();

        // Find the selected product
        const product = products.find(
            item => item.code === productCode
        );

        // Check whether the product exists
        if (!product) {
            throw new Error("Product not found.");
        }

        // Create the product details
        const productArticle = document.createElement("article");
        productArticle.className = "product-details-card";

        const productName = document.createElement("h1");
        productName.textContent = product.name;

        const productCodeElement = document.createElement("p");
        productCodeElement.textContent = `Product Code: ${product.code}`;

        const productCategory = document.createElement("p");
        productCategory.textContent = `Category: ${product.category}`;

        const productPrice = document.createElement("p");
        productPrice.textContent = `Price: ${new Intl.NumberFormat("en-GH", {
            style: "currency",
            currency: "GHS"
        }).format(product.price)}`;

        const productDescription = document.createElement("p");
        productDescription.textContent = product.description;

        // Add product information to the page
        productArticle.append(
            productName,
            productCodeElement,
            productCategory,
            productPrice,
            productDescription
        );

        productDetailsContainer.replaceChildren(productArticle);

        // Update browser tab title
        document.title = `${product.name} | Takoradi Marine & Safety Supplies`;

    } catch (error) {
        productDetailsContainer.textContent = error.message;
        console.error("Product detail error:", error);
    }
}

// Run the function
loadProductDetails();