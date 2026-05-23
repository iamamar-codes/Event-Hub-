// Main Application Logic for EventHub

// Global state
let currentPage = 'home';
let currentFilters = {
    search: '',
    category: 'all',
    price: 'all',
    sort: 'date'
};
let currentEvent = null;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize data and auth
    initializeData();
    updateUIForAuth();
    
    // Load home page
    showPage('home');
    
    // Setup event listeners
    setupEventListeners();
    
    // Update stats
    updateStats();
}

function setupEventListeners() {
    // Search inputs
    const homeSearchInput = document.getElementById('homeSearchInput');
    const eventSearchInput = document.getElementById('eventSearchInput');
    
    if (homeSearchInput) {
        homeSearchInput.addEventListener('input', debounce(handleHomeSearch, 300));
    }
    
    if (eventSearchInput) {
        eventSearchInput.addEventListener('input', debounce(handleEventSearch, 300));
    }
    
    // Filter inputs
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', handleFilterChange);
    }
    
    if (priceFilter) {
        priceFilter.addEventListener('change', handleFilterChange);
    }
    
    if (sortFilter) {
        sortFilter.addEventListener('change', handleFilterChange);
    }
    
    // Create event form
    const createEventForm = document.getElementById('createEventForm');
    if (createEventForm) {
        createEventForm.addEventListener('submit', handleCreateEvent);
    }
    
    // Create event button
    const createEventBtn = document.getElementById('createEventBtn');
    if (createEventBtn) {
        createEventBtn.addEventListener('click', showCreateEventForm);
    }
}

// Page navigation
function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show selected page
    const targetPage = document.getElementById(pageName + 'Page');
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageName;
        
        // Update navigation
        updateNavigation(pageName);
        
        // Load page content
        loadPageContent(pageName);
    }
}

function updateNavigation(pageName) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Find and activate current nav link
    navLinks.forEach(link => {
        const href = link.getAttribute('onclick');
        if (href && href.includes(pageName)) {
            link.classList.add('active');
        }
    });
}

function loadPageContent(pageName) {
    switch (pageName) {
        case 'home':
            loadHomePage();
            break;
        case 'events':
            loadEventsPage();
            break;
        case 'dashboard':
            loadDashboardPage();
            break;
        case 'createEvent':
            loadCreateEventPage();
            break;
    }
}

// Home page
function loadHomePage() {
    loadFeaturedEvents();
    loadCategories();
    updateStats();
}

function loadFeaturedEvents() {
    const events = getEvents();
    const featuredEvents = events.slice(0, 6);
    const container = document.getElementById('featuredEventsGrid');
    
    if (featuredEvents.length > 0) {
        container.innerHTML = featuredEvents.map(event => createEventCard(event)).join('');
    } else {
        showEmptyState(container, 'No Events Available', 'Check back later for upcoming events.', 'Create Event', 'showCreateEventForm()');
    }
}

function loadCategories() {
    const events = getEvents();
    const eventCategories = [...new Set(events.map(event => event.category))];
    const container = document.getElementById('categoriesGrid');
    
    container.innerHTML = eventCategories.map(category => createCategoryBadge(category)).join('');
}

function updateStats() {
    const events = getEvents();
    const totalEvents = events.length;
    const totalCapacity = events.reduce((sum, event) => sum + event.capacity, 0);
    const totalCategories = new Set(events.map(event => event.category)).size;
    
    const totalEventsEl = document.getElementById('totalEvents');
    const totalCapacityEl = document.getElementById('totalCapacity');
    const totalCategoriesEl = document.getElementById('totalCategories');
    
    if (totalEventsEl) totalEventsEl.textContent = formatNumber(totalEvents);
    if (totalCapacityEl) totalCapacityEl.textContent = formatNumber(totalCapacity);
    if (totalCategoriesEl) totalCategoriesEl.textContent = formatNumber(totalCategories);
}

// Events page
function loadEventsPage() {
    loadAllEvents();
    loadCategoryFilter();
}

