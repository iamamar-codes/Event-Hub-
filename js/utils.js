// Utility Functions for EventHub

// Date formatting
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function formatDateShort(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Time formatting
function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
}

// Number formatting
function formatNumber(num) {
    return num.toLocaleString();
}

// Price formatting
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

// Generate unique ID
function generateId() {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Show toast notification
function showToast(message, type = 'info', duration = 5000) {
    const toastContainer = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    
    toast.innerHTML = `
        <i class="${icons[type]} toast-icon"></i>
        <div class="toast-content">
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="removeToast(this)">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    toastContainer.appendChild(toast);
    
    // Auto remove after duration
    setTimeout(() => {
        removeToast(toast.querySelector('.toast-close'));
    }, duration);
}

// Remove toast notification
function removeToast(button) {
    const toast = button.closest('.toast');
    toast.style.animation = 'fadeOut 0.3s ease-out';
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 300);
}

// Validate email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate form data
function validateEventForm(formData) {
    const errors = [];
    
    if (!formData.title || formData.title.trim().length < 3) {
        errors.push('Title must be at least 3 characters long');
    }
    
    if (!formData.description || formData.description.trim().length < 10) {
        errors.push('Description must be at least 10 characters long');
    }
    
    if (!formData.date) {
        errors.push('Date is required');
    } else {
        const eventDate = new Date(formData.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (eventDate < today) {
            errors.push('Event date cannot be in the past');
        }
    }
    
    if (!formData.time) {
        errors.push('Time is required');
    }
    
    if (!formData.location || formData.location.trim().length < 3) {
        errors.push('Location must be at least 3 characters long');
    }
    
    if (!formData.category) {
        errors.push('Category is required');
    }
    
    if (formData.price < 0) {
        errors.push('Price cannot be negative');
    }
    
    if (!formData.capacity || formData.capacity < 1) {
        errors.push('Capacity must be at least 1');
    }
    
    return errors;
}

// Sanitize HTML to prevent XSS
function sanitizeHTML(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
}

// Truncate text
function truncateText(text, maxLength) {
    if (text.length <= maxLength) {
        return text;
    }
    return text.substr(0, maxLength) + '...';
}

// Check if event is almost sold out
function isAlmostSoldOut(event) {
    const availableTickets = event.capacity - event.bookedTickets;
    return availableTickets <= event.capacity * 0.1;
}

// Get available tickets
function getAvailableTickets(event) {
    return event.capacity - event.bookedTickets;
}

// Sort events
function sortEvents(events, sortBy) {
    const sortedEvents = [...events];
    
    switch (sortBy) {
        case 'date':
            return sortedEvents.sort((a, b) => new Date(a.date) - new Date(b.date));
        case 'price-low':
            return sortedEvents.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sortedEvents.sort((a, b) => b.price - a.price);
        case 'popularity':
            return sortedEvents.sort((a, b) => b.bookedTickets - a.bookedTickets);
        case 'availability':
            return sortedEvents.sort((a, b) => getAvailableTickets(b) - getAvailableTickets(a));
        default:
            return sortedEvents;
    }
}

// Filter events
function filterEvents(events, filters) {
    let filteredEvents = [...events];
    
    // Search filter
    if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        filteredEvents = filteredEvents.filter(event =>
            event.title.toLowerCase().includes(searchTerm) ||
            event.description.toLowerCase().includes(searchTerm) ||
            event.location.toLowerCase().includes(searchTerm) ||
            event.organizerName.toLowerCase().includes(searchTerm) ||
            event.category.toLowerCase().includes(searchTerm)
        );
    }
    
    // Category filter
    if (filters.category && filters.category !== 'all') {
        filteredEvents = filteredEvents.filter(event => event.category === filters.category);
    }
    
    // Price filter
    if (filters.price && filters.price !== 'all') {
        switch (filters.price) {
            case 'free':
                filteredEvents = filteredEvents.filter(event => event.price === 0);
                break;
            case 'under-50':
                filteredEvents = filteredEvents.filter(event => event.price > 0 && event.price < 50);
                break;
            case '50-100':
                filteredEvents = filteredEvents.filter(event => event.price >= 50 && event.price <= 100);
                break;
            case '100-200':
                filteredEvents = filteredEvents.filter(event => event.price > 100 && event.price <= 200);
                break;
            case 'over-200':
                filteredEvents = filteredEvents.filter(event => event.price > 200);
                break;
        }
    }
    
    return filteredEvents;
}

// Download source code
function downloadSource() {
    // Create a simple text file with instructions
    const instructions = `
EventHub - HTML/CSS/JS Version

This is a vanilla HTML, CSS, and JavaScript version of the EventHub application.

Files included:
- index.html (Main HTML file)
- css/styles.css (Main styles)
- css/components.css (Component styles)
- css/responsive.css (Responsive styles)
- js/data.js (Data management)
- js/auth.js (Authentication)
- js/utils.js (Utility functions)
- js/components.js (UI components)
- js/app.js (Main application logic)

To run:
1. Extract all files to a folder
2. Open index.html in a web browser
3. No server required - runs entirely in the browser

Features:
- Event browsing and search
- User authentication (demo accounts)
- Event booking system
- Event creation for organizers
- Responsive design
- Local storage for data persistence

Demo Accounts:
- User: john@example.com / password
- Organizer: jane@example.com / password

Built with vanilla HTML, CSS, and JavaScript.
No frameworks or build tools required.
    `;
    
    const blob = new Blob([instructions], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'EventHub-Instructions.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Instructions downloaded! This is a demo - in a real app, you would download the complete source code.', 'info');
}

// Add CSS animation for fade out
const fadeOutCSS = `
@keyframes fadeOut {
    from { opacity: 1; transform: translateY(0); }
    to { opacity: 0; transform: translateY(-20px); }
}
`;

// Add the CSS to the page
const style = document.createElement('style');
style.textContent = fadeOutCSS;
document.head.appendChild(style);