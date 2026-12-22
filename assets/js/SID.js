// ==================== STORAGE KEYS ====================
const STORAGE_KEYS = {
  USERS: 'swasth_users',
  APPOINTMENTS: 'swasth_appointments',
  CURRENT_USER: 'swasth_current_user',
  PROFILES: 'swasth_profiles'
};

// ==================== HELPER FUNCTIONS ====================
function generateId(prefix = 'SID') {
  return `${prefix}${Math.floor(Math.random() * 1000000)}`;
}

function showAlert(containerId, message, type = 'error') {
  const container = document.getElementById(containerId);
  if (!container) return;
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert ${type}`;
  alertDiv.innerText = message;
  container.prepend(alertDiv);
  setTimeout(() => alertDiv.remove(), 3500);
}

function getUsers() {
  const users = localStorage.getItem(STORAGE_KEYS.USERS);
  return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function getProfiles() {
  const profiles = localStorage.getItem(STORAGE_KEYS.PROFILES);
  return profiles ? JSON.parse(profiles) : {};
}

function saveProfile(swasthId, profileData) {
  const profiles = getProfiles();
  profiles[swasthId] = { ...profiles[swasthId], ...profileData };
  localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
}

function getProfile(swasthId) {
  const profiles = getProfiles();
  return profiles[swasthId] || {};
}

function getAppointments() {
  const appointments = localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
  return appointments ? JSON.parse(appointments) : [];
}

function saveAppointments(appointments) {
  localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));
}

function getCurrentUser() {
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return user ? JSON.parse(user) : null;
}

function setCurrentUser(user) {
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
}

function logout() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  window.location.href = (window.location.pathname.includes('/pages/') ? '../' : '') + 'index.html';
}

function updateActiveNav(currentPage) {
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPage)) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ==================== TOGGLE MENU ====================
function toggleMenu() {
  const menu = document.getElementById("navMenu");
  const hamburger = document.getElementById("hamburger");
  if (menu && hamburger) {
    menu.classList.toggle("show");
    hamburger.classList.toggle("open");
  }
}

// ==================== REGISTRATION LOGIC ====================
function showForm(role) {
  const userForm = document.getElementById("userForm");
  const doctorForm = document.getElementById("doctorForm");
  const btnUser = document.getElementById("btnUser");
  const btnDoctor = document.getElementById("btnDoctor");

  if (!userForm || !doctorForm) return;

  userForm.style.display = role === "user" ? "block" : "none";
  doctorForm.style.display = role === "doctor" ? "block" : "none";
  
  if (btnUser) btnUser.classList.toggle("active", role === "user");
  if (btnDoctor) btnDoctor.classList.toggle("active", role === "doctor");
}

function handleUserRegistration(event) {
  event.preventDefault();
  const aadhaar = document.getElementById('aadhaar_user')?.value.trim();
  const swidInput = document.getElementById('swid_user')?.value.trim();
  const password = document.getElementById('password_user')?.value;
  const confirmPwd = document.getElementById('password2_user')?.value;

  if (!aadhaar || aadhaar.length !== 12 || isNaN(aadhaar)) {
    showAlert('regAlert', 'Please enter a valid 12-digit Aadhaar number', 'error');
    return;
  }
  if (!password || password !== confirmPwd) {
    showAlert('regAlert', 'Passwords do not match', 'error');
    return;
  }
  if (password.length < 4) {
    showAlert('regAlert', 'Password must be at least 4 characters', 'error');
    return;
  }

  const users = getUsers();
  const swasthId = swidInput || generateId('SID');
  
  if (users.find(u => u.swasthId === swasthId || u.aadhaar === aadhaar)) {
    showAlert('regAlert', 'User with same Aadhaar or Swasth ID already exists', 'error');
    return;
  }

  const newUser = {
    swasthId: swasthId,
    aadhaar: aadhaar,
    password: password,
    role: 'user',
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  saveUsers(users);
  saveProfile(swasthId, { fullName: '', email: '', phone: '', gender: 'Male', bloodGroup: '', address: '', allergies: '', chronic: '' });
  
  showAlert('regAlert', 'Registration successful! Redirecting to login...', 'success');
  setTimeout(() => {
    window.location.href = (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'loginpage.html';
  }, 1500);
}

function handleDoctorRegistration(event) {
  event.preventDefault();
  const aadhaar = document.getElementById('aadhaar_doctor')?.value.trim();
  const swidInput = document.getElementById('swid_doctor')?.value.trim();
  const medReg = document.getElementById('registration')?.value.trim();
  const specialization = document.getElementById('specialization')?.value.trim();
  const password = document.getElementById('password_doctor')?.value;
  const confirmPwd = document.getElementById('password2_doctor')?.value;

  if (!aadhaar || aadhaar.length !== 12 || isNaN(aadhaar)) {
    showAlert('regAlert', 'Please enter a valid 12-digit Aadhaar number', 'error');
    return;
  }
  if (!medReg || !specialization) {
    showAlert('regAlert', 'Medical Registration and Specialization are required', 'error');
    return;
  }
  if (!password || password !== confirmPwd) {
    showAlert('regAlert', 'Passwords do not match', 'error');
    return;
  }

  const users = getUsers();
  const swasthId = swidInput || generateId('SIDDOC');
  
  if (users.find(u => u.swasthId === swasthId || u.aadhaar === aadhaar)) {
    showAlert('regAlert', 'Doctor with same Aadhaar or Swasth ID already exists', 'error');
    return;
  }

  const newDoctor = {
    swasthId: swasthId,
    aadhaar: aadhaar,
    medicalReg: medReg,
    specialization: specialization,
    password: password,
    role: 'doctor',
    createdAt: new Date().toISOString()
  };
  
  users.push(newDoctor);
  saveUsers(users);
  saveProfile(swasthId, { fullName: '', email: '', phone: '', gender: 'Male', bloodGroup: '', address: '', allergies: '', chronic: '', specialization: specialization });
  
  showAlert('regAlert', 'Doctor registration successful! Redirecting to login...', 'success');
  setTimeout(() => {
    window.location.href = (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'loginpage.html';
  }, 1500);
}

// ==================== LOGIN LOGIC ====================
function handleLogin(event) {
  event.preventDefault();
  const identifier = document.getElementById('swid')?.value.trim();
  const password = document.getElementById('password')?.value;

  if (!identifier || !password) {
    showAlert('loginAlert', 'Please enter both Swasth ID/Aadhaar and Password', 'error');
    return;
  }

  const users = getUsers();
  const user = users.find(u => u.swasthId === identifier || u.aadhaar === identifier);
  
  if (!user || user.password !== password) {
    showAlert('loginAlert', 'Invalid credentials. Please try again.', 'error');
    return;
  }

  setCurrentUser({ swasthId: user.swasthId, role: user.role });
  showAlert('loginAlert', 'Login successful! Redirecting...', 'success');
  setTimeout(() => {
    window.location.href = (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'profilepage.html';
  }, 1000);
}

// ==================== PROFILE LOGIC ====================
function loadProfileData() {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    window.location.href = (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'loginpage.html';
    return;
  }

  const profile = getProfile(currentUser.swasthId);
  const users = getUsers();
  const userMeta = users.find(u => u.swasthId === currentUser.swasthId);
  
  const swasthIdField = document.getElementById('swasthId');
  const fullNameField = document.getElementById('fullName');
  const emailField = document.getElementById('email');
  const phoneField = document.getElementById('phone');
  const genderField = document.getElementById('gender');
  const bloodGroupField = document.getElementById('bloodGroup');
  const addressField = document.getElementById('address');
  const allergiesField = document.getElementById('allergies');
  const chronicField = document.getElementById('chronic');
  
  if (swasthIdField) swasthIdField.value = currentUser.swasthId;
  if (fullNameField) fullNameField.value = profile.fullName || '';
  if (emailField) emailField.value = profile.email || '';
  if (phoneField) phoneField.value = profile.phone || '';
  if (genderField) genderField.value = profile.gender || 'Male';
  if (bloodGroupField) bloodGroupField.value = profile.bloodGroup || '';
  if (addressField) addressField.value = profile.address || '';
  if (allergiesField) allergiesField.value = profile.allergies || '';
  if (chronicField) chronicField.value = profile.chronic || '';
  
  if (userMeta?.role === 'doctor') {
    const specField = document.getElementById('specializationDisplay');
    if (specField) specField.value = userMeta.specialization || '';
  }
}

function handleProfileUpdate(event) {
  event.preventDefault();
  const currentUser = getCurrentUser();
  if (!currentUser) return;

  const updatedProfile = {
    fullName: document.getElementById('fullName')?.value || '',
    email: document.getElementById('email')?.value || '',
    phone: document.getElementById('phone')?.value || '',
    gender: document.getElementById('gender')?.value || 'Male',
    bloodGroup: document.getElementById('bloodGroup')?.value || '',
    address: document.getElementById('address')?.value || '',
    allergies: document.getElementById('allergies')?.value || '',
    chronic: document.getElementById('chronic')?.value || ''
  };
  
  saveProfile(currentUser.swasthId, updatedProfile);
  showAlert('profileAlert', 'Profile updated successfully!', 'success');
}

// ==================== APPOINTMENT LOGIC ====================
function loadAppointments() {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    window.location.href = (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'loginpage.html';
    return;
  }
  
  let appointments = getAppointments().filter(apt => apt.userId === currentUser.swasthId);
  renderAppointmentTable(appointments);
}

function renderAppointmentTable(appointments) {
  const tbody = document.getElementById('appointmentsTableBody');
  if (!tbody) return;
  
  if (appointments.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">No appointments found</td></tr>';
    return;
  }
  
  tbody.innerHTML = appointments.map(apt => `
    <tr>
      <td>${escapeHtml(apt.doctorName)}</td>
      <td>${apt.date} at ${apt.time}</td>
      <td><span class="status ${apt.status}">${apt.status}</span></td>
      <td>${apt.status === 'pending' || apt.status === 'confirmed' ? `<button class="cancel-btn" data-id="${apt.id}">Cancel</button>` : '—'}</td>
    </tr>
  `).join('');
  
  document.querySelectorAll('.cancel-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = btn.getAttribute('data-id');
      let allApts = getAppointments();
      allApts = allApts.filter(a => a.id !== id);
      saveAppointments(allApts);
      loadAppointments();
    });
  });
}

function filterAppointments(status) {
  const currentUser = getCurrentUser();
  if (!currentUser) return;
  
  let appointments = getAppointments().filter(apt => apt.userId === currentUser.swasthId);
  if (status !== 'All') {
    appointments = appointments.filter(apt => apt.status === status);
  }
  renderAppointmentTable(appointments);
}

function handleBookAppointment(event) {
  event.preventDefault();
  const currentUser = getCurrentUser();
  if (!currentUser) {
    alert('Please login first');
    window.location.href = (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'loginpage.html';
    return;
  }
  
  const patientName = document.getElementById('patientName')?.value;
  const doctorName = document.getElementById('doctorSelect')?.value;
  const date = document.getElementById('aptDate')?.value;
  const time = document.getElementById('aptTime')?.value;
  const reason = document.getElementById('reason')?.value;
  
  if (!patientName || !doctorName || !date || !time) {
    showAlert('aptAlert', 'Please fill all required fields', 'error');
    return;
  }
  
  const newAppointment = {
    id: Date.now().toString(),
    userId: currentUser.swasthId,
    patientName: patientName,
    doctorName: doctorName,
    date: date,
    time: time,
    reason: reason,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  
  const allAppointments = getAppointments();
  allAppointments.push(newAppointment);
  saveAppointments(allAppointments);
  
  showAlert('aptAlert', 'Appointment booked successfully!', 'success');
  setTimeout(() => {
    loadAppointments();
    document.getElementById('bookAppointmentForm')?.reset();
  }, 1500);
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>]/g, function(m) {
    if (m === '&') return '&amp;';
    if (m === '<') return '&lt;';
    if (m === '>') return '&gt;';
    return m;
  });
}

// ==================== PAGE INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", () => {
  // Close mobile menu when clicking a link
  const links = document.querySelectorAll("#navMenu a");
  const menu = document.getElementById("navMenu");
  const hamburger = document.getElementById("hamburger");

  links.forEach((link) => {
    link.addEventListener("click", () => {
      if (menu) menu.classList.remove("show");
      if (hamburger) hamburger.classList.remove("open");
    });
  });

  // Auto-show user form on registration page
  if (document.getElementById("btnUser")) {
    showForm("user");
    const userForm = document.getElementById('userForm');
    const doctorForm = document.getElementById('doctorForm');
    if (userForm) userForm.addEventListener('submit', handleUserRegistration);
    if (doctorForm) doctorForm.addEventListener('submit', handleDoctorRegistration);
  }

  // Login page handler
  const loginForm = document.getElementById('loginFormElement');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  // Profile page handler
  const profileForm = document.getElementById('profileFormElement');
  if (profileForm) {
    loadProfileData();
    profileForm.addEventListener('submit', handleProfileUpdate);
  }
  
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }

  // Appointments page handler
  const bookForm = document.getElementById('bookAppointmentForm');
  if (bookForm) {
    loadAppointments();
    bookForm.addEventListener('submit', handleBookAppointment);
    
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active-filter'));
        btn.classList.add('active-filter');
        filterAppointments(btn.getAttribute('data-filter'));
      });
    });
  }
});