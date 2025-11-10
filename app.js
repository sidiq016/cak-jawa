// User Database
const users = [
    // Class A
    { username: '1253040001', password: '#SHPMHA', name: 'AFIF SHALAHUDDIN', class: 'A' },
    { username: '1253040008', password: '#SHPMHA', name: 'AGUNG AZHAR BASYIR RAMADHAN', class: 'A' },
    { username: '1253040014', password: '#SHPMHA', name: 'ALDI AL MUHAJIRIN', class: 'A' },
    { username: '1253040015', password: '#SHPMHA', name: 'BAGASKARA MIFTAH RAMADHAN', class: 'A' },
    { username: '1253040009', password: '#SHPMHA', name: 'EMIL SINATRYA RESPATI', class: 'A' },
    { username: '1253040007', password: '#SHPMHA', name: 'FIRMAN SIDIQ', class: 'A' },
    { username: '1253040016', password: '#SHPMHA', name: 'HILMY ADITYA', class: 'A' },
    { username: '1253040003', password: '#SHPMHA', name: 'KAFFAHTANI NURIL MUDAIM', class: 'A' },
    { username: '1253040011', password: '#SHPMHA', name: 'MIFTAHUL ARIPIN', class: 'A' },
    { username: '1253040013', password: '#SHPMHA', name: 'MUHAMMAD FAJAR ABDILLAH RANGKUTY', class: 'A' },
    { username: '1253040002', password: '#SHPMHA', name: 'PUTRA MAHARDIKA', class: 'A' },
    { username: '1253040005', password: '#SHPMHA', name: 'RAHMA ZULAIKA YANUAR', class: 'A' },
    { username: '1253040004', password: '#SHPMHA', name: 'SULTAN HABIBI', class: 'A' },
    { username: '1253040006', password: '#SHPMHA', name: 'TANTRI NURUL HAKIM', class: 'A' },
    { username: '1253040097', password: '#SHPMHA', name: 'SITI HAJAR', class: 'A' },
    { username: '1253040093', password: '#SHPMHA', name: 'RISA BADRIYATUN NISA', class: 'A' },
    { username: '1253040077', password: '#SHPMHA', name: 'ILHAM HADISTA FERMADI', class: 'A' },
    { username: '1253040091', password: '#SHPMHA', name: 'BIMANTARA SAKTI', class: 'A' },
    { username: '1253040092', password: '#SHPMHA', name: 'MUHAMMAD IQBAL ARDIANSYAH', class: 'A' },
    { username: '1253040100', password: '#SHPMHA', name: 'NADINE ZAQIA', class: 'A' },
    { username: '1253040073', password: '#SHPMHA', name: 'MUHAMMAD FALAH ANSHARULLAH', class: 'A' },
    { username: '1253040094', password: '#SHPMHA', name: 'INTAN NUR AULIYA', class: 'A' },
    { username: '1253040080', password: '#SHPMHA', name: 'RIZKI NASRULOH', class: 'A' },
    { username: '1253040085', password: '#SHPMHA', name: 'RAGIL KURNIAWAN MARHENSYAH', class: 'A' },
    { username: '1253040099', password: '#SHPMHA', name: 'ANA NEALITA', class: 'A' },
    { username: '1253040088', password: '#SHPMHA', name: 'SASKIA ALIFIA HENDRIANI', class: 'A' },
    { username: '1253040082', password: '#SHPMHA', name: 'MUHAMMAD AQIL TAQIYULLAH', class: 'A' },
    { username: '1253040098', password: '#SHPMHA', name: 'DENIS SINATRIA HIDAYAT', class: 'A' },
    { username: '1253040086', password: '#SHPMHA', name: 'M RISKI', class: 'A' },
    { username: '1253040095', password: '#SHPMHA', name: 'CAHAYA MUTIARA SARI', class: 'A' },
    { username: '1253040089', password: '#SHPMHA', name: 'NAUFAL MAULANA', class: 'A' },
    { username: '1253040096', password: '#SHPMHA', name: 'MUHAMMAD ARIF RAMDANI', class: 'A' },
    { username: '1253040087', password: '#SHPMHA', name: 'MUHAMAD RIFKY', class: 'A' },
    { username: '1253040090', password: '#SHPMHA', name: 'DITA SEVILA', class: 'A' },
    
    // Class B
    { username: '1253040017', password: '#SHPMHB', name: 'EGA AKHRAM PERDANA', class: 'B' },
    { username: '1253040012', password: '#SHPMHB', name: 'KEIZA AZZAHRA FORTUNAYLA', class: 'B' },
    { username: '1253040010', password: '#SHPMHB', name: 'KURNIA NAFISAH', class: 'B' },
    { username: '1253040023', password: '#SHPMHB', name: 'DARUL AKROM MUDINSAH', class: 'B' },
    { username: '1253040039', password: '#SHPMHB', name: 'FARIZ ALFARISI', class: 'B' },
    { username: '1253040041', password: '#SHPMHB', name: 'ALI DZIL FADHLI', class: 'B' },
    { username: '1253040030', password: '#SHPMHB', name: 'ZULEYKA KEIRA FAROUK', class: 'B' },
    { username: '1253040019', password: '#SHPMHB', name: 'ZENNY ADI PUTRI', class: 'B' },
    { username: '1253040036', password: '#SHPMHB', name: 'ADELIA EKA PRATIWI', class: 'B' },
    { username: '1253040046', password: '#SHPMHB', name: 'AZZAHRA AISYAH MUSLIMAH MAKSUM', class: 'B' },
    { username: '1253040021', password: '#SHPMHB', name: 'MUHAMAD WAHYUDINULLOH', class: 'B' },
    { username: '1253040053', password: '#SHPMHB', name: 'SAFNA VALIZA NAUROTULKHULWAH', class: 'B' },
    { username: '1253040033', password: '#SHPMHB', name: 'ASEP NAJDA TAMAM', class: 'B' },
    { username: '1253040018', password: '#SHPMHB', name: 'MUHAMMAD BILAL TAQI AL-RAYYA', class: 'B' },
    { username: '1253040027', password: '#SHPMHB', name: 'IZZUDDIN AL QOSSAM', class: 'B' },
    { username: '1253040025', password: '#SHPMHB', name: 'ALDIYANSYAH', class: 'B' },
    { username: '1253040034', password: '#SHPMHB', name: 'MUHAMAD BADAR ALI IDRIS AL-ANSHORI PURBA', class: 'B' },
    { username: '1253040026', password: '#SHPMHB', name: 'ADITYA RAHMAN SAEPULOH', class: 'B' },
    { username: '1253040038', password: '#SHPMHB', name: 'RIZKY RAMADHAN', class: 'B' },
    { username: '1253040042', password: '#SHPMHB', name: 'IRDIMEDRA SANTANAJAYA', class: 'B' },
    { username: '1253040022', password: '#SHPMHB', name: 'SHABILA MAUDYSOBARIZ', class: 'B' },
    { username: '1253040040', password: '#SHPMHB', name: 'ANISA TUSZAHRA', class: 'B' },
    { username: '1253040045', password: '#SHPMHB', name: 'MOCH FAHRIZAL', class: 'B' },
    { username: '1253040032', password: '#SHPMHB', name: 'FIKRI FAERUZI SHAHID ABDILLAH', class: 'B' },
    { username: '1253040031', password: '#SHPMHB', name: 'FRISKA SALSABILA MIFTAKHUL JANAH', class: 'B' },
    { username: '1253040035', password: '#SHPMHB', name: 'M. RAIHAN TUBAGUS NOVAL', class: 'B' },
    { username: '1253040037', password: '#SHPMHB', name: 'MUHAMAD RAMDAN NURODIN', class: 'B' },
    { username: '1253040020', password: '#SHPMHB', name: 'FADHIL AKBAR MUBAROK', class: 'B' },
    { username: '1253040028', password: '#SHPMHB', name: 'SHOLAHUDDIN AL AYYUBI', class: 'B' },
    { username: '1253040044', password: '#SHPMHB', name: 'NABILA RAHMAWATI', class: 'B' },
    { username: '1253040029', password: '#SHPMHB', name: 'MOHAMAD MIFTAHUDIN', class: 'B' },
    { username: '1253040024', password: '#SHPMHB', name: 'FAQIH ABU LAITS', class: 'B' },
    { username: '1253040043', password: '#SHPMHB', name: 'FHYANDRA GAMAL AKBAR WIRAYUDHA', class: 'B' },
    
    // Class C
    { username: '1253040049', password: '#SHPMHC', name: 'MAULANA PASYA DARMAWAN', class: 'C' },
    { username: '1253040066', password: '#SHPMHC', name: 'MUHAMAD ARFAN ABDUL KHOLIQ', class: 'C' },
    { username: '1253040054', password: '#SHPMHC', name: 'ZAHRA EKA PUTRI', class: 'C' },
    { username: '1253040051', password: '#SHPMHC', name: 'FAHRUL MUHAMAD HASBY', class: 'C' },
    { username: '1253040064', password: '#SHPMHC', name: 'YUSRI HELMI', class: 'C' },
    { username: '1253040048', password: '#SHPMHC', name: 'MIFTAHUSURI MUHAMAD JALAL', class: 'C' },
    { username: '1253040058', password: '#SHPMHC', name: 'ARIRIN RIDAENI', class: 'C' },
    { username: '1253040057', password: '#SHPMHC', name: 'GAMAL HIDAYAT', class: 'C' },
    { username: '1253040063', password: '#SHPMHC', name: 'MUHAMMAD AZIZ ALFARIZI', class: 'C' },
    { username: '1253040060', password: '#SHPMHC', name: 'HALIM MAULANA RAMADAN', class: 'C' },
    { username: '1253040050', password: '#SHPMHC', name: 'MUHAMMAD AJ`DA IBNU SOFWAN', class: 'C' },
    { username: '1253040065', password: '#SHPMHC', name: 'REYHAN YUSUF FATURRAHMAN', class: 'C' },
    { username: '1253040056', password: '#SHPMHC', name: 'DIKA TAUFIQ RAHKMAN', class: 'C' },
    { username: '1253040052', password: '#SHPMHC', name: 'RIZQI IKHSAN FADLILAH', class: 'C' },
    { username: '1253040062', password: '#SHPMHC', name: 'SALMA LAILA', class: 'C' },
    { username: '1253040055', password: '#SHPMHC', name: 'FAID MASYKURY', class: 'C' },
    { username: '1253040047', password: '#SHPMHC', name: 'MUHAMAD IQBAL HAKIM', class: 'C' },
    { username: '1253040061', password: '#SHPMHC', name: 'RAFI AGATHA RIDIYANTO', class: 'C' },
    { username: '1253040059', password: '#SHPMHC', name: 'MUHAMMAD YUSUF', class: 'C' },
    { username: '1253040071', password: '#SHPMHC', name: 'MUFTI MUHAMMAD AL GHOZALI', class: 'C' },
    { username: '1253040068', password: '#SHPMHC', name: 'ARIIQ MULKI DHIYA ULHAQ', class: 'C' },
    { username: '1253040081', password: '#SHPMHC', name: 'NISA KHOMSAHAYATI KAMILAH', class: 'C' },
    { username: '1253040083', password: '#SHPMHC', name: 'AYI KARINA', class: 'C' },
    { username: '1253040075', password: '#SHPMHC', name: 'DINTA KAMELIA PUTRI', class: 'C' },
    { username: '1253040078', password: '#SHPMHC', name: 'TIARA RAHMA AGNIA', class: 'C' },
    { username: '1253040072', password: '#SHPMHC', name: 'FIKIH FIRDAUS', class: 'C' },
    { username: '1253040070', password: '#SHPMHC', name: 'M. SOLMA ROBIHUNNAJMI', class: 'C' },
    { username: '1253040074', password: '#SHPMHC', name: 'DIYA AULIA', class: 'C' },
    { username: '1253040069', password: '#SHPMHC', name: 'MUHAMMAD FATHIR ROMDONI', class: 'C' },
    { username: '1253040067', password: '#SHPMHC', name: 'MUHAMAD RISWAN AL BUCHORI', class: 'C' },
    { username: '1253040084', password: '#SHPMHC', name: 'SHABRINA GHITCA NURALFISYAH', class: 'C' },
    { username: '1253040076', password: '#SHPMHC', name: 'ALIYYA ISLAMI FASYAA', class: 'C' },
    { username: '1253040079', password: '#SHPMHC', name: 'ISMI\' ABDILLAH WAHDAH', class: 'C' },
    
    // Admin
    { username: '2025090009', password: '#SHPMH2025', name: 'Developer', class: 'ADMIN', isAdmin: true }
];