function loadAllEvents() {
    const events = getEvents();
    const filteredEvents = filterAndSortEvents(events);
    const container = document.getElementById('allEventsGrid');
    const resultsCount = document.getElementById('resultsCount');
    
    if (filteredEvents.length > 0) {
        container.innerHTML = filteredEvents.map(event => createEventCard(event)).join('');
    } else {
        showEmptyState(container, 'No Events Found', 'Try adjusting your filters or search terms.', 'Clear Filters', 'clearFilters()');
    }
    
    if (resultsCount) {
        resultsCount.textContent = `Showing ${filteredEvents.length} of ${events.length} events`;
    }
    
    updateActiveFilters();
}

function loadCategoryFilter() {
    const events = getEvents();
    const eventCategories = [...new Set(events.map(event => event.category))];
    const categoryFilter = document.getElementById('categoryFilter');
    
    if (categoryFilter) {
        // Clear existing options except "All Categories"
        categoryFilter.innerHTML = '<option value="all">All Categories</option>';
        
        // Add category options
        eventCategories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            categoryFilter.appendChild(option);
        });
    }
}

function filterAndSortEvents(events) {
    let filtered = filterEvents(events, currentFilters);
    return sortEvents(filtered, currentFilters.sort);
}

// Search handlers
function handleHomeSearch(event) {
    const searchTerm = event.target.value;
    if (searchTerm.trim()) {
        currentFilters.search = searchTerm;
        showPage('events');
    }
}

function handleEventSearch(event) {
    currentFilters.search = event.target.value;
    loadAllEvents();
}

// Filter handlers
function handleFilterChange(event) {
    const filterType = event.target.id.replace('Filter', '');
    currentFilters[filterType] = event.target.value;
    loadAllEvents();
}

