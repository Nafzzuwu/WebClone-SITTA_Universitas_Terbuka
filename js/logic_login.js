// --- Toggle password visibility ---
const pwInput = document.getElementById('password');
const togglePw = document.getElementById('togglePw');
const eyeIcon = document.getElementById('eyeIcon');

togglePw.addEventListener('click', () => {
    const isHidden = pwInput.type === 'password';
    pwInput.type = isHidden ? 'text' : 'password';
    eyeIcon.innerHTML = isHidden
        ? `<path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>`
        : `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`;
});

// --- Login logic ---
document.getElementById('btnLogin').addEventListener('click', handleLogin);

// Also allow Enter key
document.getElementById('password').addEventListener('keydown', e => {
    if (e.key === 'Enter') handleLogin();
});

function handleLogin() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('errorMsg');

    // Basic empty check
    if (!email || !password) {
        showError('Email dan password tidak boleh kosong.');
        return;
    }

    // Match against dataPengguna from data.js
    const user = dataPengguna.find(u => u.email === email && u.password === password);

    if (user) {
        errorMsg.classList.remove('show');
        // Save session
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    } else {
        showError('Email atau password yang Anda masukkan salah.');
    }
}

function showError(msg) {
    const box = document.getElementById('errorMsg');
    box.querySelector('span:last-child').textContent = msg;
    box.classList.add('show');
    // Re-trigger shake animation
    box.style.animation = 'none';
    box.offsetHeight; // reflow
    box.style.animation = '';
}

// --- Modal helpers ---
function openModal(id) {
    document.getElementById(id).classList.add('show');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('show');
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
        if (e.target === overlay) overlay.classList.remove('show');
    });
});

// Close modal on Escape key
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.show').forEach(m => m.classList.remove('show'));
    }
});

document.getElementById('btnForgot').addEventListener('click', () => openModal('modalForgot'));
document.getElementById('btnDaftar').addEventListener('click', () => openModal('modalDaftar'));

// --- Forgot password submit ---
function submitForgot() {
    const email = document.getElementById('forgotEmail').value.trim();
    if (!email) { alert('Masukkan email terlebih dahulu.'); return; }
    document.querySelector('#modalForgot .field').style.display = 'none';
    document.querySelector('#modalForgot .btn-modal').style.display = 'none';
    document.getElementById('forgotSuccess').style.display = 'block';
    setTimeout(() => {
        closeModal('modalForgot');
        document.querySelector('#modalForgot .field').style.display = '';
        document.querySelector('#modalForgot .btn-modal').style.display = '';
        document.getElementById('forgotSuccess').style.display = 'none';
        document.getElementById('forgotEmail').value = '';
    }, 3000);
}

// --- Daftar submit ---
function submitDaftar() {
    const nama = document.getElementById('daftarNama').value.trim();
    const email = document.getElementById('daftarEmail').value.trim();
    const lokasi = document.getElementById('daftarLokasi').value.trim();
    if (!nama || !email || !lokasi) { alert('Lengkapi semua field terlebih dahulu.'); return; }
    alert(`Permohonan akun untuk ${nama} telah dikirim!\nAdmin akan menghubungi Anda melalui ${email}.`);
    closeModal('modalDaftar');
    document.getElementById('daftarNama').value = '';
    document.getElementById('daftarEmail').value = '';
    document.getElementById('daftarLokasi').value = '';
}