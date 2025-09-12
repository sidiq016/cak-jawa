document.addEventListener('DOMContentLoaded', () => {
    // --- Logic for Login Page (index.html) ---
    const loginPageBody = document.body.classList.contains('login-page');

    if (loginPageBody) {
        const splashScreen = document.getElementById('splash-screen');
        const loginContainer = document.getElementById('login-container');
        const loginForm = document.getElementById('login-form');

        // Sembunyikan splash screen dan tampilkan login setelah 3 detik
        setTimeout(() => {
            if(splashScreen) {
                splashScreen.style.opacity = '0';
                splashScreen.addEventListener('transitionend', () => {
                    splashScreen.classList.add('hidden');
                    if (loginContainer) {
                        loginContainer.classList.remove('hidden');
                        loginContainer.style.opacity = '1';
                    }
                });
            }
        }, 3000); // 3 detik

        if (loginForm) {
            loginForm.addEventListener('submit', (event) => {
                event.preventDefault();
                const username = event.target.username.value;
                const password = event.target.password.value;
                const errorElement = document.getElementById('login-error');
                const user = authenticate(username, password);

                if (user) {
                    sessionStorage.setItem('loggedInUser', JSON.stringify(user));
                    window.location.href = 'home.html';
                } else {
                    if(errorElement) errorElement.classList.remove('hidden');
                }
            });
        }
    }

    // --- Logic for Home Page (home.html) ---
    const welcomeMessage = document.getElementById('welcome-message');

    if (welcomeMessage) {
        const user = JSON.parse(sessionStorage.getItem('loggedInUser'));

        if (!user) {
            window.location.href = 'index.html';
            return; // Stop execution if not logged in
        }

        welcomeMessage.textContent = `Selamat Datang, ${user.name}!`;

        // --- Home Page Navigation Logic ---
        const iconNav = document.querySelector('.icon-nav');
        const contentDisplay = document.querySelector('.content-display');
        const welcomeSection = document.querySelector('.welcome-section');

        if (iconNav && contentDisplay) {
            iconNav.addEventListener('click', (e) => {
                const clickedButton = e.target.closest('.nav-icon');
                if (clickedButton) {
                    const contentKey = clickedButton.dataset.content;
                    if(welcomeSection) welcomeSection.classList.add('hidden');
                    contentDisplay.classList.remove('hidden');
                    renderContent(contentKey, contentDisplay);
                    document.querySelectorAll('.nav-icon').forEach(icon => icon.classList.remove('active'));
                    clickedButton.classList.add('active');
                }
            });
        }

        // --- Sidebar Logic ---
        const hamburgerMenu = document.querySelector('.hamburger-menu');
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        const closeSidebarBtn = document.querySelector('.close-sidebar');
        const logoutBtn = document.getElementById('logout-button');

        const openSidebar = () => {
            renderSidebarContent();
            sidebar.classList.add('open');
            overlay.classList.add('open');
        };

        const closeSidebar = () => {
            sidebar.classList.remove('open');
            overlay.classList.remove('open');
        };

        if(hamburgerMenu) hamburgerMenu.addEventListener('click', openSidebar);
        if(overlay) overlay.addEventListener('click', closeSidebar);
        if(closeSidebarBtn) closeSidebarBtn.addEventListener('click', closeSidebar);

        if(logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                sessionStorage.removeItem('loggedInUser');
                window.location.href = 'index.html';
            });
        }

        // --- Loading Screen Logic ---
        const loadingScreen = document.getElementById('loading-screen');
        const mainContent = document.querySelector('main');

        if (loadingScreen && mainContent) {
            // Pick a random quote
            const quoteElement = document.getElementById('motivational-quote');
            const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
            quoteElement.textContent = motivationalQuotes[randomIndex];

            // Hide the loading screen after a short delay
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                loadingScreen.addEventListener('transitionend', () => {
                    loadingScreen.style.display = 'none';
                    mainContent.style.opacity = '1'; // Fade in main content
                });
            }, 2500); // Show for 2.5 seconds
        }
    }
});

