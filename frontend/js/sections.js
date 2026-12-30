// Home page: one product row per department.
(async function () {
  const box = document.getElementById('dept-rows');
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  try {
    for (const c of await window.API.get('/products/categories')) {
      const { items } = await window.API.get('/products?limit=4&category=' + encodeURIComponent(c));
      box.insertAdjacentHTML('beforeend', `<section class="mb-5"><div class="d-flex justify-content-between"><h3>${esc(c)}</h3><a href="product.html?category=${encodeURIComponent(c)}">See all</a></div><div class="row">` +
        items.map((p) => `<div class="col-6 col-md-3 mb-3"><a class="card h-100" href="product_detail.html?id=${esc(p._id)}"><img class="card-img-top" src="${esc(p.image)}" alt="${esc(p.name)}"><div class="card-body p-2">${esc(p.name)}<br><strong>₹${Number(p.price)}</strong></div></a></div>`).join('') + '</div></section>');
    }
  } catch (e) { box.textContent = 'Products could not load. Check that the server is running.'; }
})();

// Deals: real catalogue items priced under 500.
(async function () {
  const row = document.getElementById('deal-row');
  if (!row) return;
  try {
    const { items } = await window.API.get('/products?limit=60');
    row.innerHTML = items.filter((p) => p.price < 500).slice(0, 4).map((p) => `<div class="col-6 col-md-3"><a href="product_detail.html?id=${p._id}">${p.name}<br><b>${window.fmt(p.price)}</b></a></div>`).join('');
  } catch (e) { row.closest('.km-deals').hidden = true; }
})();
