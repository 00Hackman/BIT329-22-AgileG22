fetch("data/products.json")
  .then(r => r.json())
  .then(products => {
    const grid = document.getElementById("product-grid");
    products.forEach(p => {
      const card = document.createElement("article");
      card.className = "product-card";
      // add name, code, category, price using the shell's class names
      grid.appendChild(card);
    });
  });