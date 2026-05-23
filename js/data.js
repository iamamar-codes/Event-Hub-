// Mock Data for EventHub Application

const mockUsers = [
    {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'user'
    },
    {
        id: '2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'organizer'
    },
    {
        id: '3',
        name: 'Mike Johnson',
        email: 'mike@example.com',
        role: 'organizer'
    }
];

const mockEvents = [
    {
        id: '1',
        title: 'Tech Conference 2024',
        description: 'Join us for the biggest tech conference of the year featuring industry leaders, innovative workshops, and networking opportunities.',
        date: '2024-12-15',
        time: '09:00',
        location: 'San Francisco Convention Center',
        price: 299,
        capacity: 500,
        bookedTickets: 245,
        organizerId: '2',
        organizerName: 'Jane Smith',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop',
        category: 'Technology'
    },
    {
        id: '2',
        title: 'Music Festival Summer Vibes',
        description: 'Experience an unforgettable weekend of music with top artists from around the world in a beautiful outdoor setting.',
        date: '2024-07-20',
        time: '16:00',
        location: 'Central Park, New York',
        price: 150,
        capacity: 2000,
        bookedTickets: 1456,
        organizerId: '3',
        organizerName: 'Mike Johnson',
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop',
        category: 'Music'
    },
    {
        id: '3',
        title: 'Business Leadership Summit',
        description: 'Learn from successful entrepreneurs and business leaders in this intensive one-day summit focused on leadership and growth strategies.',
        date: '2024-11-08',
        time: '08:30',
        location: 'Chicago Business Center',
        price: 199,
        capacity: 300,
        bookedTickets: 89,
        organizerId: '2',
        organizerName: 'Jane Smith',
        image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=400&fit=crop',
        category: 'Business'
    },
    {
        id: '4',
        title: 'Art & Design Workshop',
        description: 'Hands-on workshop for artists and designers to explore new techniques and connect with fellow creatives.',
        date: '2024-10-25',
        time: '10:00',
        location: 'Los Angeles Art Studio',
        price: 75,
        capacity: 50,
        bookedTickets: 32,
        organizerId: '3',
        organizerName: 'Mike Johnson',
        image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=400&fit=crop',
        category: 'Art'
    },
    {
        id: '5',
        title: 'Food & Wine Tasting',
        description: 'Discover exquisite wines paired with gourmet cuisine prepared by renowned chefs in an elegant setting.',
        date: '2024-09-30',
        time: '19:00',
        location: 'Napa Valley Vineyard',
        price: 125,
        capacity: 100,
        bookedTickets: 67,
        organizerId: '2',
        organizerName: 'Jane Smith',
        image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&h=400&fit=crop',
        category: 'Food & Drink'
    },
    {
        id: '6',
        title: 'Fitness Bootcamp Weekend',
        description: 'Transform your fitness routine with this intensive weekend bootcamp featuring expert trainers and nutrition guidance.',
        date: '2024-08-12',
        time: '07:00',
        location: 'Miami Beach Fitness Center',
        price: 89,
        capacity: 80,
        bookedTickets: 45,
        organizerId: '3',
        organizerName: 'Mike Johnson',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop',
        category: 'Health & Fitness'
    }
];

const mockBookings = [
    {
        id: '1',
        eventId: '1',
        userId: '1',
        ticketCount: 2,
        totalPrice: 598,
        bookingDate: '2024-01-15',
        eventTitle: 'Tech Conference 2024'
    }
];

// Sample images for new events
const sampleImages = [
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop'
];

// Categories
const categories = [
    'Technology',
    'Music',
    'Business',
    'Art',
    'Food & Drink',
    'Health & Fitness',
    'Education',
    'Sports',
    'Entertainment',
    'Other'
];

// Initialize data in localStorage if not exists
function initializeData() {
    if (!localStorage.getItem('eventHub_events')) {
        localStorage.setItem('eventHub_events', JSON.stringify(mockEvents));
    }
    if (!localStorage.getItem('eventHub_users')) {
        localStorage.setItem('eventHub_users', JSON.stringify(mockUsers));
    }
    if (!localStorage.getItem('eventHub_bookings')) {
        localStorage.setItem('eventHub_bookings', JSON.stringify(mockBookings));
    }
}

// Data access functions
function getEvents() {
    return JSON.parse(localStorage.getItem('eventHub_events') || '[]');
}

function setEvents(events) {
    localStorage.setItem('eventHub_events', JSON.stringify(events));
}

function getUsers() {
    return JSON.parse(localStorage.getItem('eventHub_users') || '[]');
}

function setUsers(users) {
    localStorage.setItem('eventHub_users', JSON.stringify(users));
}

function getBookings() {
    return JSON.parse(localStorage.getItem('eventHub_bookings') || '[]');
}

function setBookings(bookings) {
    localStorage.setItem('eventHub_bookings', JSON.stringify(bookings));
}

function getEventById(id) {
    const events = getEvents();
    return events.find(event => event.id === id);
}

function getUserById(id) {
    const users = getUsers();
    return users.find(user => user.id === id);
}

function getUserByEmail(email) {
    const users = getUsers();
    return users.find(user => user.email === email);
}

function addEvent(event) {
    const events = getEvents();
    events.push(event);
    setEvents(events);
}

function updateEvent(id, updatedEvent) {
    const events = getEvents();
    const index = events.findIndex(event => event.id === id);
    if (index !== -1) {
        events[index] = { ...events[index], ...updatedEvent };
        setEvents(events);
        return true;
    }
    return false;
}

function deleteEvent(id) {
    const events = getEvents();
    const filteredEvents = events.filter(event => event.id !== id);
    setEvents(filteredEvents);
}

function addBooking(booking) {
    const bookings = getBookings();
    bookings.push(booking);
    setBookings(bookings);
}

function addUser(user) {
    const users = getUsers();
    users.push(user);
    setUsers(users);
}

// Initialize data when script loads
initializeData();