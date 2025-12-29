class MarkdownStorage {
  constructor() {
    this.storageKey = 'md_articles';
  }

  getAllArticles() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  getArticleById(id) {
    return this.getAllArticles().find(a => a.id === id);
  }

  saveArticle(article) {
    const articles = this.getAllArticles();
    const index = articles.findIndex(a => a.id === article.id);
    
    const auth = new SecureAuth();
    const session = auth.getSession();
    if (session) {
      article.createdBy = article.createdBy || session.username;
      article.createdByName = article.createdByName || session.name;
      article.updatedBy = session.username;
      article.updatedAt = new Date().toISOString();
    }
    
    if (index !== -1) {
      articles[index] = article;
    } else {
      articles.unshift(article);
    }
    
    localStorage.setItem(this.storageKey, JSON.stringify(articles));
    return article;
  }

  deleteArticle(id) {
    const articles = this.getAllArticles().filter(a => a.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(articles));
  }

  generateSlug(title) {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  }
}
