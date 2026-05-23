// UI Components for EventHub

// Create event card HTML
function createEventCard(event) {
    const availableTickets = getAvailableTickets(event);
    const isAlmostSoldOutFlag = isAlmostSoldOut(event);
    
    return `
        <div class="event-card" onclick="showEventDetail('${event.id}')">
            <div class="event-image-container">
                <img src="${event.image}" alt="${sanitizeHTML(event.title)}" class="event-image">
                <div class="event-badges">
                    <span class="badge badge-category">${sanitizeHTML(event.category)}</span>
                    ${isAlmostSoldOutFlag ? '<span class="badge badge-sold-out">Almost Sold Out</span>' : ''}
                </div>
            </div>
            <div class="event-content">
                <h3 class="event-title">${sanitizeHTML(event.title)}</h3>
                <p class="event-description">${sanitizeHTML(truncateText(event.description, 100))}</p>
                <div class="event-info">
                    <div class="event-info-item">
                        <i class="fas fa-calendar-alt"></i>
                        <span>${formatDateShort(event.date)} at ${formatTime(event.time)}</span>
                    </div>
                    <div class="event-info-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${sanitizeHTML(event.location)}</span>
                    </div>
                    <div class="event-info-item">
                        <i class="fas fa-users"></i>
                        <span>${availableTickets} tickets available</span>
                    </div>
                </div>
                <div class="event-price">
                    <i class="fas fa-dollar-sign"></i>
                    <span>${formatPrice(event.price)}</span>
                </div>
            </div>
        </div>
    `;
}

// Create category badge HTML
function createCategoryBadge(category) {
    return `
        <a href="#" class="category-badge" onclick="filterByCategory('${category}')">
            ${sanitizeHTML(category)}
        </a>
    `;
}

// Create booking card HTML
function createBookingCard(event) {
    const authState = getAuthState();
    const availableTickets = getAvailableTickets(event);
    
    if (!authState.isAuthenticated) {
        return `
            <div class="card">
                <div class="card-header">
                    <h3>Book Tickets</h3>
                    <p>Please log in to book tickets for this event</p>
                </div>
                <div class="card-content">
                    <button class="btn btn-primary btn-full" onclick="showAuthModal()">
                        Log In to Book
                    </button>
                </div>
            </div>
        `;
    }
    
    if (availableTickets === 0) {
        return `
            <div class="card">
                <div class="card-header">
                    <h3>Sold Out</h3>
                    <p>Unfortunately, this event is sold out</p>
                </div>
            </div>
        `;
    }
    
    return `
        <div class="card">
            <div class="card-header">
                <h3>Book Tickets</h3>
                <p>Reserve your spot for this amazing event</p>
            </div>
            <div class="card-content">
                <form id="bookingForm" onsubmit="handleBooking(event, '${event.id}')">
                    <div class="form-group">
                        <label for="ticketCount">Number of Tickets</label>
                        <input type="number" id="ticketCount" min="1" max="${Math.min(availableTickets, 10)}" value="1" class="form-input" required>
                        <p class="form-help">${availableTickets} tickets available</p>
                    </div>
                    
                    <div class="booking-summary">
                        <div class="summary-row">
                            <span>Price per ticket:</span>
                            <span>${formatPrice(event.price)}</span>
                        </div>
                        <div class="summary-row">
                            <span>Quantity:</span>
                            <span id="ticketQuantity">1</span>
                        </div>
                        <hr>
                        <div class="summary-row total">
                            <span>Total:</span>
                            <span id="totalPrice">${formatPrice(event.price)}</span>
                        </div>
                    </div>
                    
                    <button type="submit" class="btn btn-primary btn-full">
                        Book <span id="bookingButtonText">1 Ticket - ${formatPrice(event.price)}</span>
                    </button>
                </form>
            </div>
        </div>
    `;
}