function clearFilters() {
    currentFilters = {
        search: '',
        category: 'all',
        price: 'all',
        sort: 'date'
    };
    
    // Reset form inputs
    const eventSearchInput = document.getElementById('eventSearchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    if (eventSearchInput) eventSearchInput.value = '';
    if (categoryFilter) categoryFilter.value = 'all';
    if (priceFilter) priceFilter.value = 'all';
    if (sortFilter) sortFilter.value = 'date';
    
    loadAllEvents();
}

function filterByCategory(category) {
    currentFilters.category = category;
    showPage('events');
}

function updateActiveFilters() {
    const container = document.getElementById('activeFilters');
    if (!container) return;
    
    const activeFilters = [];
    
    if (currentFilters.search) {
        activeFilters.push(createActiveFilterBadge('search', currentFilters.search, 'Search'));
    }
    
    if (currentFilters.category !== 'all') {
        activeFilters.push(createActiveFilterBadge('category', currentFilters.category, 'Category'));
    }
    
    if (currentFilters.price !== 'all') {
        const priceLabels = {
            'free': 'Free',
            'under-50': 'Under ₹5k',
            '50-100': '₹5k - ₹10k',
            '100-200': '₹10k - ₹20k',
            'over-200': 'Over ₹20k'
        };
        activeFilters.push(createActiveFilterBadge('price', priceLabels[currentFilters.price], 'Price'));
    }
    
    if (currentFilters.sort !== 'date') {
        const sortLabels = {
            'price-low': 'Price: Low to High',
            'price-high': 'Price: High to Low',
            'popularity': 'Most Popular',
            'availability': 'Most Available'
        };
        activeFilters.push(createActiveFilterBadge('sort', sortLabels[currentFilters.sort], 'Sort'));
    }
    
    container.innerHTML = activeFilters.join('');
    container.style.display = activeFilters.length > 0 ? 'flex' : 'none';
}

function removeFilter(type) {
    switch (type) {
        case 'search':
            currentFilters.search = '';
            const eventSearchInput = document.getElementById('eventSearchInput');
            if (eventSearchInput) eventSearchInput.value = '';
            break;
        case 'category':
            currentFilters.category = 'all';
            const categoryFilter = document.getElementById('categoryFilter');
            if (categoryFilter) categoryFilter.value = 'all';
            break;
        case 'price':
            currentFilters.price = 'all';
            const priceFilter = document.getElementById('priceFilter');
            if (priceFilter) priceFilter.value = 'all';
            break;
        case 'sort':
            currentFilters.sort = 'date';
            const sortFilter = document.getElementById('sortFilter');
            if (sortFilter) sortFilter.value = 'date';
            break;
    }
    
    loadAllEvents();
}

// Event detail
function showEventDetail(eventId) {
    const event = getEventById(eventId);
    if (!event) {
        showToast('Event not found', 'error');
        return;
    }
    
    currentEvent = event;
    populateEventDetail(event);
    showPage('eventDetail');
}

function populateEventDetail(event) {
    // Update event details
    document.getElementById('eventDetailImage').src = event.image;
    document.getElementById('eventDetailImage').alt = event.title;
    document.getElementById('eventDetailTitle').textContent = event.title;
    document.getElementById('eventDetailDescription').textContent = event.description;
    document.getElementById('eventDetailDate').textContent = formatDate(event.date);
    document.getElementById('eventDetailTime').textContent = `at ${formatTime(event.time)}`;
    document.getElementById('eventDetailLocation').textContent = event.location;
    document.getElementById('eventDetailCapacity').textContent = `${getAvailableTickets(event)} of ${event.capacity} tickets available`;
    document.getElementById('eventDetailOrganizer').textContent = `Organized by ${event.organizerName}`;
    document.getElementById('eventDetailPrice').textContent = formatPrice(event.price);
    
    // Update badges
    const badgesContainer = document.getElementById('eventDetailBadges');
    const badges = [`<span class="badge badge-category">${event.category}</span>`];
    
    if (isAlmostSoldOut(event)) {
        badges.push('<span class="badge badge-sold-out">Almost Sold Out</span>');
    }
    
    badgesContainer.innerHTML = badges.join('');
    
    // Update booking card
    const bookingCard = document.getElementById('bookingCard');
    bookingCard.innerHTML = createBookingCard(event);
    
    // Add price to ticket input for calculation
    const ticketCountInput = document.getElementById('ticketCount');
    if (ticketCountInput) {
        ticketCountInput.dataset.price = event.price;
        ticketCountInput.addEventListener('input', updateBookingCalculation);
    }
}

// Booking
function handleBooking(event, eventId) {
    event.preventDefault();
    
    const authState = getAuthState();
    if (!authState.isAuthenticated) {
        showToast('Please log in to book tickets', 'error');
        return;
    }
    
    const ticketCount = parseInt(document.getElementById('ticketCount').value);
    const eventData = getEventById(eventId);
    const availableTickets = getAvailableTickets(eventData);
    
    if (ticketCount > availableTickets) {
        showToast('Not enough tickets available', 'error');
        return;
    }
    
    // Create booking
    const booking = {
        id: generateId(),
        eventId: eventId,
        userId: authState.user.id,
        ticketCount: ticketCount,
        totalPrice: ticketCount * eventData.price,
        bookingDate: new Date().toISOString().split('T')[0],
        eventTitle: eventData.title
    };
    
    // Save booking
    addBooking(booking);
    
    // Update event booked tickets
    const updatedEvent = {
        ...eventData,
        bookedTickets: eventData.bookedTickets + ticketCount
    };
    updateEvent(eventId, updatedEvent);
    
    showToast(`Successfully booked ${ticketCount} ticket(s)!`, 'success');
    
    // Refresh event detail
    showEventDetail(eventId);
}

// Dashboard
function loadDashboardPage() {
    const authState = getAuthState();
    if (!authState.isAuthenticated) {
        showPage('home');
        showToast('Please log in to access dashboard', 'error');
        return;
    }
    
    loadUserBookings();
    
    if (authState.user.role === 'organizer') {
        loadUserEvents();
    }
}

function loadUserBookings() {
    const authState = getAuthState();
    const bookings = getBookings().filter(booking => booking.userId === authState.user.id);
    const container = document.getElementById('bookingsContent');
    
    if (bookings.length > 0) {
        container.innerHTML = bookings.map(booking => createBookingItem(booking)).join('');
    } else {
        showEmptyState(container, 'No bookings yet', 'Start exploring events and make your first booking!', 'Browse Events', 'showPage("events")');
    }
}

function loadUserEvents() {
    const authState = getAuthState();
    const events = getEvents().filter(event => event.organizerId === authState.user.id);
    const container = document.getElementById('eventsContent');
    
    if (events.length > 0) {
        container.innerHTML = events.map(event => createEventItem(event)).join('');
    } else {
        showEmptyState(container, 'No events created yet', 'Start creating amazing events for your community!', 'Create Your First Event', 'showCreateEventForm()');
    }
}

function showDashboardTab(tabName) {
    // Update tab buttons
    const tabBtns = document.querySelectorAll('.dashboard-tabs .tab-btn');
    tabBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Update tab content
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.classList.remove('active'));
    
    const targetTab = document.getElementById(tabName + 'Tab');
    if (targetTab) {
        targetTab.classList.add('active');
    }
}