// Motivational Quotes
const quotes = [
    "Ilmu adalah cahaya yang menerangi jalan kehidupan",
    "Barangsiapa menempuh jalan untuk mencari ilmu, Allah akan memudahkan baginya jalan menuju surga",
    "Tuntutlah ilmu dari buaian hingga liang lahat",
    "Ilmu tanpa amal seperti pohon tanpa buah",
    "Belajar adalah investasi terbaik untuk masa depan",
    "Kesuksesan dimulai dari kemauan untuk belajar",
    "Ilmu adalah harta yang tidak akan pernah habis",
    "Orang yang berilmu akan ditinggikan derajatnya oleh Allah",
    "Belajar hari ini untuk masa depan yang lebih baik",
    "Ilmu adalah kunci untuk membuka pintu kesuksesan"
];

// Global State
let currentUser = null;
let activityLog = [];
let onlineUsers = new Set();

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Load saved data
    loadFromStorage();
    
    // Show welcome screen
    setTimeout(() => {
        showScreen('loginScreen');
    }, 4000);
    
    // Setup Three.js animations
    setupThreeJS();
    
    // Setup event listeners
    setupEventListeners();
    
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        if (currentUser.isAdmin) {
            showScreen('adminPanel');
            updateAdminDashboard();
        } else {
            showScreen('homeScreen');
            updateHomeScreen();
        }
    }
}

