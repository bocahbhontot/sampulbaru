class UIRenderer {
  static renderArticleCard(article, featured = false) {
    const date = new Date(article.createdAt).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    return `
      <div class="col-md-${featured ? '12' : '6'} mb-4">
        <div class="card h-100 border-0 shadow-sm">
          <img src="${article.image}" class="card-img-top" alt="${article.title}">
          <div class="card-body">
            <span class="badge bg-primary mb-2">${article.category}</span>
            <h5 class="card-title">
              <a href="article.html?slug=${article.slug}" class="text-decoration-none text-dark">
                ${article.title}
              </a>
            </h5>
            <p class="card-text text-muted">${article.excerpt.substring(0, 100)}...</p>
            <div class="d-flex justify-content-between align-items-center">
              <small class="text-muted"><i class="bi bi-person"></i> ${article.author}</small>
              <small class="text-muted"><i class="bi bi-calendar"></i> ${date}</small>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  static renderNavCategories(categories) {
    return categories.map(cat => `
      <li class="nav-item">
        <a class="nav-link" href="category.html?cat=${cat}">${cat}</a>
      </li>
    `).join('');
  }

  static renderFooterCategories(categories) {
    return categories.slice(0, 6).map(cat => `
      <li>
        <a href="category.html?cat=${cat}" class="text-muted text-decoration-none">
          ${cat}
        </a>
      </li>
    `).join('');
  }
}
