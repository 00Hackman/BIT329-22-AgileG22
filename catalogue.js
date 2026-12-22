fetch("data/products.json")
  .then(response => response.json())
  .then(products => {
    const grid = document.querySelector(".product-grid");
    grid.innerHTML = "";

    products.forEach(p => {
      const card = document.createElement("article");
      card.className = "product-card";

      const name = document.createElement("h3");
      name.className = "product-name";
      name.textContent = p.name;

      const code = document.createElement("p");
      code.className = "product-code";
      code.textContent = "Code: " + p.code;

      const category = document.createElement("p");
      category.className = "product-category";
      category.textContent = p.category;

      const price = document.createElement("p");
      price.className = "product-price";
      price.textContent = "GHS " + p.price.toFixed(2);

      card.append(name, code, category, price);
      grid.appendChild(card);
    });
  })
  .catch(() => {
    document.querySelector(".product-grid").textContent =
      "Sorry, the products could not be loaded.";
  });