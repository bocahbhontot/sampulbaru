function checkAuth() {
  const auth = new SecureAuth();
  if (!auth.isAuthenticated()) {
    window.location.href = 'login.html';
  }
  return auth.getSession();
}