function setupThreeJS() {
    // Welcome Canvas
    const welcomeCanvas = document.getElementById('welcomeCanvas');
    if (welcomeCanvas) {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: welcomeCanvas, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        
        const geometry = new THREE.TorusGeometry(10, 3, 16, 100);
        const material = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
        const torus = new THREE.Mesh(geometry, material);
        scene.add(torus);
        
        camera.position.z = 30;
        
        function animate() {
            requestAnimationFrame(animate);
            torus.rotation.x += 0.01;
            torus.rotation.y += 0.005;
            renderer.render(scene, camera);
        }
        animate();
    }
    
    // Login Canvas
    const loginCanvas = document.getElementById('loginCanvas');
    if (loginCanvas) {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: loginCanvas, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        
        const geometry = new THREE.IcosahedronGeometry(10, 0);
        const material = new THREE.MeshBasicMaterial({ color: 0x667eea, wireframe: true });
        const icosahedron = new THREE.Mesh(geometry, material);
        scene.add(icosahedron);
        
        camera.position.z = 30;
        
        function animate() {
            requestAnimationFrame(animate);
            icosahedron.rotation.x += 0.005;
            icosahedron.rotation.y += 0.01;
            renderer.render(scene, camera);
        }
        animate();
    }
    
    // Loading Canvas
    const loadingCanvas = document.getElementById('loadingCanvas');
    if (loadingCanvas) {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: loadingCanvas, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        
        const geometry = new THREE.SphereGeometry(10, 32, 32);
        const material = new THREE.MeshBasicMaterial({ color: 0x764ba2, wireframe: true });
        const sphere = new THREE.Mesh(geometry, material);
        scene.add(sphere);
        
        camera.position.z = 30;
        
        function animate() {
            requestAnimationFrame(animate);
            sphere.rotation.x += 0.01;
            sphere.rotation.y += 0.01;
            renderer.render(scene, camera);
        }
        animate();
    }
}

