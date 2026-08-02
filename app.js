const CONFIG = {
  flag: "OFF{CONGRATULATIONS}"
};

window.onload = function () {
  updateClock();
  setInterval(updateClock, 1000);

  const urlInput = document.getElementById('url-bar-input');
  if (urlInput) urlInput.value = getCurrentEndpointName();
};

function updateClock() {
  const el = document.getElementById('system-clock');
  if (!el) return;
  const now = new Date();
  el.innerText = now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
}

function getCurrentEndpointName() {
  const path = window.location.pathname;
  const file = path.substring(path.lastIndexOf('/') + 1);
  if (file === '' || file === 'index.html') return 'index.php';
  if (file === 'user.html') return 'user.php';
  if (file === 'tools.html') return 'tools.php';
  return file;
}

function handleUrlSubmit(event) {
  event.preventDefault();
  const raw = document.getElementById('url-bar-input').value;
  navigateToEndpoint(raw);
}

function navigateToEndpoint(rawPath) {
  let endpoint = rawPath.replace(/^\//, '').trim().toLowerCase();
  if (!endpoint) endpoint = 'index.php';

  const routes = {
    'index.php': 'index.html',
    'index.html': 'index.html',
    '': 'index.html',
    'login.html': 'login.html',
    'login.php': 'login.html',
    'login': 'login.html',
    'user.php': 'user.html',
    'user': 'user.html',
    'user1.html': 'user.html',
    'user.html': 'user.html',
    'tools.php': 'tools.html',
    'tools': 'tools.html',
    'flag': 'tools.html',
    'backup/db_export.sql': 'backup/db_export.sql',
    'logs/sys_audit.log': 'logs/sys_audit.log'
  };

  const target = routes[endpoint];
  if (target) {
    window.location.href = target;
  } else {
    window.location.href = '404.html?path=' + encodeURIComponent('/' + endpoint);
  }
}

function handleLoginSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const feedback = document.getElementById('login-feedback');
  const user = document.getElementById('login-username').value;
  const pass = document.getElementById('login-password').value;

  const validUser = (form.dataset.validUser || '').trim().toLowerCase();
  const validPass = form.dataset.validPass || '';

  if (user.trim().toLowerCase() === validUser && pass === validPass) {
    feedback.classList.remove('hidden');
    feedback.className = "p-3 border rounded text-xs leading-relaxed bg-emerald-950/60 border-emerald-700 text-emerald-300";
    feedback.innerHTML = `
      <div class="font-bold"><i class="fa-solid fa-circle-check mr-1"></i> ACCESS GRANTED</div>
      <div>Operator override accepted. Loading secured feed...</div>
    `;
    openLoginVideoModal();
    return;
  }

  feedback.classList.remove('hidden');
  feedback.className = "p-3 border rounded text-xs leading-relaxed bg-red-950/60 border-red-800 text-red-300";
  feedback.innerHTML = `
    <div class="font-bold"><i class="fa-solid fa-triangle-exclamation mr-1"></i> ACCESS DENIED (ERR_AUTH_502)</div>
    <div>User <code class="text-white">${escapeHtml(user)}</code> login attempt logged to Security Audit.</div>
    <div class="text-[11px] mt-1 text-red-400">Notice: Authentication bypass enabled on <a href="user.html" class="underline">/user.php</a>.</div>
  `;
}

function openLoginVideoModal() {
  const modal = document.getElementById('login-video-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  const video = document.getElementById('login-video');
  if (video) {
    video.currentTime = 0;
    video.play().catch(() => {});
  }
}

function closeLoginVideoModal() {
  const modal = document.getElementById('login-video-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  const video = document.getElementById('login-video');
  if (video) video.pause();
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.innerText = str;
  return div.innerHTML;
}

function toggleInspectorModal() {
  const modal = document.getElementById('inspector-modal');
  if (modal) modal.classList.toggle('hidden');
}

function toggleCRT() {
  document.body.classList.toggle('crt-flicker');
  const crtOverlay = document.querySelector('.crt-overlay');
  if (crtOverlay) crtOverlay.classList.toggle('hidden');
}

function handleFlagSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('flag-input').value.trim();
  const feedback = document.getElementById('flag-feedback-box');

  feedback.classList.remove('hidden');

  if (input.toLowerCase() === CONFIG.flag.toLowerCase()) {
    feedback.className = "p-4 border rounded text-xs leading-relaxed bg-emerald-950/80 border-emerald-500 text-emerald-200 shadow-glow-green";
    feedback.innerHTML = `
      <div class="font-bold text-sm text-emerald-400 mb-1 flex items-center gap-2">
        <i class="fa-solid fa-trophy text-amber-400 text-base"></i> CHALLENGE SOLVED! FLAG CONFIRMED
      </div>
      <div>Congratulations Operative! You decoded the Morse signal and verified the flag.</div>
      <div class="mt-2 p-2 bg-black/80 rounded border border-emerald-800 font-mono text-emerald-300">
        FLAG: <strong>${CONFIG.flag}</strong>
      </div>
    `;
  } else {
    feedback.className = "p-3 border rounded text-xs leading-relaxed bg-red-950/60 border-red-800 text-red-300";
    feedback.innerHTML = `
      <div class="font-bold"><i class="fa-solid fa-xmark mr-1"></i> INVALID FLAG SUBMISSION</div>
      <div>The submitted solution <code class="text-white">${escapeHtml(input)}</code> does not match the target flag.</div>
    `;
  }
}

function filterUserList() {
  const query = document.getElementById('user-search-input').value.toLowerCase();
  const rows = document.querySelectorAll('#user-table-body .user-row');

  rows.forEach(row => {
    const text = row.innerText.toLowerCase();
    row.style.display = text.includes(query) ? '' : 'none';
  });
}

function filterUserStatus(status) {
  const rows = document.querySelectorAll('#user-table-body .user-row');
  rows.forEach(row => {
    const rowStatus = row.getAttribute('data-status');
    row.style.display = (status === 'ALL' || rowStatus === status) ? '' : 'none';
  });
}
