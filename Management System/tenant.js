// Tenant management functionality
let currentTenants = [];
let filteredTenants = [];
let editingTenantId = null;
let deleteConfirmId = null;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize sample data and load tenants
    storage.initializeSampleData();
    loadTenants();
    
    // Set up event listeners
    setupEventListeners();
});

function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', handleFilter);
    }
    
    // Form submission
    const tenantForm = document.getElementById('tenant-form');
    if (tenantForm) {
        tenantForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Modal close on outside click
    const modal = document.getElementById('tenant-modal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeTenantModal();
            }
        });
    }
    
    const confirmModal = document.getElementById('confirm-modal');
    if (confirmModal) {
        confirmModal.addEventListener('click', function(e) {
            if (e.target === confirmModal) {
                closeConfirmModal();
            }
        });
    }
}

// Load tenants from storage and display
function loadTenants() {
    currentTenants = storage.getTenants();
    filteredTenants = [...currentTenants];
    displayTenants();
    updateTenantCount();
}

// Display tenants in table
function displayTenants() {
    const tbody = document.getElementById('tenants-tbody');
    if (!tbody) return;
    
    if (filteredTenants.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-muted" style="text-align: center; color: #64748b; padding: 2rem;">
                    No tenants found matching your criteria.
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = filteredTenants.map(tenant => `
        <tr>
            <td style="font-weight: 600;">${escapeHtml(tenant.name)}</td>
            <td>
                <div style="display: flex; align-items: center; gap: 0.25rem; color: #64748b;">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    ${escapeHtml(tenant.contact)}
                </div>
            </td>
            <td>
                <div style="display: flex; align-items: center; gap: 0.25rem; color: #64748b;">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    ${escapeHtml(tenant.email)}
                </div>
            </td>
            <td style="font-weight: 600;">${escapeHtml(tenant.unit)}</td>
            <td style="color: #64748b;">
                ${formatDate(tenant.leaseStart)} to ${formatDate(tenant.leaseEnd)}
            </td>
            <td>
                <span class="badge badge-${tenant.status === 'Active' ? 'success' : 'secondary'}">
                    ${tenant.status}
                </span>
            </td>
            <td style="text-align: right;">
                <div style="display: flex; justify-content: flex-end; gap: 0.5rem;">
                    <button 
                        class="btn btn-sm btn-outline" 
                        onclick="editTenant('${tenant.id}')"
                        style="border-color: #3b82f6; color: #3b82f6;"
                    >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                        </svg>
                    </button>
                    <button 
                        class="btn btn-sm btn-outline" 
                        onclick="deleteTenant('${tenant.id}')"
                        style="border-color: #ef4444; color: #ef4444;"
                    >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3 6h18"/>
                            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Search functionality
function handleSearch() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const statusFilter = document.getElementById('status-filter').value;
    
    filteredTenants = currentTenants.filter(tenant => {
        const matchesSearch = 
            tenant.name.toLowerCase().includes(searchTerm) ||
            tenant.email.toLowerCase().includes(searchTerm) ||
            tenant.unit.toLowerCase().includes(searchTerm);
        
        const matchesStatus = statusFilter === 'all' || tenant.status === statusFilter;
        
        return matchesSearch && matchesStatus;
    });
    
    displayTenants();
    updateTenantCount();
}

// Filter functionality
function handleFilter() {
    handleSearch(); // Reuse search logic
}

// Update tenant count display
function updateTenantCount() {
    const countElement = document.getElementById('tenant-count');
    if (countElement) {
        countElement.textContent = filteredTenants.length;
    }
}

// Open tenant modal for adding
function openTenantModal() {
    editingTenantId = null;
    document.getElementById('modal-title').textContent = 'Add New Tenant';
    clearForm();
    document.getElementById('tenant-modal').classList.add('active');
}

// Open tenant modal for editing
function editTenant(id) {
    const tenant = currentTenants.find(t => t.id === id);
    if (!tenant) return;
    
    editingTenantId = id;
    document.getElementById('modal-title').textContent = 'Edit Tenant';
    populateForm(tenant);
    document.getElementById('tenant-modal').classList.add('active');
}

// Close tenant modal
function closeTenantModal() {
    document.getElementById('tenant-modal').classList.remove('active');
    clearForm();
    editingTenantId = null;
}

// Delete tenant
function deleteTenant(id) {
    const tenant = currentTenants.find(t => t.id === id);
    if (!tenant) return;
    
    deleteConfirmId = id;
    document.getElementById('confirm-modal').classList.add('active');
}

// Confirm delete
function confirmDelete() {
    if (!deleteConfirmId) return;
    
    const tenant = currentTenants.find(t => t.id === deleteConfirmId);
    currentTenants = currentTenants.filter(t => t.id !== deleteConfirmId);
    storage.saveTenants(currentTenants);
    
    // Update filtered list
    filteredTenants = filteredTenants.filter(t => t.id !== deleteConfirmId);
    
    displayTenants();
    updateTenantCount();
    closeConfirmModal();
    
    showToast('Tenant Removed', `${tenant?.name} has been removed from the system.`, 'error');
}

// Close confirmation modal
function closeConfirmModal() {
    document.getElementById('confirm-modal').classList.remove('active');
    deleteConfirmId = null;
}

// Form handling
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('tenant-name').value.trim(),
        contact: document.getElementById('tenant-contact').value.trim(),
        email: document.getElementById('tenant-email').value.trim(),
        unit: document.getElementById('tenant-unit').value.trim(),
        leaseStart: document.getElementById('lease-start').value,
        leaseEnd: document.getElementById('lease-end').value,
        status: document.getElementById('tenant-status').value
    };
    
    // Validate form
    if (!validateForm(formData)) {
        return;
    }
    
    // Save tenant
    if (editingTenantId) {
        // Update existing tenant
        const tenantIndex = currentTenants.findIndex(t => t.id === editingTenantId);
        if (tenantIndex !== -1) {
            currentTenants[tenantIndex] = { ...formData, id: editingTenantId };
            showToast('Tenant Updated', `${formData.name}'s information has been successfully updated.`);
        }
    } else {
        // Add new tenant
        const newTenant = {
            ...formData,
            id: Date.now().toString()
        };
        currentTenants.push(newTenant);
        showToast('Tenant Added', `${formData.name} has been successfully added to unit ${formData.unit}.`);
    }
    
    // Save to localStorage
    storage.saveTenants(currentTenants);
    
    // Refresh display
    loadTenants();
    closeTenantModal();
}

