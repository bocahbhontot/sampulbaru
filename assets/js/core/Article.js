class Article {
  constructor(data = {}) {
    this.id = data.id || Date.now();
    this.title = data.title || '';
    this.slug = data.slug || this.generateSlug(data.title);
    this.content = data.content || '';
    this.excerpt = data.excerpt || '';
    this.image = data.image || '';
    this.category = data.category || '';
    this.author = data.author || 'Admin';
    this.createdAt = data.createdAt || new Date().toISOString();
    this.featured = data.featured || false;
  }

  generateSlug(title) {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      slug: this.slug,
      content: this.content,
      excerpt: this.excerpt,
      image: this.image,
      category: this.category,
      author: this.author,
      createdAt: this.createdAt,
      featured: this.featured
    };
  }
}