// Create event
function showCreateEventForm() {
    const authState = getAuthState();
    if (!authState.isAuthenticated) {
        showToast('Please log in to create events', 'error');
        showAuthModal();
        return;
    }
    
    if (authState.user.role !== 'organizer') {
        showToast('Only organizers can create events', 'error');
        return;
    }
    
    showPage('createEvent');
}

function loadCreateEventPage() {
    const authState = getAuthState();
    if (!authState.isAuthenticated || authState.user.role !== 'organizer') {
        showPage('home');
        return;
    }
}

function handleCreateEvent(event) {
    event.preventDefault();
    
    const authState = getAuthState();
    if (!authState.isAuthenticated || authState.user.role !== 'organizer') {
        showToast('Only organizers can create events', 'error');
        return;
    }
    
    const formData = new FormData(event.target);
    const eventData = {
        title: formData.get('title'),
        description: formData.get('description'),
        date: formData.get('date'),
        time: formData.get('time'),
        location: formData.get('location'),
        category: formData.get('category'),
        price: parseFloat(formData.get('price')),
        capacity: parseInt(formData.get('capacity'))
    };
    
    // Validate form
    const errors = validateEventForm(eventData);
    if (errors.length > 0) {
        showToast(errors[0], 'error');
        return;
    }
    
    // Create event
    const newEvent = {
        id: generateId(),
        ...eventData,
        bookedTickets: 0,
        organizerId: authState.user.id,
        organizerName: authState.user.name,
        image: sampleImages[Math.floor(Math.random() * sampleImages.length)]
    };
    
    addEvent(newEvent);
    showToast('Event created successfully!', 'success');
    showEventDetail(newEvent.id);
}

function deleteEventConfirm(eventId) {
    if (confirm('Are you sure you want to delete this event?')) {
        deleteEvent(eventId);
        showToast('Event deleted successfully', 'success');
        loadUserEvents();
    }
}

// Auth modal
function showAuthModal(tab = 'login', role = 'user') {
    const modal = document.getElementById('authModal');
    modal.classList.add('show');
    
    showAuthTab(tab);
    
    if (role && role !== 'user') {
        const registerRole = document.getElementById('registerRole');
        if (registerRole) {
            registerRole.value = role;
        }
    }
}

function hideAuthModal() {
    const modal = document.getElementById('authModal');
    modal.classList.remove('show');
    
    // Reset forms
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) loginForm.reset();
    if (registerForm) registerForm.reset();
}

function showAuthTab(tabName) {
    // Update tab buttons
    const tabBtns = document.querySelectorAll('.modal-tabs .tab-btn');
    tabBtns.forEach(btn => btn.classList.remove('active'));
    
    const targetBtn = Array.from(tabBtns).find(btn => 
        btn.getAttribute('onclick').includes(tabName)
    );
    if (targetBtn) {
        targetBtn.classList.add('active');
    }
    
    // Update tab content
    const authTabs = document.querySelectorAll('.auth-tab');
    authTabs.forEach(tab => tab.classList.remove('active'));
    
    const targetTab = document.getElementById(tabName + 'Tab');
    if (targetTab) {
        targetTab.classList.add('active');
    }
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('authModal');
    if (event.target === modal) {
        hideAuthModal();
    }
});

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});
