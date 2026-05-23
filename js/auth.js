// Authentication Management

const AUTH_STORAGE_KEY = 'eventHub_auth';

// Get current authentication state
function getAuthState() {
    try {
        const stored = localStorage.getItem(AUTH_STORAGE_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (error) {
        console.error('Error parsing auth state:', error);
    }
    return { user: null, isAuthenticated: false };
}

// Set authentication state
function setAuthState(authState) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authState));
}

// Login function
function login(email, password) {
    const user = getUserByEmail(email);
    if (user && password === 'password') { // Simple mock password
        const authState = { user, isAuthenticated: true };
        setAuthState(authState);
        return user;
    }
    return null;
}

// Register function
function register(name, email, password, role) {
    // Check if user already exists
    const existingUser = getUserByEmail(email);
    if (existingUser) {
        return null; // User already exists
    }

    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        role
    };

    // Add to users
    addUser(newUser);
    
    const authState = { user: newUser, isAuthenticated: true };
    setAuthState(authState);
    return newUser;
}

// Logout function
function logout() {
    const authState = { user: null, isAuthenticated: false };
    setAuthState(authState);
    updateUIForAuth();
    showPage('home');
}

// Check if user is authenticated
function isAuthenticated() {
    const authState = getAuthState();
    return authState.isAuthenticated;
}

// Get current user
function getCurrentUser() {
    const authState = getAuthState();
    return authState.user;
}

// Update UI based on authentication state
function updateUIForAuth() {
    const authState = getAuthState();
    const authBtn = document.getElementById('authBtn');
    const userDropdown = document.getElementById('userDropdown');
    const dashboardLink = document.getElementById('dashboardLink');
    const createEventBtn = document.getElementById('createEventBtn');
    const userInitial = document.getElementById('userInitial');

    if (authState.isAuthenticated && authState.user) {
        // User is logged in
        authBtn.style.display = 'none';
        userDropdown.style.display = 'block';
        dashboardLink.style.display = 'block';
        
        // Set user initial
        if (userInitial) {
            userInitial.textContent = authState.user.name.charAt(0).toUpperCase();
        }
        
        // Show create event button for organizers
        if (authState.user.role === 'organizer' && createEventBtn) {
            createEventBtn.style.display = 'flex';
        }
        
        // Update dashboard user name
        const dashboardUserName = document.getElementById('dashboardUserName');
        if (dashboardUserName) {
            dashboardUserName.textContent = authState.user.name;
        }
        
        // Show events tab for organizers
        const eventsTabBtn = document.getElementById('eventsTabBtn');
        if (eventsTabBtn && authState.user.role === 'organizer') {
            eventsTabBtn.style.display = 'block';
        }
    } else {
        // User is not logged in
        authBtn.style.display = 'block';
        userDropdown.style.display = 'none';
        dashboardLink.style.display = 'none';
        
        if (createEventBtn) {
            createEventBtn.style.display = 'none';
        }
        
        const eventsTabBtn = document.getElementById('eventsTabBtn');
        if (eventsTabBtn) {
            eventsTabBtn.style.display = 'none';
        }
    }
}

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = login(email, password);
    if (user) {
        showToast('Login successful!', 'success');
        hideAuthModal();
        updateUIForAuth();
        showPage('dashboard');
    } else {
        showToast('Invalid email or password', 'error');
    }
}

// Handle register form submission
function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    const role = document.getElementById('registerRole').value;
    
    if (password !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
    }
    
    const user = register(name, email, password, role);
    if (user) {
        showToast('Registration successful!', 'success');
        hideAuthModal();
        updateUIForAuth();
        showPage('dashboard');
    } else {
        showToast('User already exists with this email', 'error');
    }
}

// Toggle user dropdown
function toggleDropdown() {
    const dropdownMenu = document.getElementById('dropdownMenu');
    dropdownMenu.classList.toggle('show');
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const userDropdown = document.getElementById('userDropdown');
    const dropdownMenu = document.getElementById('dropdownMenu');
    
    if (userDropdown && !userDropdown.contains(event.target)) {
        dropdownMenu.classList.remove('show');
    }
});

// Initialize authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    updateUIForAuth();
    
    // Add event listeners for auth forms
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
});