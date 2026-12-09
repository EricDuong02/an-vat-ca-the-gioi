/* An Vat Ca The Gioi — gio hang: them nhanh, drawer, cap nhat so luong */
(function () {
  var drawer = document.getElementById('cart-drawer');
  var overlay = document.getElementById('cart-drawer-overlay');
  var itemsEl = document.getElementById('drawer-items');
  var totalEl = document.getElementById('drawer-total');
  var countEl = document.getElementById('cart-count');
  if (!drawer) return;

  function money(cents) {
    return (cents / 100).toLocaleString('vi-VN') + '₫';
  }

  function refreshCount() {
    return fetch('/cart.js')
      .then(function (r) { return r.json(); })
      .then(function (cart) {
        if (countEl) countEl.textContent = cart.item_count;
        return cart;
      });
  }

  function renderDrawer(cart) {
    if (!cart.items.length) {
      itemsEl.innerHTML = '<p class="drawer-empty">Giỏ hàng đang trống.</p>';
      totalEl.textContent = '0₫';
      return;
    }
    totalEl.textContent = money(cart.total_price);
    itemsEl.innerHTML = cart.items.map(function (item) {
      return '<div class="drawer-item">' +
        '<img src="' + item.image + '" alt="">' +
        '<div class="drawer-item-info">' +
        '<p><strong>' + item.product_title + '</strong></p>' +
        '<p>' + money(item.price) + '</p>' +
        '<input type="number" class="qty-input" min="0" value="' + item.quantity + '" data-line="' + item.key + '">' +
        '</div>' +
        '<strong>' + money(item.line_price) + '</strong>' +
        '</div>';
    }).join('');
  }

  function openDrawer() {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.hidden = false;
    refreshCount().then(renderDrawer);
  }
  function closeDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.hidden = true;
  }

  document.getElementById('cart-open').addEventListener('click', openDrawer);
  document.getElementById('drawer-close').addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });

  // nut "Them vao gio" tren the san pham
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.btn-add');
    if (!btn) return;
    btn.disabled = true;
    btn.textContent = 'Đang thêm...';
    fetch('/cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: btn.dataset.variantId, quantity: 1 })
    })
      .then(function (r) { return r.json(); })
      .then(function () { openDrawer(); })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = 'Thêm vào giỏ';
      });
  });

  // form them vao gio o trang san pham -> mo drawer thay vi chuyen trang
  document.addEventListener('submit', function (e) {
    var form = e.target.closest('form[data-add-form]');
    if (!form) return;
    e.preventDefault();
    var data = new FormData(form);
    fetch('/cart/add.js', { method: 'POST', body: data })
      .then(function () { openDrawer(); });
  });

  // doi so luong trong drawer
  itemsEl.addEventListener('change', function (e) {
    var input = e.target.closest('input[data-line]');
    if (!input) return;
    fetch('/cart/change.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: input.dataset.line, quantity: parseInt(input.value, 10) || 0 })
    })
      .then(function (r) { return r.json(); })
      .then(function (cart) { renderDrawer(cart); refreshCount(); });
  });

  refreshCount();
})();
