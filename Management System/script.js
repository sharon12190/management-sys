// Main application script for dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize sample data
    storage.initializeSampleData();
    
    // Load dashboard statistics
    loadDashboardStats();
    loadRecentActivity();
});

// Toast notification system
function showToast(title, message, type = 'success') {
    const toastContainer = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    toast.innerHTML = `
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
    `;
    
    toastContainer.appendChild(toast);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 4000);
}

// Load and display dashboard statistics
function loadDashboardStats() {
    const tenants = storage.getTenants();
    const units = storage.getUnits();
    const payments = storage.getPayments();
    const maintenance = storage.getMaintenance();
    
    // Calculate statistics
    const totalTenants = tenants.length;
    const activeTenants = tenants.filter(t => t.status === 'Active').length;
    const totalUnits = units.length;
    const occupiedUnits = units.filter(u => u.status === 'Occupied').length;
    const occupancyPercentage = totalUnits > 0 ? Math.round((occupiedUnits / totalUnits) * 100) : 0;
    
    const pendingPayments = payments.filter(p => p.status === 'Pending' || p.status === 'Overdue');
    const totalRentDue = pendingPayments.reduce((sum, p) => sum + p.amount, 0);
    const pendingMaintenance = maintenance.filter(m => m.status === 'Pending').length;
    
    // Update DOM elements
    updateElement('total-tenants', totalTenants);
    updateElement('active-tenants', activeTenants);
    updateElement('occupancy-ratio', `${occupiedUnits}/${totalUnits}`);
    updateElement('occupancy-percentage', occupancyPercentage);
    updateElement('total-rent-due', `$${totalRentDue.toLocaleString()}`);
    updateElement('pending-payments', pendingPayments.length);
    updateElement('pending-maintenance', pendingMaintenance);
}

// Load recent activity sections
function loadRecentActivity() {
    loadRecentPayments();
    loadRecentMaintenance();
}

// Load recent payments
function loadRecentPayments() {
    const payments = storage.getPayments();
    const recentPayments = payments.slice(0, 3);
    const container = document.getElementById('recent-payments');
    
    if (!container) return;
    
    if (recentPayments.length === 0) {
        container.innerHTML = '<p class="text-muted">No payment records found.</p>';
        return;
    }
    
    container.innerHTML = recentPayments.map(payment => `
        <div class="activity-item">
            <div class="activity-info">
                <h4>${payment.tenantName}</h4>
                <p>$${payment.amount}</p>
            </div>
            <span class="badge badge-${getPaymentStatusClass(payment.status)}">
                ${payment.status}
            </span>
        </div>
    `).join('');
}

// Load recent maintenance requests
function loadRecentMaintenance() {
    const maintenance = storage.getMaintenance();
    const recentMaintenance = maintenance.slice(0, 3);
    const container = document.getElementById('recent-maintenance');
    
    if (!container) return;
    
    if (recentMaintenance.length === 0) {
        container.innerHTML = '<p class="text-muted">No maintenance requests found.</p>';
        return;
    }
    
    container.innerHTML = recentMaintenance.map(request => `
        <div class="activity-item">
            <div class="activity-info">
                <h4>${request.unitNo}</h4>
                <p>${request.description.substring(0, 30)}...</p>
            </div>
            <span class="badge badge-${getMaintenanceStatusClass(request.status)}">
                ${request.status}
            </span>
        </div>
    `).join('');
}

// Helper functions
function updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

function getPaymentStatusClass(status) {
    switch (status) {
        case 'Paid': return 'success';
        case 'Overdue': return 'danger';
        case 'Pending': return 'warning';
        default: return 'secondary';
    }
}

function getMaintenanceStatusClass(status) {
    switch (status) {
        case 'Resolved': return 'success';
        case 'In Progress': return 'warning';
        case 'Pending': return 'secondary';
        default: return 'secondary';
    }
}

// Utility function to format dates
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Navigation helpers for single page feel
function navigateTo(page) {
    window.location.href = page;
}