const motivationalQuotes = [
    "Ilmu tanpa amal adalah kegilaan, dan amal tanpa ilmu adalah kesia-siaan.",
    "Pendidikan adalah senjata paling ampuh yang bisa kamu gunakan untuk mengubah dunia.",
    "Hiduplah seolah engkau mati besok. Belajarlah seolah engkau hidup selamanya.",
    "Orang yang smempunyai ilmu dan mengamalkannya, maka ia itulah orang besar di semua kerajaan langit.",
    "Tujuan dari ilmu itu adalah untuk mengetahui kebenaran.",
    "Ilmu itu dimiliki dengan lidah yang banyak bertanya dan akal yang gemar berpikir."
];

// =================================================================================
// --- FUNGSI-FUNGSI RENDER KONTEN ---
// =================================================================================

function renderContent(key, container) {
    const data = appData[key];
    let html = `<h2>${formatTitle(key)}</h2>`;

    if (!data) {
        container.innerHTML = '<h2>Konten tidak ditemukan.</h2>';
        return;
    }

    // Generate HTML based on the key
    switch (key) {
        case 'anggotaPengurus':
            html += '<div class="card-grid">';
            data.forEach(item => {
                html += `<div class="card"><h3>${item.name}</h3><p>${item.role}</p></div>`;
            });
            html += '</div>';
            break;
        case 'pjMatkul':
            html += '<div class="card-grid">';
            data.forEach(item => {
                html += `<div class="card"><h3>${item.course}</h3><p><strong>PJ:</strong> ${item.name}</p><p><strong>Kontak:</strong> ${item.contact}</p></div>`;
            });
            html += '</div>';
            break;
        case 'dosenMatkul':
            html += '<div class="card-grid">';
            data.forEach(item => {
                html += `<div class="card"><h3>${item.course}</h3><p><strong>Dosen:</strong> ${item.name}</p><p><strong>Kontak:</strong> ${item.contact}</p></div>`;
            });
            html += '</div>';
            break;
        case 'jadwalMatkul':
            html += '<table>';
            html += '<tr><th>Mata Kuliah</th><th>Hari</th><th>Waktu</th><th>Dosen</th></tr>';
            data.forEach(item => {
                html += `<tr><td>${item.course}</td><td>${item.day}</td><td>${item.time}</td><td>${item.lecturer}</td></tr>`;
            });
            html += '</table>';
            break;
        case 'anggotaKelas':
            html += '<ul class="list-columns">';
            data.forEach(name => {
                html += `<li>${name}</li>`;
            });
            html += '</ul>';
            break;
        case 'kumpulanTugas':
            html += '<div class="card-grid">';
            data.forEach(item => {
                html += `<a href="${item.link}" target="_blank" class="card-link card--${item.color}"><h3>${item.title}</h3><p>Klik untuk membuka Drive</p></a>`;
            });
            html += '</div>';
            break;
        default:
            html += '<p>Tampilan untuk konten ini belum dibuat.</p>';
    }

    container.innerHTML = html;
}

function formatTitle(key) {
    const titles = {
        anggotaPengurus: 'Anggota Pengurus Kelas',
        pjMatkul: 'Penanggung Jawab Mata Kuliah',
        dosenMatkul: 'Dosen Mata Kuliah',
        jadwalMatkul: 'Jadwal Mata Kuliah',
        anggotaKelas: 'Anggota Kelas',
        kumpulanTugas: 'Kumpulan Tugas',
        anggotaEksekutif: 'Anggota Eksekutif',
        kontakSaran: 'Kontak dan Saran'
    };
    return titles[key] || key;
}

function renderSidebarContent() {
    const container = document.querySelector('.sidebar-content');
    if (!container) return;

    let html = '';

    // Render Anggota Eksekutif
    html += `<div class="sidebar-section"><h4>${formatTitle('anggotaEksekutif')}</h4><ul>`;
    appData.anggotaEksekutif.forEach(member => {
        html += `<li>${member.name}</li>`;
    });
    html += '</ul></div>';

    // Render Kontak dan Saran
    html += `<div class="sidebar-section"><h4>${formatTitle('kontakSaran')}</h4><ul>`;
    appData.kontakSaran.forEach(contact => {
        html += `<li>${contact.type}: ${contact.number}</li>`;
    });
    html += '</ul></div>';

    container.innerHTML = html;
}


// =================================================================================
// --- DATABASE APLIKASI ---
// Di dunia nyata, data ini akan diambil dari server/database.
// Untuk saat ini, kita letakkan di sini agar bisa diakses oleh frontend.
// =================================================================================

