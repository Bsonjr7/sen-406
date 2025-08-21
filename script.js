const menus = {
  starters: [
    "🥗 Caesar Salad - $5",
    "🍞 Garlic Bread - $3",
    "🍲 Tomato Soup - $4"
  ],
  mains: [
    "🍕 Margherita Pizza - $10",
    "🍔 Cheeseburger - $9",
    "🍝 Spaghetti Bolognese - $11"
  ],
  desserts: [
    "🍰 Chocolate Cake - $6",
    "🍦 Ice Cream Sundae - $5",
    "🥧 Apple Pie - $5"
  ]
};

function showMenu(category) {
  const box = document.getElementById("menu");
  box.innerHTML = menus[category]
    .map(item => `<div class="menu-item">${item}</div>`)
    .join("");
}
