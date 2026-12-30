// Category landing page: one card per category with a representative image.
(async function () {
  const grid = document.getElementById('category-grid');
  const icons = {"Grocery": "assets/images/catalog/basmati-rice-5-kg.svg", "Fruits & Vegetables": "assets/images/catalog/bananas-1-dozen.svg", "Dairy & Bakery": "assets/images/catalog/fresh-milk-1-l.svg", "Men": "assets/images/catalog/cotton-formal-shirt.svg", "Women": "assets/images/catalog/sambalpuri-cotton-saree.svg", "Kids & Toys": "assets/images/catalog/building-blocks-set.svg", "Footwear": "assets/images/catalog/running-shoes.svg", "Mobiles": "assets/images/catalog/5g-smartphone-128-gb.svg", "Electronics": "assets/images/catalog/wireless-earbuds.svg", "Appliances": "assets/images/catalog/mixer-grinder.svg", "Home & Furniture": "assets/images/catalog/study-table.svg", "Beauty": "assets/images/catalog/face-wash.svg", "Books": "assets/images/catalog/odia-story-collection.svg", "Sports": "assets/images/catalog/cricket-bat.svg"};
  const blurbs = {};

  try {
    const cats = await window.API.get('/products/categories');
    if (!cats.length) { grid.innerHTML = '<div class="col-12"><div class="empty-state"><h4>No categories yet.</h4></div></div>'; return; }
    grid.innerHTML = cats.map((c) => `
      <div class="col-md-4 col-sm-6 mb-4 reveal">
        <div class="single_product text-center h-100">
          <div class="product_img">
            <a href="product.html?category=${encodeURIComponent(c)}"><img src="${icons[c] || 'assets/images/category1.svg'}" alt="${c}" style="height:260px"></a>
          </div>
          <div class="product-caption p-4">
            <h4><a href="product.html?category=${encodeURIComponent(c)}">${c}</a></h4>
            <p class="text-muted">${blurbs[c] || 'Browse our ' + c + ' collection.'}</p>
            <a href="product.html?category=${encodeURIComponent(c)}" class="btn btn-outline-primary btn-sm">Explore <i class="fas fa-arrow-right ml-1"></i></a>
          </div>
        </div>
      </div>`).join('');
    window.refreshReveal && window.refreshReveal();
  } catch (err) {
    grid.innerHTML = `<div class="col-12"><div class="empty-state"><i class="fas fa-plug"></i><h4>${err.message}</h4></div></div>`;
  }
})();
