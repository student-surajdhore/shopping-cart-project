// ===============================
//  Shopping Cart — JavaScript
//  Shows map, filter, reduce in action
// ===============================

// --- 1) Data: the cart array ---
// Each object represents one product with its price and quantity
const cart = [
  { name: "Shirt", price: 500, quantity: 2 },   // total = 1000
  { name: "Jeans", price: 1200, quantity: 1 },  // total = 1200
  { name: "Shoes", price: 2000, quantity: 1 },  // total = 2000
  { name: "Cap", price: 300, quantity: 3 }      // total = 900
];

// Utility function to format numbers as Indian Rupees
const rupee = n => `₹${n.toLocaleString('en-IN')}`;

// --- 2) map: compute per-item totals ---
// We transform each cart item into a new object: { name, total }
const itemTotals = cart.map(item => ({
  name: item.name,                  // keep the name
  total: item.price * item.quantity // compute price × quantity
}));

// --- 3) filter: keep items with total >= 1000 ---
// This removes cheaper items and keeps only "expensive" ones
const expensiveItems = itemTotals.filter(it => it.total >= 1000);

// --- 4) reduce: sum totals to a single number ---
// Add up all totals from the filtered list to get the grand total
const grandTotal = expensiveItems.reduce((acc, it) => acc + it.total, 0);

// --- 5) Render to the page ---
// 5a) Grab references to the HTML elements where we will inject content
const $cartList   = document.getElementById('cart-list');
const $itemTotals = document.getElementById('item-totals');
const $filtered   = document.getElementById('filtered-list');
const $grand      = document.getElementById('grand-total');

// 5b) Show the raw cart data
cart.forEach(item => {
  const li = document.createElement('li');                    // create a <li>
  li.textContent = `${item.name} — ${rupee(item.price)} × ${item.quantity}`; // set text
  $cartList.appendChild(li);                                  // add it to the list
});

// 5c) Show the result of map()
itemTotals.forEach(it => {
  const li = document.createElement('li');
  li.textContent = `${it.name}: ${rupee(it.total)}`;
  $itemTotals.appendChild(li);
});

// 5d) Show the result of filter()
expensiveItems.forEach(it => {
  const li = document.createElement('li');
  li.textContent = `${it.name}: ${rupee(it.total)}`;
  $filtered.appendChild(li);
});

// 5e) Show the result of reduce()
$grand.textContent = rupee(grandTotal);