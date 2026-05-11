// --- Auth ---
const userStr = sessionStorage.getItem('currentUser');
const currentUser = userStr ? JSON.parse(userStr) : dataPengguna[4];
const initials = currentUser.nama.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
document.getElementById('sidebarAvatar').textContent = initials;
document.getElementById('sidebarName').textContent = currentUser.nama;
document.getElementById('sidebarRole').textContent = currentUser.role;
document.getElementById('topbarRole').textContent = currentUser.role;

if (currentUser.role !== 'Administrator') {
    const btnTambah = document.getElementById('btnTambahStok');
    const thAksi = document.getElementById('thAksi');
    if (btnTambah) btnTambah.style.display = 'none';
    if (thAksi) thAksi.style.display = 'none';
}

// Working data array (mutable copy)
let dataBahan = [...dataBahanAjar];

let currentView = 'grid';

// --- Render ---
function render(data) {
    renderGrid(data);
    renderTable(data);
    updateSummary(data);
    const noResult = data.length === 0;
    document.getElementById('emptySearch').classList.toggle('show', noResult);
    document.getElementById('gridView').style.display = noResult || currentView !== 'grid' ? 'none' : 'grid';
    document.getElementById('tableView').style.display = noResult || currentView !== 'table' ? 'none' : 'block';
}

function getStokClass(stok) {
    if (stok >= 300) return 'high';
    if (stok >= 150) return 'medium';
    return 'low';
}

function coverImg(item, cls, w, h) {
    const rawPath = item.cover || '';
    const filename = rawPath.split('/').pop();
    const src = filename ? `../assets/${filename}` : '';

    if (src) {
        return `<img class="${cls}" src="${src}" alt="${item.namaBarang}"
                  onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
                  style="width:${w};height:${h};"/>
                <div class="${cls}-placeholder" style="display:none;width:${w};height:${h};">
                  <svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                  <span>${item.kodeBarang}</span>
                </div>`;
    }
    return `<div class="${cls}-placeholder" style="width:${w};height:${h};">
                <svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                <span>${item.kodeBarang}</span>
              </div>`;
}

function renderGrid(data) {
    const grid = document.getElementById('gridView');
    if (data.length === 0) { grid.innerHTML = ''; return; }

    grid.innerHTML = data.map((item, i) => {
        const sc = getStokClass(item.stok);
        const scLabel = sc === 'high' ? 'Aman' : sc === 'medium' ? 'Terbatas' : 'Kritis';
        return `
        <div class="book-card" style="animation-delay:${i * 0.05}s">
          ${coverImg(item, 'book-cover', '100%', 'auto')}
          <div class="book-info">
            <div class="book-code">${item.kodeBarang}</div>
            <div class="book-title">${item.namaBarang}</div>
            <div class="book-meta">
              <span class="book-edition">Edisi ${item.edisi} · ${item.jenisBarang}</span>
              <span class="stok-badge ${sc}">${item.stok} ${scLabel}</span>
            </div>
          </div>
        </div>`;
    }).join('');
}

function renderTable(data) {
    const tbody = document.getElementById('tableBody');
    if (data.length === 0) { tbody.innerHTML = ''; return; }

    tbody.innerHTML = data.map((item, i) => {
        const sc = getStokClass(item.stok);
        const scLabel = sc === 'high' ? 'Aman' : sc === 'medium' ? 'Terbatas' : 'Kritis';
        const rawPath = item.cover || '';
        const filename = rawPath.split('/').pop();
        const src = filename ? `../assets/${filename}` : '';

        const coverTd = src
            ? `<img class="td-cover" src="${src}" alt="${item.namaBarang}"
               onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
             <div class="td-cover-placeholder" style="display:none;">
               <svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
             </div>`
            : `<div class="td-cover-placeholder">
               <svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
             </div>`;

        return `<tr>
          <td>${coverTd}</td>
          <td class="td-code">${item.kodeLokasi}</td>
          <td class="td-code">${item.kodeBarang}</td>
          <td class="td-name">${item.namaBarang}</td>
          <td><span class="td-type">${item.jenisBarang}</span></td>
          <td>${item.edisi}</td>
          <td><span class="stok-badge ${sc}">${item.stok} ${scLabel}</span></td>
          ${currentUser.role === 'Administrator' ? `<td><button class="btn-hapus" onclick="hapusBahan(${i})">Hapus</button></td>` : ''}
        </tr>`;
    }).join('');
}

function updateSummary(data) {
    const totalStok = data.reduce((s, d) => s + d.stok, 0);
    const aman = data.filter(d => d.stok >= 200).length;
    document.getElementById('statTotal').textContent = data.length;
    document.getElementById('statStokTotal').textContent = totalStok.toLocaleString('id-ID');
    document.getElementById('statStokAman').textContent = aman;
}

// --- Filter ---
function filterBahan() {
    const q = document.getElementById('searchInput').value.toLowerCase();
    const filtered = q
        ? dataBahan.filter(d =>
            d.namaBarang.toLowerCase().includes(q) ||
            d.kodeBarang.toLowerCase().includes(q) ||
            d.kodeLokasi.toLowerCase().includes(q))
        : dataBahan;
    render(filtered);
}

// --- Switch view ---
function switchView(v) {
    currentView = v;
    document.getElementById('btnGrid').classList.toggle('active', v === 'grid');
    document.getElementById('btnTable').classList.toggle('active', v === 'table');
    filterBahan(); // re-render with current filter
}

// --- Tambah ---
function openModal() { document.getElementById('modalTambah').classList.add('show'); }
function closeModal() { document.getElementById('modalTambah').classList.remove('show'); }

document.getElementById('modalTambah').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
});

function tambahBahan() {
    const kl = document.getElementById('fKodeLokasi').value.trim();
    const kb = document.getElementById('fKodeBarang').value.trim();
    const nb = document.getElementById('fNamaBarang').value.trim();
    const jb = document.getElementById('fJenisBarang').value;
    const ed = document.getElementById('fEdisi').value.trim();
    const st = parseInt(document.getElementById('fStok').value) || 0;
    const cv = document.getElementById('fCover').value.trim();

    if (!kl || !kb || !nb || !ed) {
        alert('Mohon lengkapi semua field yang wajib diisi.');
        return;
    }

    const newItem = {
        kodeLokasi: kl, kodeBarang: kb, namaBarang: nb,
        jenisBarang: jb, edisi: ed, stok: st,
        cover: cv || `img/${nb.toLowerCase().replace(/\s+/g, '_')}.jpg`
    };

    dataBahan.push(newItem);
    closeModal();
    clearForm();
    filterBahan();
    showToast(`"${nb}" berhasil ditambahkan!`);
}

function hapusBahan(index) {
    const nama = dataBahan[index]?.namaBarang || 'Bahan ajar';
    if (!confirm(`Hapus "${nama}" dari daftar?`)) return;
    dataBahan.splice(index, 1);
    filterBahan();
    showToast(`"${nama}" berhasil dihapus.`);
}

function clearForm() {
    ['fKodeLokasi', 'fKodeBarang', 'fNamaBarang', 'fEdisi', 'fStok', 'fCover']
        .forEach(id => document.getElementById(id).value = '');
    document.getElementById('fJenisBarang').value = 'BMP';
}

// --- Toast ---
function showToast(msg) {
    const t = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

// --- Sidebar & misc ---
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

// --- Init ---
render(dataBahan);