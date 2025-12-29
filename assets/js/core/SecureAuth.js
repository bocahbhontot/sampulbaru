class SecureAuth {
  constructor() {
    this.usersKey = 'cms_users_encrypted';
    this.sessionKey = 'cms_session';
    this.secretKey = this.getOrCreateSecret();
    this.maxLoginAttempts = 5;
    this.lockoutTime = 15 * 60 * 1000; // 15 minutes
    this.initRootUser();
  }

  getOrCreateSecret() {
    let secret = sessionStorage.getItem('cms_secret_temp');
    if (!secret) {
      secret = SecurityUtils.generateSecureToken();
      sessionStorage.setItem('cms_secret_temp', secret);
    }
    return secret;
  }

  async hash(text) {
    const encoder = new TextEncoder();
    const data = encoder.encode(text + this.secretKey);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map(b => b.toString(16).padStart(2, '0')).join('');
  }

  encrypt(text) {
    return SecurityUtils.encryptData(text, this.secretKey);
  }

  decrypt(encrypted) {
    return SecurityUtils.decryptData(encrypted, this.secretKey);
  }

  initRootUser() {
    const users = this.getUsers();
    if (Object.keys(users).length === 0) {
      const rootPassword = 'Root@2024!Change';
      this.hash(rootPassword).then(hash => {
        users['root'] = {
          password: hash,
          role: 'admin',
          name: 'Root Administrator',
          createdAt: new Date().toISOString(),
          isRoot: true
        };
        this.saveUsers(users);
        console.log('Root user created. Password: Root@2024!Change - CHANGE IMMEDIATELY!');
      });
    }
  }

  getUsers() {
    const encrypted = localStorage.getItem(this.usersKey);
    if (!encrypted) return {};
    const decrypted = this.decrypt(encrypted);
    return decrypted || {};
  }

  saveUsers(users) {
    const encrypted = this.encrypt(users);
    localStorage.setItem(this.usersKey, encrypted);
  }

  async login(username, password, captchaToken) {
    if (!captchaToken) {
      throw new Error('Captcha tidak valid');
    }

    username = SecurityUtils.sanitizeInput(username);
    
    try {
      SecurityUtils.rateLimit('login_' + username, this.maxLoginAttempts, this.lockoutTime);
    } catch (error) {
      throw error;
    }

    const users = this.getUsers();
    const user = users[username];
    
    if (!user) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      throw new Error('Username atau password salah');
    }

    const passwordHash = await this.hash(password);
    if (user.password !== passwordHash) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      throw new Error('Username atau password salah');
    }

    SecurityUtils.clearRateLimit('login_' + username);

    const session = {
      username: username,
      role: user.role,
      name: user.name,
      loginAt: new Date().toISOString(),
      timestamp: Date.now(),
      token: SecurityUtils.generateSecureToken(),
      csrf: SecurityUtils.createCSRFToken()
    };

    const sessionData = btoa(JSON.stringify(session)) + '.' + await this.hash(session.token);
    sessionStorage.setItem(this.sessionKey, sessionData);
    return session;
  }

  getSession() {
    const sessionData = sessionStorage.getItem(this.sessionKey);
    if (!sessionData) return null;
    
    try {
      const parts = sessionData.split('.');
      const session = JSON.parse(atob(parts[0]));
      
      const maxAge = 8 * 60 * 60 * 1000; // 8 hours
      if (Date.now() - session.timestamp > maxAge) {
        this.logout();
        return null;
      }
      
      return session;
    } catch {
      return null;
    }
  }

  logout() {
    sessionStorage.removeItem(this.sessionKey);
  }

  isAuthenticated() {
    return this.getSession() !== null;
  }

  hasRole(role) {
    const session = this.getSession();
    return session && session.role === role;
  }

  async registerUser(username, password, name, role, registrationToken) {
    username = SecurityUtils.sanitizeInput(username);
    name = SecurityUtils.sanitizeInput(name);
    
    const validToken = sessionStorage.getItem('cms_reg_token_temp');
    if (registrationToken !== validToken) {
      throw new Error('Token registrasi tidak valid');
    }

    const users = this.getUsers();
    if (users[username]) {
      throw new Error('Username sudah digunakan');
    }

    if (password.length < 8) {
      throw new Error('Password minimal 8 karakter');
    }

    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
      throw new Error('Password harus mengandung huruf besar, kecil, dan angka');
    }

    const passwordHash = await this.hash(password);
    users[username] = {
      password: passwordHash,
      role: role || 'editor',
      name: name,
      createdAt: new Date().toISOString()
    };

    this.saveUsers(users);
    sessionStorage.removeItem('cms_reg_token_temp');
    return true;
  }

  async changePassword(username, oldPassword, newPassword) {
    const users = this.getUsers();
    const user = users[username];
    
    if (!user) throw new Error('User tidak ditemukan');

    const oldHash = await this.hash(oldPassword);
    if (user.password !== oldHash) {
      throw new Error('Password lama salah');
    }

    if (newPassword.length < 8) {
      throw new Error('Password baru minimal 8 karakter');
    }

    user.password = await this.hash(newPassword);
    this.saveUsers(users);
    return true;
  }

  deleteUser(username) {
    const session = this.getSession();
    if (!session || session.role !== 'admin') {
      throw new Error('Hanya admin yang bisa menghapus user');
    }

    const users = this.getUsers();
    if (users[username]?.isRoot) {
      throw new Error('Root user tidak bisa dihapus');
    }

    delete users[username];
    this.saveUsers(users);
    return true;
  }

  getAllUsers() {
    const session = this.getSession();
    if (!session || session.role !== 'admin') {
      throw new Error('Hanya admin yang bisa melihat semua user');
    }

    const users = this.getUsers();
    const result = {};
    for (const [username, data] of Object.entries(users)) {
      result[username] = {
        role: data.role,
        name: data.name,
        createdAt: data.createdAt,
        isRoot: data.isRoot || false
      };
    }
    return result;
  }

  generateRegistrationToken() {
    const session = this.getSession();
    if (!session || session.role !== 'admin') {
      throw new Error('Hanya admin yang bisa generate token');
    }

    const token = SecurityUtils.generateSecureToken().substring(0, 16);
    sessionStorage.setItem('cms_reg_token_temp', token);
    setTimeout(() => {
      sessionStorage.removeItem('cms_reg_token_temp');
    }, 3600000); // 1 hour expiry
    return token;
  }
}
