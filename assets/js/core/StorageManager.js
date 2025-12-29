class StorageManager {
  constructor(storageKey = 'articles') {
    this.storageKey = storageKey;
  }

  getAll() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  save(data) {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  add(item) {
    const items = this.getAll();
    items.push(item);
    this.save(items);
  }

  update(id, updatedItem) {
    const items = this.getAll();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updatedItem };
      this.save(items);
    }
  }

  delete(id) {
    const items = this.getAll().filter(item => item.id !== id);
    this.save(items);
  }

  getById(id) {
    return this.getAll().find(item => item.id === id);
  }
}
