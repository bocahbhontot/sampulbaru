class ArticleService {
  constructor() {
    this.storage = new StorageManager('articles');
    this.initializeSampleData();
  }

  initializeSampleData() {
    if (this.storage.getAll().length === 0) {
      const samples = [
        {
          title: 'Selamat Datang di Sampul Berita',
          content: '<p>Ini adalah artikel pertama di platform berita kami.</p>',
          excerpt: 'Artikel pertama di platform berita kami',
          image: 'https://via.placeholder.com/800x400',
          category: 'Umum',
          featured: true
        }
      ];
      samples.forEach(data => {
        const article = new Article(data);
        this.storage.add(article.toJSON());
      });
    }
  }

  getAll() {
    return this.storage.getAll().sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );
  }

  getFeatured() {
    return this.getAll().filter(article => article.featured);
  }

  getByCategory(category) {
    return this.getAll().filter(article => 
      article.category.toLowerCase() === category.toLowerCase()
    );
  }

  getBySlug(slug) {
    return this.storage.getAll().find(article => article.slug === slug);
  }

  search(query) {
    const lowerQuery = query.toLowerCase();
    return this.getAll().filter(article =>
      article.title.toLowerCase().includes(lowerQuery) ||
      article.content.toLowerCase().includes(lowerQuery)
    );
  }

  create(data) {
    const article = new Article(data);
    this.storage.add(article.toJSON());
    return article;
  }

  update(id, data) {
    this.storage.update(id, data);
  }

  delete(id) {
    this.storage.delete(id);
  }
}
