// Storage utility functions for localStorage operations
const STORAGE_KEYS = {
    TENANTS: 'tenants',
    UNITS: 'units',
    PAYMENTS: 'payments',
    MAINTENANCE: 'maintenance',
};

const storage = {
    // Tenants
    getTenants: function() {
        const data = localStorage.getItem(STORAGE_KEYS.TENANTS);
        return data ? JSON.parse(data) : [];
    },
    
    saveTenants: function(tenants) {
        localStorage.setItem(STORAGE_KEYS.TENANTS, JSON.stringify(tenants));
    },

    // Units
    getUnits: function() {
        const data = localStorage.getItem(STORAGE_KEYS.UNITS);
        return data ? JSON.parse(data) : [];
    },
    
    saveUnits: function(units) {
        localStorage.setItem(STORAGE_KEYS.UNITS, JSON.stringify(units));
    },

    // Payments
    getPayments: function() {
        const data = localStorage.getItem(STORAGE_KEYS.PAYMENTS);
        return data ? JSON.parse(data) : [];
    },
    
    savePayments: function(payments) {
        localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));
    },

    // Maintenance
    getMaintenance: function() {
        const data = localStorage.getItem(STORAGE_KEYS.MAINTENANCE);
        return data ? JSON.parse(data) : [];
    },
    
    saveMaintenance: function(maintenance) {
        localStorage.setItem(STORAGE_KEYS.MAINTENANCE, JSON.stringify(maintenance));
    },

    // Initialize with sample data
    initializeSampleData: function() {
        if (!localStorage.getItem(STORAGE_KEYS.TENANTS)) {
            const sampleTenants = [
                {
                    id: "1",
                    name: "John Doe",
                    contact: "+1-555-0123",
                    email: "john.doe@email.com",
                    unit: "A-101",
                    leaseStart: "2025-01-01",
                    leaseEnd: "2025-12-31",
                    status: "Active",
                },
                {
                    id: "2",
                    name: "Jane Smith",
                    contact: "+1-555-0456",
                    email: "jane.smith@email.com",
                    unit: "B-202",
                    leaseStart: "2025-02-01",
                    leaseEnd: "2026-01-31",
                    status: "Active",
                },
                {
                    id: "3",
                    name: "Mike Johnson",
                    contact: "+1-555-0789",
                    email: "mike.johnson@email.com",
                    unit: "C-303",
                    leaseStart: "2024-12-01",
                    leaseEnd: "2025-11-30",
                    status: "Inactive",
                }
            ];
            storage.saveTenants(sampleTenants);
        }

        if (!localStorage.getItem(STORAGE_KEYS.UNITS)) {
            const sampleUnits = [
                { id: "1", unitNo: "A-101", type: "1BHK", rent: 1200, status: "Occupied", tenantId: "1" },
                { id: "2", unitNo: "A-102", type: "1BHK", rent: 1200, status: "Vacant" },
                { id: "3", unitNo: "B-201", type: "2BHK", rent: 1800, status: "Vacant" },
                { id: "4", unitNo: "B-202", type: "2BHK", rent: 1800, status: "Occupied", tenantId: "2" },
                { id: "5", unitNo: "C-301", type: "3BHK", rent: 2500, status: "Vacant" },
                { id: "6", unitNo: "C-302", type: "3BHK", rent: 2500, status: "Vacant" },
                { id: "7", unitNo: "C-303", type: "3BHK", rent: 2500, status: "Occupied", tenantId: "3" }
            ];
            storage.saveUnits(sampleUnits);
        }

        if (!localStorage.getItem(STORAGE_KEYS.PAYMENTS)) {
            const samplePayments = [
                {
                    id: "1",
                    tenantId: "1",
                    tenantName: "John Doe",
                    amount: 1200,
                    dueDate: "2025-01-01",
                    paidOn: "2025-01-01",
                    status: "Paid",
                },
                {
                    id: "2",
                    tenantId: "2",
                    tenantName: "Jane Smith",
                    amount: 1800,
                    dueDate: "2024-12-01",
                    status: "Overdue",
                },
                {
                    id: "3",
                    tenantId: "1",
                    tenantName: "John Doe",
                    amount: 1200,
                    dueDate: "2025-02-01",
                    status: "Pending",
                },
                {
                    id: "4",
                    tenantId: "3",
                    tenantName: "Mike Johnson",
                    amount: 2500,
                    dueDate: "2024-12-01",
                    paidOn: "2024-12-05",
                    status: "Paid",
                }
            ];
            storage.savePayments(samplePayments);
        }

        if (!localStorage.getItem(STORAGE_KEYS.MAINTENANCE)) {
            const sampleMaintenance = [
                {
                    id: "1",
                    tenantId: "1",
                    tenantName: "John Doe",
                    unitNo: "A-101",
                    description: "Kitchen sink is leaking water continuously",
                    category: "Plumbing",
                    priority: "Medium",
                    status: "Pending",
                    submittedOn: "2025-01-15",
                },
                {
                    id: "2",
                    tenantId: "2",
                    tenantName: "Jane Smith",
                    unitNo: "B-202",
                    description: "AC not cooling properly, needs inspection",
                    category: "HVAC",
                    priority: "High",
                    status: "In Progress",
                    submittedOn: "2025-01-10",
                },
                {
                    id: "3",
                    tenantId: "3",
                    tenantName: "Mike Johnson",
                    unitNo: "C-303",
                    description: "Light fixture in living room not working",
                    category: "Electrical",
                    priority: "Low",
                    status: "Resolved",
                    submittedOn: "2025-01-05",
                    resolvedOn: "2025-01-12"
                }
            ];
            storage.saveMaintenance(sampleMaintenance);
        }
    }
};