// Create booking item HTML for dashboard
function createBookingItem(booking) {
    return `
        <div class="booking-item card">
            <div class="card-content">
                <div class="booking-header">
                    <h4>${sanitizeHTML(booking.eventTitle)}</h4>
                    <span class="booking-date">${formatDateShort(booking.bookingDate)}</span>
                </div>
                <div class="booking-details">
                    <p><strong>Tickets:</strong> ${booking.ticketCount}</p>
                    <p><strong>Total Paid:</strong> ${formatPrice(booking.totalPrice)}</p>
                </div>
                <div class="booking-actions">
                    <button class="btn btn-outline btn-sm" onclick="showEventDetail('${booking.eventId}')">
                        View Event
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Create event item HTML for organizer dashboard
function createEventItem(event) {
    const availableTickets = getAvailableTickets(event);
    
    return `
        <div class="event-item card">
            <div class="card-content">
                <div class="event-item-grid">
                    <img src="${event.image}" alt="${sanitizeHTML(event.title)}" class="event-item-image">
                    <div class="event-item-content">
                        <div class="event-item-header">
                            <h4>${sanitizeHTML(event.title)}</h4>
                            <span class="badge badge-category">${sanitizeHTML(event.category)}</span>
                        </div>
                        <div class="event-item-info">
                            <div class="event-info-item">
                                <i class="fas fa-calendar-alt"></i>
                                <span>${formatDateShort(event.date)}</span>
                            </div>
                            <div class="event-info-item">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${sanitizeHTML(event.location)}</span>
                            </div>
                            <div class="event-info-item">
                                <i class="fas fa-users"></i>
                                <span>${event.bookedTickets}/${event.capacity} booked</span>
                            </div>
                        </div>
                        <div class="event-item-actions">
                            <button class="btn btn-outline btn-sm" onclick="showEventDetail('${event.id}')">
                                View Details
                            </button>
                            <button class="btn btn-outline btn-sm" onclick="deleteEventConfirm('${event.id}')">
                                <i class="fas fa-trash"></i> Delete
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Create active filter badge
function createActiveFilterBadge(type, value, label) {
    return `
        <span class="active-filter-badge">
            ${label}: ${value}
            <button onclick="removeFilter('${type}')" class="filter-remove">
                <i class="fas fa-times"></i>
            </button>
        </span>
    `;
}

// Update ticket count and total price in booking form
function updateBookingCalculation() {
    const ticketCountInput = document.getElementById('ticketCount');
    const ticketQuantity = document.getElementById('ticketQuantity');
    const totalPrice = document.getElementById('totalPrice');
    const bookingButtonText = document.getElementById('bookingButtonText');
    
    if (ticketCountInput && ticketQuantity && totalPrice && bookingButtonText) {
        const count = parseInt(ticketCountInput.value) || 1;
        const pricePerTicket = parseFloat(ticketCountInput.dataset.price) || 0;
        const total = count * pricePerTicket;
        
        ticketQuantity.textContent = count;
        totalPrice.textContent = formatPrice(total);
        bookingButtonText.textContent = `${count} Ticket${count > 1 ? 's' : ''} - ${formatPrice(total)}`;
    }
}

// Add event listener for ticket count changes
document.addEventListener('DOMContentLoaded', function() {
    document.addEventListener('input', function(event) {
        if (event.target && event.target.id === 'ticketCount') {
            updateBookingCalculation();
        }
    });
});

// Show empty state
function showEmptyState(container, title, message, actionText, actionCallback) {
    container.innerHTML = `
        <div class="empty-state">
            <div class="empty-state-icon">
                <i class="fas fa-calendar-alt"></i>
            </div>
            <h3 class="empty-state-title">${title}</h3>
            <p class="empty-state-message">${message}</p>
            ${actionText ? `<button class="btn btn-primary" onclick="${actionCallback}">${actionText}</button>` : ''}
        </div>
    `;
}

// Loading state
function showLoadingState(container) {
    container.innerHTML = `
        <div class="loading-state">
            <div class="spinner"></div>
            <p>Loading...</p>
        </div>
    `;
}

// Add CSS for new components
const componentCSS = `
.booking-summary {
    background: #f9fafb;
    padding: 1rem;
    border-radius: 0.375rem;
    margin: 1rem 0;
}

.summary-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
}

.summary-row.total {
    font-weight: 600;
    font-size: 1.125rem;
    color: #1f2937;
    margin-top: 0.5rem;
    padding-top: 0.5rem;
    border-top: 1px solid #e5e7eb;
}

.form-help {
    font-size: 0.75rem;
    color: #6b7280;
    margin-top: 0.25rem;
}

.booking-item,
.event-item {
    margin-bottom: 1rem;
}

.booking-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.75rem;
}

.booking-date {
    font-size: 0.875rem;
    color: #6b7280;
}

.booking-details {
    margin-bottom: 1rem;
}

.booking-details p {
    margin-bottom: 0.25rem;
    font-size: 0.875rem;
}

.booking-actions {
    display: flex;
    gap: 0.5rem;
}

.event-item-grid {
    display: grid;
    grid-template-columns: 80px 1fr;
    gap: 1rem;
    align-items: flex-start;
}

.event-item-image {
    width: 80px;
    height: 60px;
    object-fit: cover;
    border-radius: 0.375rem;
}

.event-item-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.75rem;
}

.event-item-info {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 0.5rem;
    margin-bottom: 1rem;
}

.event-item-actions {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
}

.active-filter-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #e5e7eb;
    color: #374151;
    padding: 0.25rem 0.5rem;
    border-radius: 0.25rem;
    font-size: 0.875rem;
}

.filter-remove {
    background: none;
    border: none;
    color: #6b7280;
    cursor: pointer;
    padding: 0;
    font-size: 0.75rem;
}

.filter-remove:hover {
    color: #374151;
}

.empty-state {
    text-align: center;
    padding: 3rem 1rem;
}

.empty-state-icon {
    font-size: 3rem;
    color: #9ca3af;
    margin-bottom: 1rem;
}

.empty-state-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 0.5rem;
}

.empty-state-message {
    color: #6b7280;
    margin-bottom: 1.5rem;
}

.loading-state {
    text-align: center;
    padding: 3rem 1rem;
}

.loading-state p {
    margin-top: 1rem;
    color: #6b7280;
}

@media (max-width: 576px) {
    .event-item-grid {
        grid-template-columns: 1fr;
    }
    
    .event-item-image {
        width: 100%;
        height: 120px;
    }
    
    .booking-header {
        flex-direction: column;
        gap: 0.5rem;
    }
    
    .event-item-actions {
        justify-content: center;
    }
}
`;

// Add the component CSS to the page
const componentStyle = document.createElement('style');
componentStyle.textContent = componentCSS;
document.head.appendChild(componentStyle);