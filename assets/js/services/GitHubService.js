class GitHubService {
  constructor() {
    this.config = this.loadConfig();
  }

  loadConfig() {
    const saved = localStorage.getItem('github_config');
    return saved ? JSON.parse(saved) : {
      token: '',
      owner: '',
      repo: '',
      branch: 'main'
    };
  }

  saveConfig(config) {
    localStorage.setItem('github_config', JSON.stringify(config));
    this.config = config;
  }

  isConfigured() {
    return this.config.token && this.config.owner && this.config.repo;
  }

  async commitMarkdown(article) {
    if (!this.isConfigured()) {
      throw new Error('GitHub belum dikonfigurasi');
    }

    const title = SecurityUtils.sanitizeInput(article.title);
    const author = SecurityUtils.sanitizeInput(article.author);
    const category = SecurityUtils.sanitizeInput(article.category);
    const excerpt = SecurityUtils.sanitizeInput(article.excerpt);
    const content = SecurityUtils.sanitizeArticleContent(article.content);

    if (!SecurityUtils.validateURL(article.image)) {
      throw new Error('URL gambar tidak valid');
    }

    const markdown = `---
title: ${title}
date: ${article.date}
author: ${author}
category: ${category}
image: ${article.image}
excerpt: ${excerpt}
featured: ${article.featured}
---

${content}
`;

    const path = `data/posts/${article.slug}.md`;
    const content = btoa(unescape(encodeURIComponent(markdown)));
    const url = `https://api.github.com/repos/${this.config.owner}/${this.config.repo}/contents/${path}`;

    try {
      const existingFile = await fetch(url, {
        headers: {
          'Authorization': `token ${this.config.token}`,
          'Accept': 'application/vnd.github.v3+json'
        }
      });

      const body = {
        message: `${article.id ? 'Update' : 'Add'} article: ${article.title}`,
        content: content,
        branch: this.config.branch
      };

      if (existingFile.ok) {
        const data = await existingFile.json();
        body.sha = data.sha;
      }

      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Authorization': `token ${this.config.token}`,
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Gagal commit ke GitHub');
      }

      return await response.json();
    } catch (error) {
      throw new Error(`GitHub Error: ${error.message}`);
    }
  }

  async deleteMarkdown(slug) {
    if (!this.isConfigured()) return;

    const path = `data/posts/${slug}.md`;
    const url = `https://api.github.com/repos/${this.config.owner}/${this.config.repo}/contents/${path}`;

    try {
      const existingFile = await fetch(url, {
        headers: {
          'Authorization': `token ${this.config.token}`,
          'Accept': 'application/vnd.github.v3+json'
        }
      });

      if (existingFile.ok) {
        const data = await existingFile.json();
        await fetch(url, {
          method: 'DELETE',
          headers: {
            'Authorization': `token ${this.config.token}`,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message: `Delete article: ${slug}`,
            sha: data.sha,
            branch: this.config.branch
          })
        });
      }
    } catch (error) {
      console.error('Delete error:', error);
    }
  }
}
