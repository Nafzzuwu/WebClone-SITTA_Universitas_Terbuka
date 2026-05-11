// --- Auth check ---
const userStr = sessionStorage.getItem('currentUser');
const user = userStr ? JSON.parse(userStr) : null;

// Gunakan user dummy jika belum ada sesi (mode preview)
const currentUser = user || dataPengguna[4]; // Admin SITTA sebagai default preview

// --- Isi info user ---
const initials = currentUser.nama.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
document.getElementById('sidebarAvatar').textContent = initials;
document.getElementById('sidebarName').textContent = currentUser.nama;
document.getElementById('sidebarRole').textContent = currentUser.role;
document.getElementById('topbarRole').textContent = currentUser.role;
document.getElementById('greetingName').textContent = currentUser.nama.split(' ')[0];
document.getElementById('greetingLokasi').textContent = currentUser.lokasi;

// --- Greeting berdasarkan waktu ---
function updateGreeting() {
    const now = new Date();
    const hour = now.getHours();
    const min = now.getMinutes();
    const sec = now.getSeconds();

    let emoji, greeting, sub;
    if (hour >= 4 && hour < 11) {
        emoji = '🌅'; greeting = 'Selamat Pagi'; sub = 'Mulai hari dengan semangat! Cek update distribusi terbaru.';
    } else if (hour >= 11 && hour < 15) {
        emoji = '☀️'; greeting = 'Selamat Siang'; sub = 'Tetap semangat! Jangan lupa istirahat di tengah aktivitas.';
    } else if (hour >= 15 && hour < 19) {
        emoji = '🌤️'; greeting = 'Selamat Sore'; sub = 'Hampir selesai! Selesaikan tugas sebelum hari berakhir.';
    } else {
        emoji = '🌙'; greeting = 'Selamat Malam'; sub = 'Beristirahat dengan baik untuk hari esok yang produktif.';
    }

    document.getElementById('greetingEmoji').textContent = emoji;
    document.getElementById('greetingText').innerHTML =
        `${greeting}, <span id="greetingName">${currentUser.nama.split(' ')[0]}</span>`;
    document.getElementById('greetingSub').textContent = sub;

    // Tanggal & jam
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const dateStr = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    const timeStr = `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')} WIB`;

    document.getElementById('greetingDate').textContent = dateStr;
    document.getElementById('greetingTime').textContent = timeStr;
    document.getElementById('topbarTime').textContent = timeStr.replace(' WIB', '');
}

updateGreeting();
setInterval(updateGreeting, 1000);

// --- Stats dari data.js ---
document.getElementById('statBahan').textContent = dataBahanAjar.length;
document.getElementById('statPengguna').textContent = dataPengguna.length;
const doKeys = Object.keys(dataTracking);
const doSelesai = doKeys.filter(k => dataTracking[k].status === 'Dikirim').length;
document.getElementById('statTracking').textContent = doKeys.length;
document.getElementById('statSelesai').textContent = doSelesai;

// --- Dropdown Laporan ---
function toggleDropdown() {
    const btn = document.getElementById('navLaporan');
    const drop = document.getElementById('dropdownLaporan');
    btn.classList.toggle('open');
    drop.classList.toggle('open');
}

// --- Sidebar mobile toggle ---
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}

// --- Coming Soon Modal ---
function showComingSoon(title) {
    document.getElementById('modalCSTitle').textContent = title;
    document.getElementById('modalCSDesc').textContent =
        `Fitur "${title}" sedang dalam pengembangan dan akan segera tersedia pada versi berikutnya.`;
    document.getElementById('modalComingSoon').classList.add('show');
}

function closeModal() {
    document.getElementById('modalComingSoon').classList.remove('show');
}

document.getElementById('modalComingSoon').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
});

// --- Logout ---
function logout() {
    if (confirm('Apakah Anda yakin ingin keluar dari SITTA?')) {
        sessionStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
}
