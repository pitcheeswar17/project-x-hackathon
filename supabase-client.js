// ══════════════════════════════════════════════
// supabase-client.js — Shared Supabase Client
// ══════════════════════════════════════════════
// 👉 REPLACE these values with your own from:
//    Supabase Dashboard → Project Settings → API

const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON = 'YOUR_ANON_PUBLIC_KEY';

const { createClient } = supabase;
const sb = createClient(SUPABASE_URL, SUPABASE_ANON);

// ── Auth helpers ──────────────────────────────
async function getSession() {
    const { data: { session } } = await sb.auth.getSession();
    return session;
}

async function getUser() {
    const session = await getSession();
    if (!session) return null;
    const { data } = await sb.from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();
    return data;
}

async function requireAuth(allowedRole = null) {
    const session = await getSession();
    if (!session) {
        window.location.href = 'auth.html';
        return null;
    }
    const user = await getUser();
    if (!user) { window.location.href = 'auth.html'; return null; }
    if (allowedRole && user.role !== allowedRole) {
        window.location.href = user.role === 'admin' ? 'admin.html' : 'dashboard.html';
        return null;
    }
    return user;
}

async function signOut() {
    await sb.auth.signOut();
    window.location.href = 'auth.html';
}

// ── Settings ──────────────────────────────────
async function getSettings() {
    const { data } = await sb.from('settings').select('*').eq('id', 1).single();
    return data;
}

// ── Toast notification ────────────────────────
function toast(msg, type = 'info') {
    const t = document.createElement('div');
    t.className = `px-toast px-toast-${type}`;
    t.innerHTML = `<span>${msg}</span>`;
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add('px-toast-show'));
    setTimeout(() => {
        t.classList.remove('px-toast-show');
        setTimeout(() => t.remove(), 400);
    }, 3500);
}

// ── Modal confirm ─────────────────────────────
function confirmModal(title, msg) {
    return new Promise(resolve => {
        const ov = document.createElement('div');
        ov.className = 'px-confirm-overlay';
        ov.innerHTML = `
      <div class="px-confirm-box glass-card">
        <div class="px-confirm-title">${title}</div>
        <p class="px-confirm-msg">${msg}</p>
        <div class="px-confirm-btns">
          <button class="px-btn-cancel" id="cx-cancel">CANCEL</button>
          <button class="px-btn-confirm" id="cx-ok">CONFIRM</button>
        </div>
      </div>`;
        document.body.appendChild(ov);
        document.getElementById('cx-ok').onclick = () => { ov.remove(); resolve(true); };
        document.getElementById('cx-cancel').onclick = () => { ov.remove(); resolve(false); };
    });
}

// ── Format date ───────────────────────────────
function fmtDate(ts) {
    if (!ts) return '—';
    return new Date(ts).toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
}

// ── Status badge HTML ─────────────────────────
function statusBadge(status) {
    const map = {
        pending: { color: '#FFFFFF', icon: '⏳' },
        approved: { color: '#FF1E1E', icon: '🔥' },
        shortlisted: { color: '#8B0000', icon: '⭐' },
        rejected: { color: '#4A0000', icon: '❌' },
    };
    const s = map[status] || map.pending;
    return `<span class="status-badge" style="--sc:${s.color}">${s.icon} ${status.toUpperCase()}</span>`;
}