function setupEventListeners() {
    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Hamburger Menu
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const sideMenu = document.getElementById('sideMenu');
    const closeMenu = document.getElementById('closeMenu');
    
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', () => {
            sideMenu.classList.add('active');
        });
    }
    
    if (closeMenu) {
        closeMenu.addEventListener('click', () => {
            sideMenu.classList.remove('active');
        });
    }
    
    // Admin Hamburger Menu
    const hamburgerMenuAdmin = document.getElementById('hamburgerMenuAdmin');
    const sideMenuAdmin = document.getElementById('sideMenuAdmin');
    const closeMenuAdmin = document.getElementById('closeMenuAdmin');
    
    if (hamburgerMenuAdmin) {
        hamburgerMenuAdmin.addEventListener('click', () => {
            sideMenuAdmin.classList.add('active');
        });
    }
    
    if (closeMenuAdmin) {
        closeMenuAdmin.addEventListener('click', () => {
            sideMenuAdmin.classList.remove('active');
        });
    }
    
    // Logout Buttons
    const btnLogout = document.getElementById('btnLogout');
    const btnLogoutAdmin = document.getElementById('btnLogoutAdmin');
    
    if (btnLogout) {
        btnLogout.addEventListener('click', handleLogout);
    }
    
    if (btnLogoutAdmin) {
        btnLogoutAdmin.addEventListener('click', handleLogout);
    }
    
    // Menu Items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const page = item.getAttribute('data-page');
            showContentPage(page);
        });
    });
    
    // Back Button
    const btnBack = document.getElementById('btnBack');
    if (btnBack) {
        btnBack.addEventListener('click', () => {
            if (currentUser && currentUser.isAdmin) {
                showScreen('adminPanel');
            } else {
                showScreen('homeScreen');
            }
        });
    }
    
    // Admin Buttons
    const btnBackHome = document.getElementById('btnBackHome');
    if (btnBackHome) {
        btnBackHome.addEventListener('click', () => {
            showScreen('homeScreen');
            updateHomeScreen();
        });
    }
    
    // Edit User Modal
    const closeEditModal = document.getElementById('closeEditModal');
    const cancelEdit = document.getElementById('cancelEdit');
    const editUserForm = document.getElementById('editUserForm');
    
    if (closeEditModal) {
        closeEditModal.addEventListener('click', closeEditUserModal);
    }
    
    if (cancelEdit) {
        cancelEdit.addEventListener('click', closeEditUserModal);
    }
    
    if (editUserForm) {
        editUserForm.addEventListener('submit', handleEditUser);
    }
    
    // Search User
    const searchUser = document.getElementById('searchUser');
    if (searchUser) {
        searchUser.addEventListener('input', (e) => {
            filterUsers(e.target.value);
        });
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorMessage = document.getElementById('loginError');
    
    // Find user
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Log activity
        logActivity(user, 'login');
        
        // Add to online users
        onlineUsers.add(user.username);
        saveToStorage();
        
        // Show loading screen
        showLoadingScreen(() => {
            if (user.isAdmin) {
                showScreen('adminPanel');
                updateAdminDashboard();
            } else {
                showScreen('homeScreen');
                updateHomeScreen();
            }
        });
        
        // Clear form
        document.getElementById('loginForm').reset();
        errorMessage.textContent = '';
    } else {
        errorMessage.textContent = 'Username atau password salah!';
    }
}