// Form validation
function validateForm(data) {
    const errors = [];
    
    if (!data.name) errors.push('Name is required');
    if (!data.contact) errors.push('Contact is required');
    if (!data.email) errors.push('Email is required');
    if (!data.unit) errors.push('Unit is required');
    if (!data.leaseStart) errors.push('Lease start date is required');
    if (!data.leaseEnd) errors.push('Lease end date is required');
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (data.email && !emailRegex.test(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    // Date validation
    if (data.leaseStart && data.leaseEnd && new Date(data.leaseStart) >= new Date(data.leaseEnd)) {
        errors.push('Lease end date must be after lease start date');
    }
    
    // Check for duplicate unit (only for new tenants or when unit is changed)
    const existingTenant = currentTenants.find(t => 
        t.unit.toLowerCase() === data.unit.toLowerCase() && 
        t.id !== editingTenantId &&
        t.status === 'Active'
    );
    if (existingTenant && data.status === 'Active') {
        errors.push('This unit is already occupied by an active tenant');
    }
    
    if (errors.length > 0) {
        showToast('Validation Error', errors.join(', '), 'error');
        return false;
    }
    
    return true;
}

// Populate form with tenant data
function populateForm(tenant) {
    document.getElementById('tenant-name').value = tenant.name;
    document.getElementById('tenant-contact').value = tenant.contact;
    document.getElementById('tenant-email').value = tenant.email;
    document.getElementById('tenant-unit').value = tenant.unit;
    document.getElementById('lease-start').value = tenant.leaseStart;
    document.getElementById('lease-end').value = tenant.leaseEnd;
    document.getElementById('tenant-status').value = tenant.status;
}

// Clear form
function clearForm() {
    document.getElementById('tenant-form').reset();
}

// Utility functions
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Toast notification system (reused from script.js)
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