class App {
  constructor() {
    this.articleService = new ArticleService();
    this.init();
  }

  init() {
    this.setupEventListeners();
    ModalManager.init();
  }

  setupEventListeners() {
    // Search form handler
    const searchForm = document.querySelector('form[onsubmit*="handleSearch"]');
    if (searchForm) {
      searchForm.addEventListener('submit', this.handleSearch.bind(this));
    }
  }

  handleSearch(e) {
    e.preventDefault();
    const query = e.target.querySelector('input[name="q"]').value;
    if (query) {
      window.location.href = `search.html?q=${encodeURIComponent(query)}`;
    }
  }

  loadHome() {
    const featured = this.articleService.getFeatured();
    const articles = this.articleService.getAll();
    const categories = this.getUniqueCategories(articles);

    this.renderFeatured(featured);
    this.renderLatestArticles(articles);
    this.renderNavCategories(categories);
    this.renderFooterCategories(categories);
    this.setCurrentYear();
  }

  loadArticle(slug) {
    const article = this.articleService.getBySlug(slug);
    if (article) {
      this.renderArticleDetail(article);
    } else {
      this.renderNotFound();
    }
  }

  loadCategory(category) {
    const articles = this.articleService.getByCategory(category);
    this.renderCategoryArticles(category, articles);
  }

  loadSearch(query) {
    const results = this.articleService.search(query);
    this.renderSearchResults(query, results);
  }

  renderFeatured(featured) {
    const container = document.getElementById('featuredArticles');
    if (container && featured.length > 0) {
      container.innerHTML = UIRenderer.renderArticleCard(featured[0], true);
    }
  }

  renderLatestArticles(articles) {
    const container = document.getElementById('latestArticles');
    if (container) {
      container.innerHTML = articles
        .slice(0, AppConfig.articlesPerPage)
        .map(a => UIRenderer.renderArticleCard(a))
        .join('');
    }
  }

  renderNavCategories(categories) {
    const container = document.getElementById('navCategories');
    if (container) {
      container.innerHTML += UIRenderer.renderNavCategories(
        categories.slice(0, AppConfig.categoriesInNav)
      );
    }
  }

  renderFooterCategories(categories) {
    const container = document.getElementById('footerCategories');
    if (container) {
      container.innerHTML = UIRenderer.renderFooterCategories(categories);
    }
  }

  renderArticleDetail(article) {
    const container = document.getElementById('articleContent');
    if (container) {
      const date = Utils.formatDate(article.createdAt, 'id-ID');
      document.getElementById('pageTitle').textContent = article.title;
      container.innerHTML = `
        <h1 class="article-title mb-3">${article.title}</h1>
        <div class="mb-3">
          <span class="badge bg-primary">${article.category}</span>
        </div>
        <div class="d-flex justify-content-between mb-4">
          <small class="text-muted"><i class="bi bi-person"></i> ${article.author}</small>
          <small class="text-muted"><i class="bi bi-calendar"></i> ${date}</small>
        </div>
        <img src="${article.image}" class="img-fluid mb-4" alt="${article.title}">
        <div class="article-content">${article.content}</div>
      `;
    }
  }

  renderCategoryArticles(category, articles) {
    const nameEl = document.getElementById('categoryName');
    const container = document.getElementById('categoryArticles');
    
    if (nameEl) nameEl.textContent = category;
    if (container) {
      container.innerHTML = articles.length > 0
        ? articles.map(a => UIRenderer.renderArticleCard(a)).join('')
        : '<p class="text-center">Belum ada artikel di kategori ini</p>';
    }
  }

  renderSearchResults(query, results) {
    const queryEl = document.getElementById('searchQuery');
    const container = document.getElementById('searchResults');
    
    if (queryEl) queryEl.textContent = query;
    if (container) {
      container.innerHTML = results.length > 0
        ? results.map(a => UIRenderer.renderArticleCard(a)).join('')
        : '<p class="text-center">Tidak ada hasil ditemukan</p>';
    }
  }

  renderNotFound() {
    const container = document.getElementById('articleContent');
    if (container) {
      container.innerHTML = '<p class="text-center">Artikel tidak ditemukan</p>';
    }
  }

  getUniqueCategories(articles) {
    return [...new Set(articles.map(a => a.category))];
  }

  setCurrentYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }
}
