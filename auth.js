// Client-side auth helpers for register/login/dashboard interactions
const apiAuth = '/api/auth';

async function postJson(url, payload) {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw data;
  return data;
}

// register page
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      full_name: document.getElementById('full_name').value.trim(),
      email: document.getElementById('email').value.trim(),
      username: document.getElementById('username').value.trim(),
      password: document.getElementById('password').value,
      confirmPassword: document.getElementById('confirmPassword').value
    };
    const msgEl = document.getElementById('msg');
    try {
      await postJson(apiAuth + '/register', payload);
      msgEl.textContent = 'Registered — redirecting to dashboard...';
      setTimeout(() => { location.href = '/dashboard.html'; }, 900);
    } catch (err) {
      msgEl.textContent = err && err.error ? err.error : 'Registration failed';
    }
  });
}

// login page
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      identifier: document.getElementById('identifier').value.trim(),
      password: document.getElementById('password').value
    };
    const msgEl = document.getElementById('msg');
    try {
      await postJson(apiAuth + '/login', payload);
      msgEl.textContent = 'Login successful — redirecting...';
      setTimeout(() => { location.href = '/dashboard.html'; }, 600);
    } catch (err) {
      msgEl.textContent = err && err.error ? err.error : 'Login failed';
    }
  });
}

// dashboard page interactions
if (location.pathname.endsWith('/dashboard.html')) {
  (async () => {
    try {
      const res = await fetch(apiAuth + '/me');
      if (!res.ok) { throw 'not-auth'; }
      const data = await res.json();
      document.body.insertAdjacentHTML('afterbegin', `<div style="max-width:900px;margin:1rem auto;padding:1rem;border:1px solid #eee;background:#fff;border-radius:6px;"><h2>Welcome, ${data.user.full_name}</h2><p>Username: ${data.user.username} — Email: ${data.user.email}</p><button id="logoutBtn">Logout</button></div>`);
      document.getElementById('logoutBtn').addEventListener('click', async () => {
        await fetch(apiAuth + '/logout', { method: 'POST' });
        location.href = '/login.html';
      });
    } catch (err) {
      // not authenticated
      location.href = '/login.html';
    }
  })();
}
