# ✅ Security Checklist - WAJIB CEK SEBELUM PUSH KE GITHUB

## 🔴 CRITICAL - HARUS DILAKUKAN

### 1. Ganti Password Root
- [ ] Login dengan `root` / `Root@2024!Change`
- [ ] Buat user admin baru dengan password kuat
- [ ] Login dengan user baru
- [ ] Hapus atau ganti password root

### 2. Hapus File Sensitif
- [ ] Cek tidak ada file `.env`
- [ ] Cek tidak ada hardcoded password/token
- [ ] Cek tidak ada file backup dengan data sensitif
- [ ] Review semua file `.md` di `data/posts/`

### 3. GitHub Token
- [ ] JANGAN commit GitHub token
- [ ] Token hanya di LocalStorage browser
- [ ] Set token expiration (max 90 days)
- [ ] Gunakan scope minimal: hanya `repo`

### 4. Review Code
- [ ] Tidak ada `console.log()` dengan data sensitif
- [ ] Tidak ada hardcoded credentials
- [ ] Tidak ada API keys di code
- [ ] Semua input sudah di-sanitize

## 🟡 IMPORTANT - SANGAT DIREKOMENDASIKAN

### 5. Security Settings
- [ ] Enable 2FA di GitHub account
- [ ] Set repository visibility (public/private)
- [ ] Review branch protection rules
- [ ] Enable Dependabot alerts

### 6. Content Review
- [ ] Review semua artikel yang sudah dibuat
- [ ] Hapus artikel test/dummy
- [ ] Pastikan tidak ada konten sensitif
- [ ] Check gambar URLs valid

### 7. User Management
- [ ] Hapus user test/dummy
- [ ] Pastikan hanya user terpercaya yang punya akses
- [ ] Revoke token registrasi yang tidak terpakai
- [ ] Review role assignment

## 🟢 RECOMMENDED - BEST PRACTICES

### 8. Documentation
- [ ] Update README.md dengan info project
- [ ] Tambahkan LICENSE file
- [ ] Dokumentasi cara setup untuk contributor
- [ ] Tambahkan CONTRIBUTING.md

### 9. Performance
- [ ] Optimize images (compress, resize)
- [ ] Minify CSS/JS (optional)
- [ ] Test loading speed
- [ ] Check mobile responsiveness

### 10. Testing
- [ ] Test login/logout flow
- [ ] Test create/edit/delete artikel
- [ ] Test GitHub auto-commit
- [ ] Test di berbagai browser

## 🚨 VULNERABILITY CHECK

### XSS (Cross-Site Scripting)
- [x] Input sanitization implemented
- [x] HTML content filtered
- [x] Script tags removed
- [x] Event handlers blocked

### CSRF (Cross-Site Request Forgery)
- [x] CSRF token implemented
- [x] Session validation
- [x] Origin checking

### Brute Force
- [x] Rate limiting implemented
- [x] Captcha on login
- [x] Account lockout after failed attempts
- [x] Delay on failed login

### Session Hijacking
- [x] Session timeout (8 hours)
- [x] Secure session storage
- [x] Token validation
- [x] Auto-logout on expired session

### Data Exposure
- [x] Password hashing (SHA-256)
- [x] Data encryption in storage
- [x] No sensitive data in URL
- [x] No data in console logs

## 📋 DEPLOYMENT CHECKLIST

### Before Push
```bash
# 1. Review changes
git status
git diff

# 2. Check for sensitive data
grep -r "password" .
grep -r "token" .
grep -r "secret" .

# 3. Test locally
# Open index.html in browser
# Test all features

# 4. Commit
git add .
git commit -m "Initial secure deployment"
git push origin main
```

### After Push
- [ ] Verify GitHub Pages is active
- [ ] Test live site
- [ ] Check all links working
- [ ] Test admin login
- [ ] Monitor for issues

## 🔒 ONGOING SECURITY

### Weekly
- [ ] Review new users
- [ ] Check artikel yang dipublish
- [ ] Monitor GitHub commits
- [ ] Review access logs

### Monthly
- [ ] Rotate GitHub token
- [ ] Update dependencies
- [ ] Security audit
- [ ] Backup data

### Quarterly
- [ ] Change admin passwords
- [ ] Review user permissions
- [ ] Update security policies
- [ ] Penetration testing

## ⚠️ JIKA TERJADI SECURITY BREACH

1. **Immediate Actions:**
   - Revoke semua GitHub tokens
   - Change semua passwords
   - Lock admin panel
   - Review commit history

2. **Investigation:**
   - Check access logs
   - Review recent changes
   - Identify breach point
   - Document incident

3. **Recovery:**
   - Fix vulnerability
   - Restore from backup
   - Notify affected users
   - Update security measures

4. **Prevention:**
   - Implement additional security
   - Update documentation
   - Train users
   - Monitor closely

## 📞 SUPPORT

Jika menemukan vulnerability atau security issue:
1. JANGAN post di public issue
2. Email ke: [your-security-email]
3. Atau buat private security advisory di GitHub

---

**REMEMBER:** Security is ongoing process, not one-time setup!
