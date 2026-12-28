// Get the product grid from the HTML page
const productGrid = document.querySelector(".product-grid");

// Load products from the JSON file
async function loadCatalogue() {
    try {
        const response = await fetch("data/products.json");

        if (!response.ok) {
            throw new Error("Unable to load products.");
        }

        const products = await response.json();

        // Clear the existing placeholder card
        productGrid.replaceChildren();

        // Display each product
        products.forEach(product => {
            const productCard = document.createElement("article");
            productCard.className = "product-card";

            const productLink = document.createElement("a");
            productLink.href = `product-details.html?code=${encodeURIComponent(product.code)}`;
            productLink.setAttribute(
                "aria-label",
                `View details for ${product.name}`
            );

            const preview = document.createElement("div");
            preview.className = "product-placeholder";
            preview.textContent = "Product Preview";

            const information = document.createElement("div");
            information.className = "product-information";

            const category = document.createElement("p");
            category.className = "product-category";
            category.textContent = product.category;

            const name = document.createElement("h3");
            name.textContent = product.name;

            const code = document.createElement("p");
            code.className = "product-code";
            code.textContent = `Product Code: ${product.code}`;

            const description = document.createElement("p");
            description.className = "product-description";
            description.textContent = product.description;

            const price = document.createElement("p");
            price.className = "product-price";
            price.textContent = new Intl.NumberFormat("en-GH", {
                style: "currency",
                currency: "GHS"
            }).format(product.price);

            information.append(
                category,
                name,
                code,
                description,
                price
            );

            productLink.append(preview, information);
            productCard.appendChild(productLink);

            productGrid.appendChild(productCard);
        });

    } catch (error) {
        productGrid.textContent = "Products could not be loaded.";
        console.error("Catalogue error:", error);
    }
}

// Start loading the catalogue
loadCatalogue();