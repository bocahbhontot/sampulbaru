class SecurityUtils {
  static sanitizeHTML(html) {
    const temp = document.createElement('div');
    temp.textContent = html;
    return temp.innerHTML;
  }

  static sanitizeInput(input) {
    if (typeof input !== 'string') return input;
    return input
      .replace(/[<>]/g, '')
      .replace(/javascript:/gi, '')
      .replace(/on\w+=/gi, '')
      .trim();
  }

  static sanitizeArticleContent(content) {
    const allowedTags = ['p', 'br', 'strong', 'em', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 
                         'ul', 'ol', 'li', 'a', 'img', 'blockquote', 'code', 'pre', 'table', 
                         'thead', 'tbody', 'tr', 'th', 'td'];
    
    const temp = document.createElement('div');
    temp.innerHTML = content;
    
    const removeScripts = (node) => {
      if (node.nodeType === 1) {
        if (node.tagName.toLowerCase() === 'script') {
          node.remove();
          return;
        }
        
        Array.from(node.attributes).forEach(attr => {
          if (attr.name.startsWith('on') || attr.value.includes('javascript:')) {
            node.removeAttribute(attr.name);
          }
        });
        
        Array.from(node.childNodes).forEach(child => removeScripts(child));
      }
    };
    
    removeScripts(temp);
    return temp.innerHTML;
  }

  static validateURL(url) {
    try {
      const parsed = new URL(url);
      return ['http:', 'https:'].includes(parsed.protocol);
    } catch {
      return false;
    }
  }

  static generateSecureToken() {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  static rateLimit(key, maxAttempts = 5, windowMs = 300000) {
    const now = Date.now();
    const attempts = JSON.parse(localStorage.getItem(`rl_${key}`) || '[]');
    const recentAttempts = attempts.filter(time => now - time < windowMs);
    
    if (recentAttempts.length >= maxAttempts) {
      const oldestAttempt = Math.min(...recentAttempts);
      const waitTime = Math.ceil((windowMs - (now - oldestAttempt)) / 1000);
      throw new Error(`Terlalu banyak percobaan. Coba lagi dalam ${waitTime} detik.`);
    }
    
    recentAttempts.push(now);
    localStorage.setItem(`rl_${key}`, JSON.stringify(recentAttempts));
    return true;
  }

  static clearRateLimit(key) {
    localStorage.removeItem(`rl_${key}`);
  }

  static encryptData(data, key) {
    const text = JSON.stringify(data);
    let encrypted = '';
    for (let i = 0; i < text.length; i++) {
      encrypted += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return btoa(encrypted);
  }

  static decryptData(encrypted, key) {
    try {
      const text = atob(encrypted);
      let decrypted = '';
      for (let i = 0; i < text.length; i++) {
        decrypted += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
      }
      return JSON.parse(decrypted);
    } catch {
      return null;
    }
  }

  static validateSession() {
    const session = sessionStorage.getItem('cms_session');
    if (!session) return false;
    
    try {
      const data = JSON.parse(atob(session.split('.')[0]));
      const timestamp = data.timestamp || 0;
      const maxAge = 8 * 60 * 60 * 1000; // 8 hours
      
      if (Date.now() - timestamp > maxAge) {
        sessionStorage.removeItem('cms_session');
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  static createCSRFToken() {
    const token = this.generateSecureToken();
    sessionStorage.setItem('csrf_token', token);
    return token;
  }

  static validateCSRFToken(token) {
    const stored = sessionStorage.getItem('csrf_token');
    return stored === token;
  }
}