function handleLogout() {
    if (currentUser) {
        // Log activity
        logActivity(currentUser, 'logout');
        
        // Remove from online users
        onlineUsers.delete(currentUser.username);
        saveToStorage();
        
        // Clear current user
        currentUser = null;
        localStorage.removeItem('currentUser');
        
        // Show loading screen
        showLoadingScreen(() => {
            showScreen('loginScreen');
        });
        
        // Close side menu
        document.getElementById('sideMenu')?.classList.remove('active');
        document.getElementById('sideMenuAdmin')?.classList.remove('active');
    }
}

function showLoadingScreen(callback) {
    const loadingScreen = document.getElementById('loadingScreen');
    const quoteElement = loadingScreen.querySelector('.motivational-quote');
    
    // Random quote
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteElement.textContent = randomQuote;
    
    showScreen('loadingScreen');
    
    setTimeout(() => {
        callback();
    }, 2500);
}

function showScreen(screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        setTimeout(() => {
            targetScreen.classList.add('active');
        }, 100);
    }
}

function updateHomeScreen() {
    if (!currentUser) return;
    
    // Update user info
    const userName = document.getElementById('userName');
    if (userName) {
        userName.textContent = currentUser.name;
    }
    
    // Update online users list
    updateOnlineUsersList();
    
    // Update every 5 seconds
    setInterval(() => {
        updateOnlineUsersList();
    }, 5000);
}

