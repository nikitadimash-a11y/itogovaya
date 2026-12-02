// Автоматические тесты логики корзины (TC-03 из итогового отчёта).
// Запускаются встроенным тест-раннером Node.js: `node --test tests/`

const test = require('node:test');
const assert = require('node:assert');
const { Cart } = require('../app.js');

test('добавление нового товара помещает его в корзину с количеством 1', () => {
  const cart = new Cart();
  cart.addItem({ id: '1', name: 'Молоко', price: 89 });
  assert.strictEqual(cart.items.length, 1);
  assert.strictEqual(cart.items[0].qty, 1);
});

test('повторное добавление того же товара увеличивает количество, а не создаёт новую строку', () => {
  const cart = new Cart();
  cart.addItem({ id: '1', name: 'Молоко', price: 89 });
  cart.addItem({ id: '1', name: 'Молоко', price: 89 });
  assert.strictEqual(cart.items.length, 1);
  assert.strictEqual(cart.items[0].qty, 2);
});

test('удаление товара убирает его из корзины', () => {
  const cart = new Cart();
  cart.addItem({ id: '1', name: 'Молоко', price: 89 });
  cart.addItem({ id: '2', name: 'Хлеб', price: 59 });
  cart.removeItem('1');
  assert.strictEqual(cart.items.length, 1);
  assert.strictEqual(cart.items[0].id, '2');
});

test('итоговая сумма корзины рассчитывается корректно', () => {
  const cart = new Cart();
  cart.addItem({ id: '1', name: 'Молоко', price: 89 });
  cart.addItem({ id: '1', name: 'Молоко', price: 89 });
  cart.addItem({ id: '3', name: 'Яблоки', price: 129 });
  assert.strictEqual(cart.getTotal(), 89 * 2 + 129);
});

test('пустая корзина возвращает сумму 0 и количество товаров 0', () => {
  const cart = new Cart();
  assert.strictEqual(cart.getTotal(), 0);
  assert.strictEqual(cart.getItemCount(), 0);
});
