// --- Auth / user info ---
const userStr = sessionStorage.getItem('currentUser');
const currentUser = userStr ? JSON.parse(userStr) : dataPengguna[4];

const initials = currentUser.nama.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
document.getElementById('sidebarAvatar').textContent = initials;
document.getElementById('sidebarName').textContent = currentUser.nama;
document.getElementById('sidebarRole').textContent = currentUser.role;
document.getElementById('topbarRole').textContent = currentUser.role;

// --- Search ---
document.getElementById('inputDO').addEventListener('keydown', e => {
    if (e.key === 'Enter') cariDO();
});

function quickSearch(no) {
    document.getElementById('inputDO').value = no;
    cariDO();
}

function cariDO() {
    const no = document.getElementById('inputDO').value.trim();
    const data = dataTracking[no];

    document.getElementById('stateEmpty').classList.remove('show');
    document.getElementById('resultCard').classList.remove('show');

    if (!data) {
        document.getElementById('stateEmpty').classList.add('show');
        return;
    }

    renderResult(data);
}

function renderResult(d) {
    // Header
    document.getElementById('resNama').textContent = d.nama;
    document.getElementById('resNomorDO').textContent = d.nomorDO;
    document.getElementById('resStatus').textContent = d.status;

    // Badge class
    const badge = document.getElementById('resBadge');
    badge.className = 'status-badge';
    if (d.status === 'Dalam Perjalanan') badge.classList.add('perjalanan');
    else if (d.status === 'Dikirim') badge.classList.add('dikirim');
    else badge.classList.add('proses');

    // Detail
    document.getElementById('resEkspedisi').textContent = d.ekspedisi;
    document.getElementById('resTanggal').textContent = formatDate(d.tanggalKirim);
    document.getElementById('resPaket').textContent = d.paket;
    document.getElementById('resTotal').textContent = d.total;

    // Progress steps
    const steps = [
        { label: 'Diterima', icon: '📦' },
        { label: 'Di Hub', icon: '🏭' },
        { label: 'Diteruskan', icon: '🚚' },
        { label: 'Tiba', icon: '📍' },
        { label: 'Terkirim', icon: '✅' },
    ];

    const totalSteps = steps.length;
    const doneCount = d.status === 'Dikirim' ? totalSteps : Math.min(d.perjalanan.length, totalSteps - 1);
    const fillPercent = ((doneCount - 1) / (totalSteps - 1)) * 100;

    const track = document.getElementById('progressTrack');
    track.innerHTML = `<div class="progress-fill" style="width:${fillPercent}%"></div>`;

    steps.forEach((s, i) => {
        const isDone = i < doneCount;
        const isCurrent = i === doneCount - 1;
        const div = document.createElement('div');
        div.className = 'progress-step';
        div.innerHTML = `
          <div class="step-dot ${isDone ? (isCurrent && d.status !== 'Dikirim' ? 'current' : 'done') : ''}">
            ${isDone ? s.icon : i + 1}
          </div>
          <div class="step-label ${isDone ? (isCurrent && d.status !== 'Dikirim' ? 'current' : 'done') : ''}">
            ${s.label}
          </div>`;
        track.appendChild(div);
    });

    // Timeline
    const tl = document.getElementById('timeline');
    tl.innerHTML = '';
    const reversed = [...d.perjalanan].reverse();
    reversed.forEach((item, i) => {
        const isLatest = i === 0;
        const div = document.createElement('div');
        div.className = 'timeline-item';
        div.style.animationDelay = `${i * 0.06}s`;
        div.innerHTML = `
          <div class="tl-dot ${isLatest ? 'latest' : ''}">
            <svg viewBox="0 0 24 24">
              ${isLatest
                ? '<polyline points="20 6 9 17 4 12"/>'
                : '<circle cx="12" cy="12" r="4" fill="currentColor"/>'}
            </svg>
          </div>
          <div class="tl-content ${isLatest ? 'latest' : ''}">
            <div class="tl-time">${formatDateTime(item.waktu)}</div>
            <div class="tl-desc">${item.keterangan}</div>
          </div>`;
        tl.appendChild(div);
    });

    document.getElementById('resultCard').classList.add('show');
    document.getElementById('resultCard').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// --- Helpers ---
function formatDate(str) {
    const d = new Date(str);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function formatDateTime(str) {
    const [date, time] = str.split(' ');
    return `${formatDate(date)} · ${time} WIB`;
}

// --- Sidebar & dropdown ---
function toggleSidebar() { document.getElementById('sidebar').classList.toggle('open'); }
function toggleDropdown() {
    document.getElementById('navLaporan').classList.toggle('open');
    document.getElementById('dropdownLaporan').classList.toggle('open');
}

function logout() {
    if (confirm('Keluar dari SITTA?')) {
        sessionStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
}