function updateOnlineUsersList() {
    const onlineList = document.getElementById('onlineList');
    if (!onlineList) return;
    
    onlineList.innerHTML = '';
    
    // Get all users with their status
    users.filter(u => !u.isAdmin).forEach(user => {
        const isOnline = onlineUsers.has(user.username);
        const lastActivity = getLastActivity(user.username);
        
        const item = document.createElement('div');
        item.className = 'online-user-item';
        item.innerHTML = `
            <div>
                <strong>${user.name}</strong>
                <div class="status">
                    <span class="status-dot ${isOnline ? 'online' : 'offline'}"></span>
                    <span>${isOnline ? 'Online' : 'Offline'}</span>
                </div>
            </div>
            <div class="time">${lastActivity}</div>
        `;
        
        onlineList.appendChild(item);
    });
}

function updateAdminDashboard() {
    if (!currentUser || !currentUser.isAdmin) return;
    
    // Update stats
    const totalUsers = users.filter(u => !u.isAdmin).length;
    const onlineCount = onlineUsers.size;
    const todayLogins = getTodayLogins();
    
    document.getElementById('totalUsers').textContent = totalUsers;
    document.getElementById('onlineCount').textContent = onlineCount;
    document.getElementById('todayLogins').textContent = todayLogins;
    
    // Update activity feed
    updateActivityFeed();
    
    // Update user status list
    updateUserStatusList();
    
    // Update user management list
    updateUserManagementList();
    
    // Update every 3 seconds
    setInterval(() => {
        document.getElementById('onlineCount').textContent = onlineUsers.size;
        updateActivityFeed();
        updateUserStatusList();
    }, 3000);
}

function updateActivityFeed() {
    const activityFeed = document.getElementById('activityFeed');
    if (!activityFeed) return;
    
    activityFeed.innerHTML = '';
    
    // Show last 20 activities
    const recentActivities = activityLog.slice(-20).reverse();
    
    recentActivities.forEach(activity => {
        const item = document.createElement('div');
        item.className = `activity-item ${activity.action}`;
        item.innerHTML = `
            <div class="activity-info">
                <div class="name">${activity.name}</div>
                <div class="action">${activity.action === 'login' ? '🟢 Login' : '🔴 Logout'}</div>
            </div>
            <div class="activity-time">${formatDateTime(activity.timestamp)}</div>
        `;
        
        activityFeed.appendChild(item);
    });
    
    if (recentActivities.length === 0) {
        activityFeed.innerHTML = '<p style="text-align: center; opacity: 0.7;">Belum ada aktivitas</p>';
    }
}

