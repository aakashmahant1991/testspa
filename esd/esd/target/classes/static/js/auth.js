async function checkAuth() {
  const res = await fetch('/esd/check', { credentials: 'include' });
  return res.ok;
}