// Homepage: load featured products.
(async function () {
  const container = document.getElementById('featured-products');
  const heroInner = document.querySelector('#heroCarousel .carousel-inner');
  const departmentGrid = document.getElementById('department-grid');
  const departmentIcons = {
    Mobiles: 'fa-mobile-alt', Electronics: 'fa-headphones', Beauty: 'fa-sparkles', Home: 'fa-home',
    Appliances: 'fa-blender', Toys: 'fa-gamepad', Food: 'fa-utensils', Sports: 'fa-dumbbell',
    Furniture: 'fa-couch', Women: 'fa-female', Men: 'fa-male', Accessories: 'fa-gem', Books: 'fa-book',
  };
  const fallbackProducts = [];

  window.Render.skeletons(container, 8);
  try {
    if (departmentGrid) {
      const categories = await window.API.get('/products/categories');
      departmentGrid.innerHTML = categories.map((category) => `<a class="department-tile reveal" href="product.html?category=${encodeURIComponent(category)}"><i class="fas ${departmentIcons[category] || 'fa-store'}"></i><span>${category}</span><small>Explore now</small></a>`).join('');
    }
    const { items } = await window.API.get('/products?featured=true&limit=12');
    if (heroInner && items && items.length) {
      const ads = items.slice(0, 5);
      heroInner.innerHTML = ads.map((product, index) => `
        <div class="carousel-item ${index === 0 ? 'active' : ''} product-ad-slide">
          <img src="${product.image}" alt="${product.name}">
          <div class="carousel-caption">
            <span class="hero-badge">${product.category} · ${product.rating || 0}★ rated</span>
            <h5>${product.name}</h5>
            <p>${product.description || 'Discover a customer favourite from our latest collection.'}</p>
            <strong class="product-ad-price">${window.fmt(product.price)}</strong>
            <a href="product_detail.html?id=${product._id}" class="btn btn-primary btn-lg hero-cta ml-2">View deal <i class="fas fa-arrow-right ml-2"></i></a>
          </div>
        </div>`).join('');
      const indicators = document.querySelector('#heroCarousel .carousel-indicators');
      if (indicators) indicators.innerHTML = ads.map((product, index) => `<li data-target="#heroCarousel" data-slide-to="${index}" class="${index === 0 ? 'active' : ''}"></li>`).join('');
    }
    const products = items && items.length ? items : (await window.API.get('/products?sort=newest&limit=8')).items;
    window.Render.renderProducts(container, (products && products.length ? products : fallbackProducts).slice(0, 8));
    window.refreshReveal && window.refreshReveal();
  } catch (err) {
    window.Render.renderProducts(container, fallbackProducts.slice(0, 8));
    if (departmentGrid) departmentGrid.innerHTML = '<div class="department-loading">Departments will appear when the catalog API is available.</div>';
  }
})();