const appData = {
    anggotaPengurus: [
        { name: 'Ragil Kurniawan.M', role: 'Kosma' },
        { name: 'Naufal Maulana', role: 'Wakosma' },
        { name: 'Tantri Nurul.H', role: 'Sekretaris' },
        { name: 'Emil Sinatrya.R', role: 'Bendahara 1' },
        { name: 'Siti Hajar', role: 'Bendahara 2' }
    ],
    pjMatkul: [
        { name: 'Bimantara Sakti', course: 'Ulumul Hadist', contact: '+62 895-0211-3276' },
        { name: 'Rizki Nasruloh', course: 'Ilmu Tauhid', contact: '+62 857-5917-6030' },
        { name: 'Firman sidiq', course: 'Filsafat Ilmu', contact: '+62 851-8457-1939' },
        { name: 'Dita Sevila', course: 'Sejarah Peradaban Islam', contact: '+62 896-3052-3250' },
        { name: 'Sultan Habibi', course: 'Ilmu Akhlak', contact: '+62 823-7513-1874' },
        { name: 'Muhammad Arif.R', course: 'Pengantar Fiqih & Ushul Fiqih', contact: '+62 821-2954-8620' },
        { name: 'Muhammad Fajar.A.R', course: 'Bhs Arab', contact: '+62 821-1339-3065' },
        { name: 'Rahma Zulaika.Y', course: 'Ulumul Qur\'an', contact: '+62 821-1846-9132' },
        { name: 'Saskia Alifia.H', course: 'Bhs Inggris', contact: '+62 857-9729-8828' },
        { name: 'Risa Badriyatun.N', course: 'Pengantar Ilmu Hukum', contact: '+62 852-2084-5658' },
        { name: 'Cahaya Mutiara.S', course: 'Pancasila', contact: '+62 881-0221-50434' }
    ],
    dosenMatkul: [
        { course: 'Ulumul hadist', name: 'Prof. Dr. H. Moh. Najib M.Ag', contact: '+62 813-2254-0040' },
        { course: 'Ilmu tauhid', name: 'H.Yayan Khaerul Anwar M.Ag', contact: '+62 819-3141-5288' },
        { course: 'Filsafat ilmu', name: 'Dr. Ayi Yunus Rusyana M.Ag', contact: '+62 813-2303-4965' },
        { course: 'Sejarah Peradaban Islam', name: 'Dr. Ramin M.Ag', contact: '+62 813-2238-2875' },
        { course: 'Ilmu akhlak', name: 'Dr. H. Mohamad Athoillah M.Ag', contact: '+62 858-6100-1963' },
        { course: 'Pengantar fiqih Ushul fiqih', name: 'Dr. Drs. H. Dadang Syaripudin M.A', contact: '+62 877-6348-2785' },
        { course: 'Bhs.Arab', name: 'Dr. Fathimah Madaniyyah S.Pd.I., M.Pd.I.', contact: '+62 821-1750-3403' },
        { course: 'Ulumul Qur\'an', name: 'Prof. Dr. H. U. Abdurrahman S.H., M.Ag', contact: '+62 812-2456-988' },
        { course: 'Bhs.Inggris', name: 'Dedi Supriyadi M.Ag', contact: '+62 821-1717-4860' },
        { course: 'Pengantar Ilmu hukum', name: 'Tia Ludiana M.H', contact: '+62 822-2552-1137' },
        { course: 'Pancasila', name: 'Dr Suherman, Dr. H., Drs, SH., M.Si Drs.,SH.M.Si', contact: '+62 811-1111-2476' }
    ],
    jadwalMatkul: [
        { course: 'Ulumul hadist', day: 'Selasa', lecturer: 'Prof. Dr. H. Moh. Najib M.Ag', time: '12.20-14.20' },
        { course: 'Ilmu tauhid', day: 'Senin', lecturer: 'H. Yayan Khaerul Anwar M.Ag', time: '16.10-17.50' },
        { course: 'Filsafat ilmu', day: 'Selasa', lecturer: 'Dr. Ayi Yunus Rusyana M.Ag', time: '16.10-17.50' },
        { course: 'Sejarah Peradaban Islam', day: 'Rabu', lecturer: 'Dr. Ramin M.Ag', time: '07.00-08.40' },
        { course: 'Ilmu akhlak', day: 'Rabu', lecturer: 'Dr. H. Mohamad Athoillah M.Ag', time: '10.20-12.00' },
        { course: 'Pengantar fiqih Ushul fiqih', day: 'Kamis', lecturer: 'Dr. Drs. H. Dadang Syaripudin M.A', time: '07.00-08.40' },
        { course: 'Bhs.Arab', day: 'Kamis', lecturer: 'Dr. Fathimah Madaniyyah S.Pd.I., M.Pd.I.', time: '09.30-12.00' },
        { course: 'Ulumul Qur\'an', day: 'Kamis', lecturer: 'Prof. Dr. H. U. Abdurrahman S.H., M.Ag', time: '14.20-16.00' },
        { course: 'Bhs.Inggris', day: 'Jum\'at', lecturer: 'Dedi Supriyadi M.Ag', time: '09.30-12.00' },
        { course: 'Pengantar Ilmu hukum', day: 'Jum\'at', lecturer: 'Tia Ludiana M.H', time: '10.20-12.00' },
        { course: 'Pancasila', day: 'Sabtu', lecturer: 'Dr Suherman, Dr. H., Drs, SH., M.Si Drs.,SH.M.Si', time: '07.00-08.40' }
    ],
    anggotaKelas: [
        'Agung Azhar Basyir Ramadhan', 'Aldi Al Muhajirin', 'Ana Nealita', 'Bagaskara Miftah Ramadhan', 'Bimantara Sakti', 'Cahaya Mutiara Sari',
        'Denis Sinatria Hidayat', 'Dita Sevila', 'Emil Sinatrya Respati', 'Firman Sidiq', 'Ilham Hadista Fermadi', 'Kaffahtani Nuril Mudaim',
        'Miftahul Arifin', 'Muhammad Riski', 'Muhammad Arif Ramdani', 'Muhammad Fajar Abdillah Rangkuty', 'Muhammad Falah Ansharullah',
        'Muhamad Rifky', 'Muhammad Iqbal Ardiansyah', 'Naufal Maulana', 'Ragil Kurniawan Marhensyah', 'Rahma Zulaika Yanuar', 'Risa Badriyatun Nisa',
        'Rizki Nasruloh', 'Saskia Alifia Hendriani', 'Siti Hajar', 'Sultan Habibi', 'Tantri Nurul Hakim'
    ],
    kumpulanTugas: [
        { title: 'Dosen', link: 'https://drive.google.com/drive/folders/1DSX7o16JyOJvMrBpY4NXhToou3277n6Z', color: 'hijau' },
        { title: 'Mahasiswa', link: 'https://drive.google.com/drive/folders/1O-1RqDbQHXzBSkPFs1L3jwhgjS20OFmj', color: 'biru-tua' },
        { title: 'Pdd', link: 'https://drive.google.com/drive/folders/1YyPThbHFGXsEJOJvMpIzQ_YkIv1yZdys', color: 'biru-muda' }
    ],
    anggotaEksekutif: [
        { name: 'Ragil Kurniawan.M' },
        { name: 'Naufal Maulana' },
        { name: 'Tantri Nurul.H' },
        { name: 'Firman sidiq' }
    ],
    kontakSaran: [
        { type: 'WhatsApp', number: '+62 851-8457-1939' },
        { type: 'WhatsApp', number: '+62 838-9043-1461' },
        { type: 'WhatsApp', number: '+62 838-7672-6683' }
    ]
};


