// frontend/js/api.js
// Centralized API communication layer

const API_BASE = 'http://localhost:5000/api';

// ── Token helpers ─────────────────────────────────────────────────
const Auth = {
    getToken:  ()     => localStorage.getItem('sam_token'),
    getUser:   ()     => JSON.parse(localStorage.getItem('sam_user') || 'null'),
    setSession:(t,u)  => { localStorage.setItem('sam_token',t); localStorage.setItem('sam_user',JSON.stringify(u)); },
    clear:     ()     => { localStorage.removeItem('sam_token'); localStorage.removeItem('sam_user'); },
    isLoggedIn:()     => !!localStorage.getItem('sam_token'),
    hasRole:   (role) => Auth.getUser()?.role === role
};

// ── HTTP fetch wrapper ────────────────────────────────────────────
async function apiRequest(endpoint, options = {}) {
    const token = Auth.getToken();
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        ...options
    };
    if (config.body && typeof config.body === 'object') {
        config.body = JSON.stringify(config.body);
    }

    try {
        const res  = await fetch(`${API_BASE}${endpoint}`, config);
        const data = await res.json();

        if (res.status === 401) {
            Auth.clear();
            window.location.href = '/pages/login.html';
            return null;
        }
        return data;
    } catch (err) {
        console.error('API error:', err);
        return { success: false, message: 'Network error — is the server running?' };
    }
}

// ── CRUD shortcuts ────────────────────────────────────────────────
const api = {
    get:    (url, params = {}) => {
        const qs = new URLSearchParams(params).toString();
        return apiRequest(`${url}${qs ? '?' + qs : ''}`);
    },
    post:   (url, body) => apiRequest(url, { method: 'POST',   body }),
    put:    (url, body) => apiRequest(url, { method: 'PUT',    body }),
    delete: (url)       => apiRequest(url, { method: 'DELETE' }),

    // Download files
    download: async (url, filename) => {
        const token = Auth.getToken();
        const res = await fetch(`${API_BASE}${url}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const blob = await res.blob();
        const link = document.createElement('a');
        link.href  = URL.createObjectURL(blob);
        link.download = filename;
        link.click();
    }
};

// ── UI Helpers ────────────────────────────────────────────────────
const UI = {
    show: (el)  => el && (el.style.display = 'block'),
    hide: (el)  => el && (el.style.display = 'none'),

    alert(el, msg, type = 'error') {
        if (!el) return;
        el.className = `alert alert-${type} show`;
        el.textContent = msg;
        setTimeout(() => el.classList.remove('show'), 5000);
    },

    loading(container, msg = 'Loading...') {
        if (container) container.innerHTML = `<div class="loading"><span>${msg}</span></div>`;
    },

    badge(status) {
        const map = {
            'Present': 'badge-present', 'Absent': 'badge-absent', 'Late': 'badge-late'
        };
        return `<span class="badge ${map[status] || ''}">${status}</span>`;
    },

    gradeBadge(grade) {
        return `<span class="badge badge-grade">${grade || '—'}</span>`;
    },

    progressBar(pct) {
        const cls = pct < 50 ? 'low' : pct < 75 ? 'mid' : '';
        return `
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="progress" style="flex:1;">
              <div class="progress-bar ${cls}" style="width:${pct}%"></div>
            </div>
            <span class="text-sm" style="min-width:42px;">${pct}%</span>
          </div>`;
    },

    formatDate(d) {
        if (!d) return '—';
        return new Date(d).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
    },

    toast(msg, type = 'success') {
        const t = document.createElement('div');
        t.style.cssText = `
          position:fixed; bottom:24px; right:24px; z-index:9999;
          padding:14px 20px; border-radius:8px; font-size:.875rem; font-weight:500;
          background:${type==='success'?'rgba(104,211,145,0.15)':'rgba(252,129,129,0.15)'};
          border:1px solid ${type==='success'?'rgba(104,211,145,0.4)':'rgba(252,129,129,0.4)'};
          color:${type==='success'?'#68d391':'#fc8181'};
          animation: slideUp .25s ease;
        `;
        t.textContent = msg;
        document.body.appendChild(t);
        setTimeout(() => t.remove(), 3500);
    }
};

// ── Guard: redirect if not logged in ─────────────────────────────
function requireAuth(roles = []) {
    if (!Auth.isLoggedIn()) {
        window.location.href = '/pages/login.html';
        return false;
    }
    if (roles.length && !roles.includes(Auth.getUser()?.role)) {
        UI.toast('Access denied for your role', 'error');
        return false;
    }
    return true;
}

// ── Populate sidebar user info ────────────────────────────────────
function initSidebar() {
    const user = Auth.getUser();
    if (!user) return;

    // Set avatar initials
    const av = document.getElementById('user-avatar');
    if (av) {
        const name = user.name || user.email;
        av.textContent = name.substring(0,2).toUpperCase();
    }
    const userName = document.getElementById('user-name');
    if (userName) userName.textContent = user.name || user.email;

    const userRole = document.getElementById('user-role');
    if (userRole) userRole.textContent = user.role;

    // Highlight active nav item
    const path = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.getAttribute('href') === path) item.classList.add('active');
    });

    // Role-based nav visibility
    document.querySelectorAll('[data-roles]').forEach(el => {
        const allowed = el.getAttribute('data-roles').split(',');
        if (!allowed.includes(user.role)) el.style.display = 'none';
    });

    // Logout
    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) logoutBtn.addEventListener('click', () => {
        Auth.clear();
        window.location.href = '/pages/login.html';
    });
}

window.api   = api;
window.Auth  = Auth;
window.UI    = UI;
window.requireAuth = requireAuth;
window.initSidebar = initSidebar;
