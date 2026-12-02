// FreshCart — логика корзины покупок.
// Используется и в браузере (через <script src="app.js">), и в Node.js тестах (через require).

class Cart {
  constructor() {
    this.items = [];
  }

  // Добавить товар. Если товар уже есть в корзине — увеличить количество на 1.
  addItem(product) {
    const existing = this.items.find((i) => i.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      this.items.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
    }
  }

  removeItem(id) {
    this.items = this.items.filter((i) => i.id !== id);
  }

  getTotal() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  getItemCount() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  }
}

// Экспорт для Node.js (тесты и CI), без ошибок в браузере.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { Cart };
}

// ===== Браузерная часть: подключение корзины к странице каталога =====
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  const cart = new Cart();

  function renderCart() {
    const list = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    const countEl = document.getElementById('cart-count');
    if (!list || !totalEl || !countEl) return;

    list.innerHTML = '';
    if (cart.items.length === 0) {
      list.innerHTML = '<li class="empty">Корзина пуста</li>';
    } else {
      cart.items.forEach((item) => {
        const li = document.createElement('li');
        li.innerHTML =
          '<span>' + item.name + ' × ' + item.qty + '</span>' +
          '<span>' + (item.price * item.qty) + ' ₽</span>' +
          '<button class="remove-btn" data-id="' + item.id + '">✕</button>';
        list.appendChild(li);
      });
    }
    totalEl.textContent = cart.getTotal() + ' ₽';
    countEl.textContent = cart.getItemCount();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.add-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.product-card');
        const product = {
          id: card.dataset.id,
          name: card.dataset.name,
          price: Number(card.dataset.price)
        };
        cart.addItem(product);
        renderCart();
      });
    });

    document.getElementById('cart-items').addEventListener('click', (e) => {
      if (e.target.classList.contains('remove-btn')) {
        cart.removeItem(e.target.dataset.id);
        renderCart();
      }
    });

    renderCart();
  });
}