// --- User Database ---
const users = {
    // Admin
    '2025090009': { password: '#SHPMH2025', name: 'Developer', role: 'admin' },
    // Dosen & Staff
    '20100430401017': { password: '@SYARKUM2025@', name: 'Tia Ludiana M.H', role: 'member' },
    '20100430402002': { password: '@SYARKUM2025@', name: 'Dedi Supriyadi M.Ag', role: 'member' },
    '20100430402004': { password: '@SYARKUM2025@', name: 'Dr Suherman, Dr. H., Drs, SH., M.Si Drs.,SH.M.Si', role: 'member' },
    '20100430402005': { password: '@SYARKUM2025@', name: 'Dr. Fathimah Madaniyyah S.Pd.I., M.Pd.I', role: 'member' },
    '20100430402007': { password: '@SYARKUM2025@', name: 'Prof. Dr. H. U. Abdurrahman S.H., M.Ag', role: 'member' },
    '20100430402008': { password: '@SYARKUM2025@', name: 'Prof. Dr. H. Moh. Najib M.Ag', role: 'member' },
    '20100430402009': { password: '@SYARKUM2025@', name: 'H. Yayan Khaerul Anwar M.Ag', role: 'member' },
    '20100430402010': { password: '@SYARKUM2025@', name: 'Dr. H. Mohamad Athoillah M.Ag', role: 'member' },
    '20100430402011': { password: '@SYARKUM2025@', name: 'Dr. Ramin M.Ag', role: 'member' },
    '20100430402014': { password: '@SYARKUM2025@', name: 'Dr. Drs. H. Dadang Syaripudin M.A', role: 'member' },
    '20100430403006': { password: '@SYARKUM2025@', name: 'Dr. Ayi Yunus Rusyana M.Ag', role: 'member' },
    // Mahasiswa
    '1253040008': { password: '#PMHAC', name: 'Agung Azhar Basyir Ramadhan', role: 'member' },
    '1253040014': { password: '#PMHAC', name: 'Aldi Al Muhajirin', role: 'member' },
    '1253040099': { password: '#PMHAC', name: 'Ana Nealita', role: 'member' },
    '1253040015': { password: '#PMHAC', name: 'Bagaskara Miftah Ramadhan', role: 'member' },
    '1253040091': { password: '#PMHAC', name: 'Bimantara Sakti', role: 'member' },
    '1253040095': { password: '#PMHAC', name: 'Cahaya Mutiara Sari', role: 'member' },
    '1253040098': { password: '#PMHAC', name: 'Denis Sinatria Hidayat', role: 'member' },
    '1253040090': { password: '#PMHAC', name: 'Dita Sevila', role: 'member' },
    '1253040009': { password: '#PMHAC', name: 'Emil Sinatrya Respati', role: 'member' },
    '1253040007': { password: '#PMHAC', name: 'Firman Sidiq', role: 'member' },
    '1253040077': { password: '#PMHAC', name: 'Ilham Hadista Fermadi', role: 'member' },
    '1253040003': { password: '#PMHAC', name: 'Kaffahtani Nuril Mudaim', role: 'member' },
    '1253040011': { password: '#PMHAC', name: 'Miftahul Arifin', role: 'member' },
    '1253040086': { password: '#PMHAC', name: 'M. Riski', role: 'member' },
    '1253040096': { password: '#PMHAC', name: 'Muhammad Arif Ramdani', role: 'member' },
    '1253040013': { password: '#PMHAC', name: 'Muhammad Fajar Abdillah Rangkuty', role: 'member' },
    '1253040073': { password: '#PMHAC', name: 'Muhammad Falah Ansharullah', role: 'member' },
    '1253040087': { password: '#PMHAC', name: 'Muhamad Rifky', role: 'member' },
    '1253040092': { password: '#PMHAC', name: 'Muhammad Iqbal Ardiansyah', role: 'member' },
    '1253040089': { password: '#PMHAC', name: 'Naufal Maulana', role: 'member' },
    '1253040085': { password: '#PMHAC', name: 'Ragil Kurniawan Marhensyah', role: 'member' },
    '1253040005': { password: '#PMHAC', name: 'Rahma Zulaika Yanuar', role: 'member' },
    '1253040093': { password: '#PMHAC', name: 'Risa Badriyatun Nisa', role: 'member' },
    '1253040080': { password: '#PMHAC', name: 'Rizki Nasruloh', role: 'member' },
    '1253040088': { password: '#PMHAC', name: 'Saskia Alifia Hendriani', role: 'member' },
    '1253040097': { password: '#PMHAC', name: 'Siti Hajar', role: 'member' },
    '1253040004': { password: '#PMHAC', name: 'Sultan Habibi', role: 'member' },
    '1253040006': { password: '#PMHAC', name: 'Tantri Nurul Hakim', role: 'member' }
};

function authenticate(username, password) {
    const user = users[username];
    if (user && user.password === password) {
        return {
            username: username,
            name: user.name,
            role: user.role
        };
    }
    return null;
}