function updateUserStatusList() {
    const userStatusList = document.getElementById('userStatusList');
    if (!userStatusList) return;
    
    userStatusList.innerHTML = '';
    
    users.filter(u => !u.isAdmin).forEach(user => {
        const isOnline = onlineUsers.has(user.username);
        const lastActivity = getLastActivity(user.username);
        const loginTime = getLoginTime(user.username);
        
        const item = document.createElement('div');
        item.className = 'user-status-item';
        item.innerHTML = `
            <div class="header">
                <div class="name">${user.name}</div>
                <div class="status-badge ${isOnline ? 'online' : 'offline'}">
                    ${isOnline ? 'Online' : 'Offline'}
                </div>
            </div>
            <div class="details">
                <div>Username: ${user.username}</div>
                <div>Kelas: ${user.class}</div>
                ${isOnline ? `<div>Login: ${loginTime}</div>` : `<div>Terakhir: ${lastActivity}</div>`}
            </div>
        `;
        
        userStatusList.appendChild(item);
    });
}

function updateUserManagementList(filter = '') {
    const userManagementList = document.getElementById('userManagementList');
    if (!userManagementList) return;
    
    userManagementList.innerHTML = '';
    
    const filteredUsers = users.filter(u => {
        if (u.isAdmin) return false;
        if (!filter) return true;
        
        const searchTerm = filter.toLowerCase();
        return u.name.toLowerCase().includes(searchTerm) ||
               u.username.toLowerCase().includes(searchTerm) ||
               u.class.toLowerCase().includes(searchTerm);
    });
    
    filteredUsers.forEach(user => {
        const item = document.createElement('div');
        item.className = 'user-management-item';
        item.innerHTML = `
            <div class="user-details">
                <div class="name">${user.name}</div>
                <div class="info">Username: ${user.username} | Password: ${user.password} | Kelas: ${user.class}</div>
            </div>
            <button class="btn-edit" onclick="openEditUserModal('${user.username}')">Edit</button>
        `;
        
        userManagementList.appendChild(item);
    });
    
    if (filteredUsers.length === 0) {
        userManagementList.innerHTML = '<p style="text-align: center; opacity: 0.7;">Tidak ada user ditemukan</p>';
    }
}

function filterUsers(searchTerm) {
    updateUserManagementList(searchTerm);
}

function openEditUserModal(username) {
    const user = users.find(u => u.username === username);
    if (!user) return;
    
    document.getElementById('editUserId').value = username;
    document.getElementById('editName').value = user.name;
    document.getElementById('editUsername').value = user.username;
    document.getElementById('editPassword').value = user.password;
    document.getElementById('editClass').value = user.class;
    
    const modal = document.getElementById('editUserModal');
    modal.classList.add('active');
}

function closeEditUserModal() {
    const modal = document.getElementById('editUserModal');
    modal.classList.remove('active');
}

function handleEditUser(e) {
    e.preventDefault();
    
    const oldUsername = document.getElementById('editUserId').value;
    const newUsername = document.getElementById('editUsername').value.trim();
    const newPassword = document.getElementById('editPassword').value.trim();
    
    const userIndex = users.findIndex(u => u.username === oldUsername);
    if (userIndex !== -1) {
        users[userIndex].username = newUsername;
        users[userIndex].password = newPassword;
        
        // Update online users if username changed
        if (oldUsername !== newUsername && onlineUsers.has(oldUsername)) {
            onlineUsers.delete(oldUsername);
            onlineUsers.add(newUsername);
        }
        
        saveToStorage();
        updateUserManagementList();
        closeEditUserModal();
        
        alert('Data user berhasil diupdate!');
    }
}

function showContentPage(page) {
    const pageContent = document.getElementById('pageContent');
    if (!pageContent) return;
    
    let content = '';
    
    switch(page) {
        case 'oc':
            content = `
                <h2>🏛️ OC (Organizing Committee)</h2>
                <p class="content-text">Coming Soon</p>
            `;
            break;
            
        case 'presidium1':
            content = `
                <h2>👑 Presidium 1</h2>
                <p class="content-text">Coming Soon</p>
            `;
            break;
            
        case 'presidium2':
            content = `
                <h2>🎖️ Presidium 2</h2>
                <p class="content-text">Coming Soon</p>
            `;
            break;
            
        case 'presidium3':
            content = `
                <h2>⭐ Presidium 3</h2>
                <p class="content-text">Coming Soon</p>
            `;
            break;
            
        case 'komisiA':
            content = `
                <h2>📋 Komisi A</h2>
                <p class="content-text">Coming Soon</p>
            `;
            break;
            
        case 'komisiB':
            content = `
                <h2>📊 Komisi B</h2>
                <p class="content-text">Coming Soon</p>
            `;
            break;
            
        case 'anggota':
            const allMembers = users.filter(u => !u.isAdmin).map(u => u.name).sort();
            content = `
                <h2>👥 Anggota Keseluruhan</h2>
                <p class="content-text">Total: ${allMembers.length} Anggota</p>
                <div class="member-list">
                    ${allMembers.map(name => `<div class="member-item">${name}</div>`).join('')}
                </div>
            `;
            break;
            
        case 'tugas':
            content = `
                <h2>📁 Kumpulan Tugas</h2>
                <p class="content-text">Akses link tugas berdasarkan bidang</p>
                <div class="task-links">
                    <div class="task-link-item">
                        <h3>🟢 Bidang Hijau</h3>
                        <p>Coming Soon</p>
                    </div>
                    <div class="task-link-item">
                        <h3>🔵 Bidang Biru Tua</h3>
                        <p>Coming Soon</p>
                    </div>
                    <div class="task-link-item">
                        <h3>💙 PDD Biru Muda</h3>
                        <p>Coming Soon</p>
                    </div>
                </div>
            `;
            break;
    }
    
    pageContent.innerHTML = content;
    
    showLoadingScreen(() => {
        showScreen('contentPage');
    });
}

function logActivity(user, action) {
    const activity = {
        username: user.username,
        name: user.name,
        action: action,
        timestamp: new Date().toISOString()
    };
    
    activityLog.push(activity);
    saveToStorage();
}

function getLastActivity(username) {
    const userActivities = activityLog.filter(a => a.username === username);
    if (userActivities.length === 0) return 'Belum pernah login';
    
    const lastActivity = userActivities[userActivities.length - 1];
    return formatDateTime(lastActivity.timestamp);
}

function getLoginTime(username) {
    const userActivities = activityLog.filter(a => a.username === username && a.action === 'login');
    if (userActivities.length === 0) return '-';
    
    const lastLogin = userActivities[userActivities.length - 1];
    return formatDateTime(lastLogin.timestamp);
}

function getTodayLogins() {
    const today = new Date().toDateString();
    return activityLog.filter(a => {
        const activityDate = new Date(a.timestamp).toDateString();
        return activityDate === today && a.action === 'login';
    }).length;
}

function formatDateTime(isoString) {
    const date = new Date(isoString);
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    
    const dayName = days[date.getDay()];
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    
    return `${dayName}, ${day} ${month} ${year} ${hours}:${minutes}:${seconds}`;
}

function saveToStorage() {
    localStorage.setItem('activityLog', JSON.stringify(activityLog));
    localStorage.setItem('onlineUsers', JSON.stringify([...onlineUsers]));
}

function loadFromStorage() {
    const savedActivityLog = localStorage.getItem('activityLog');
    if (savedActivityLog) {
        activityLog = JSON.parse(savedActivityLog);
    }
    
    const savedOnlineUsers = localStorage.getItem('onlineUsers');
    if (savedOnlineUsers) {
        onlineUsers = new Set(JSON.parse(savedOnlineUsers));
    }
}

// Handle window resize
window.addEventListener('resize', () => {
    const canvases = document.querySelectorAll('canvas');
    canvases.forEach(canvas => {
        if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    });
});

// Handle page unload (logout when closing)
window.addEventListener('beforeunload', () => {
    if (currentUser) {
        logActivity(currentUser, 'logout');
        onlineUsers.delete(currentUser.username);
        saveToStorage();
    }
});
