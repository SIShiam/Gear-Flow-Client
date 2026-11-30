const rawApiUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');
const API_BASE_URL = rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl}/api`;
// Helper for authenticated fetch headers
const getAuthHeaders = () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('gearflow_token') : null;
    return {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
};
// Fallback demo equipment in case backend is offline or loading
export const fallbackEquipment = [
    {
        _id: 'eq-1',
        name: 'Caterpillar 320 Hydraulic Excavator',
        description: 'Industry-standard 22-ton excavator equipped with advanced electro-hydraulic system, Cat Grade 2D assist, and heavy-duty bucket. Ideal for earthmoving, trenching, and demolition projects.',
        category: 'Construction Equipment',
        rentalPrice: 650,
        rentalType: 'Daily',
        location: 'Austin, TX',
        availableQuantity: 3,
        condition: 'Excellent',
        brand: 'Caterpillar',
        model: 'CAT 320 Next Gen',
        image: 'https://images.unsplash.com/photo-1579847188804-ecba0e2ea330?auto=format&fit=crop&w=1000&q=80',
        terms: 'Certified operator required. Insurance certificate must be filed prior to delivery.',
        status: 'Approved',
        featured: true,
        ownerId: 'owner-1',
        ownerName: 'Marcus Vance',
        ownerEmail: 'owner@gearflow.com',
        ownerPhone: '+1 (555) 349-8812',
        ownerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        createdAt: new Date().toISOString(),
    },
    {
        _id: 'eq-2',
        name: 'Sony FX6 Cinema Camera Full Production Package',
        description: 'Full-frame cinema line 4K camera with 15+ stops dynamic range, high frame rates up to 120fps 4K, electronic ND filter, dual base ISO (800/12800). Comes with 24-70mm G-Master II lens, matte box, and wireless video transmitter.',
        category: 'Photography Equipment',
        rentalPrice: 220,
        rentalType: 'Daily',
        location: 'Los Angeles, CA',
        availableQuantity: 4,
        condition: 'Brand New',
        brand: 'Sony',
        model: 'ILME-FX6VK',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80',
        terms: 'Strict zero-water exposure policy. Equipment must be kept in Pelican hard case during transit.',
        status: 'Approved',
        featured: true,
        ownerId: 'owner-1',
        ownerName: 'Marcus Vance',
        ownerEmail: 'owner@gearflow.com',
        ownerPhone: '+1 (555) 349-8812',
        ownerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        createdAt: new Date().toISOString(),
    },
    {
        _id: 'eq-3',
        name: 'John Deere 5100M Heavy Utility Tractor',
        description: 'Reliable 100 HP agricultural powerhouse with PowrReverser transmission, 4WD capability, standard front loader, and category 2 three-point hitch. Designed for tilling, mowing, and heavy bale transport.',
        category: 'Agriculture Equipment',
        rentalPrice: 380,
        rentalType: 'Daily',
        location: 'Denver, CO',
        availableQuantity: 2,
        condition: 'Excellent',
        brand: 'John Deere',
        model: '5100M Series',
        image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1000&q=80',
        terms: 'Fuel must be topped to full upon return. Clean exterior of excessive mud or debris.',
        status: 'Approved',
        featured: true,
        ownerId: 'owner-1',
        ownerName: 'Marcus Vance',
        ownerEmail: 'owner@gearflow.com',
        ownerPhone: '+1 (555) 349-8812',
        ownerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        createdAt: new Date().toISOString(),
    },
    {
        _id: 'eq-4',
        name: 'Bobcat T770 Compact Track Loader',
        description: 'High-lift path track loader built for tough digging, loading, and backfilling. Features powerful auxiliary hydraulics, pressurized sound-insulated cab, and rugged rubber tracks.',
        category: 'Construction Equipment',
        rentalPrice: 310,
        rentalType: 'Daily',
        location: 'Chicago, IL',
        availableQuantity: 5,
        condition: 'Excellent',
        brand: 'Bobcat',
        model: 'T770 M-Series',
        image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1000&q=80',
        terms: 'Daily maintenance check required for grease points.',
        status: 'Approved',
        featured: true,
        ownerId: 'owner-1',
        ownerName: 'Marcus Vance',
        ownerEmail: 'owner@gearflow.com',
        ownerPhone: '+1 (555) 349-8812',
        ownerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        createdAt: new Date().toISOString(),
    },
    {
        _id: 'eq-5',
        name: 'Ford F-250 Super Duty PowerStroke Flatbed',
        description: '6.7L V8 Turbo Diesel heavy-duty hauling truck with 18,000 lbs towing capacity, gooseneck hitch readiness, 4x4 drivetrain, and integrated trailer brake controller.',
        category: 'Vehicles & Transportation',
        rentalPrice: 195,
        rentalType: 'Daily',
        location: 'Dallas, TX',
        availableQuantity: 3,
        condition: 'Like New',
        brand: 'Ford',
        model: 'F-250 Super Duty',
        image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80',
        terms: 'Valid commercial driver license or verified driver record required. 150 daily miles included.',
        status: 'Approved',
        featured: true,
        ownerId: 'owner-1',
        ownerName: 'Marcus Vance',
        ownerEmail: 'owner@gearflow.com',
        ownerPhone: '+1 (555) 349-8812',
        ownerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        createdAt: new Date().toISOString(),
    },
    {
        _id: 'eq-6',
        name: 'Generac Pro-Grade 50kVA Mobile Diesel Generator',
        description: 'Whisper-quiet trailer-mounted industrial generator capable of delivering continuous 3-phase and single-phase clean power. Built-in 100-gallon double-wall fuel tank ensures 24-hour run time.',
        category: 'Event Equipment',
        rentalPrice: 420,
        rentalType: 'Daily',
        location: 'Phoenix, AZ',
        availableQuantity: 4,
        condition: 'Brand New',
        brand: 'Generac',
        model: 'MDG50DF4',
        image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
        terms: 'Ultra-low sulfur diesel fuel only. Must be grounded by qualified electrician on-site.',
        status: 'Approved',
        featured: true,
        ownerId: 'owner-1',
        ownerName: 'Marcus Vance',
        ownerEmail: 'owner@gearflow.com',
        ownerPhone: '+1 (555) 349-8812',
        ownerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        createdAt: new Date().toISOString(),
    },
    {
        _id: 'eq-7',
        name: 'DJI Matrice 300 RTK Industrial Drone with Thermal Camera',
        description: 'Commercial drone flagship platform with 55-minute flight time, IP45 weather rating, omnidirectional obstacle avoidance, and Zenmuse H20T hybrid quad-sensor payload.',
        category: 'Electronics',
        rentalPrice: 490,
        rentalType: 'Daily',
        location: 'San Francisco, CA',
        availableQuantity: 2,
        condition: 'Brand New',
        brand: 'DJI Enterprise',
        model: 'Matrice 300 RTK',
        image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1000&q=80',
        terms: 'FAA Part 107 commercial remote pilot license verification mandatory before release.',
        status: 'Approved',
        featured: false,
        ownerId: 'owner-1',
        ownerName: 'Marcus Vance',
        ownerEmail: 'owner@gearflow.com',
        ownerPhone: '+1 (555) 349-8812',
        ownerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        createdAt: new Date().toISOString(),
    },
    {
        _id: 'eq-8',
        name: 'Professional Concert Stage Aluminum Truss Rigging Kit',
        description: 'Complete 30x20 ft heavy-duty box truss structure with corner blocks, safety steel cables, 4 manual chain hoists, and mounting hardware for lighting and audio arrays.',
        category: 'Event Equipment',
        rentalPrice: 550,
        rentalType: 'Weekly',
        location: 'Miami, FL',
        availableQuantity: 2,
        condition: 'Excellent',
        brand: 'Global Truss',
        model: 'F34 Square Truss',
        image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=80',
        terms: 'Professional rigging team must oversee installation. Indoor/outdoor wind rating specs apply.',
        status: 'Approved',
        featured: false,
        ownerId: 'owner-1',
        ownerName: 'Marcus Vance',
        ownerEmail: 'owner@gearflow.com',
        ownerPhone: '+1 (555) 349-8812',
        ownerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        createdAt: new Date().toISOString(),
    },
    {
        _id: 'eq-9',
        name: 'Soundcraft Vi1000 Digital 96-Channel Audio Mixing Console',
        description: 'Compact format digital live sound console featuring 96 channels to mix, 24 mono/stereo mix buses, Vistonics II touch screens, Dante integration, and Lexicon multi-effects engines.',
        category: 'Electronics',
        rentalPrice: 320,
        rentalType: 'Daily',
        location: 'Nashville, TN',
        availableQuantity: 3,
        condition: 'Like New',
        brand: 'Soundcraft',
        model: 'Vi1000',
        image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=80',
        terms: 'Flight case included. Clean power supply required.',
        status: 'Approved',
        featured: false,
        ownerId: 'owner-1',
        ownerName: 'Marcus Vance',
        ownerEmail: 'owner@gearflow.com',
        ownerPhone: '+1 (555) 349-8812',
        ownerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        createdAt: new Date().toISOString(),
    },
];
export const fallbackReviews = [
    {
        _id: 'rev-1',
        customerName: 'Marcus Aurelius Sterling',
        customerRole: 'Senior Superintendent, Turner Construction',
        customerPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
        rating: 5,
        comment: 'GearFlow changed how our commercial job sites mobilize. We rented two 22-ton excavators within 20 minutes, delivery was pinpoint accurate, and equipment was in pristine factory condition.',
        featured: true,
    },
    {
        _id: 'rev-2',
        customerName: 'Elena Rostova',
        customerRole: 'Commercial Director & Cinematographer, Redline Media',
        customerPhoto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
        rating: 5,
        comment: 'The Sony FX6 cinema package rental was seamless. The gear came impeccably packed in Pelican cases with all accessories ready to shoot. Stripe checkout was ultra fast and invoices were auto-generated.',
        featured: true,
    },
    {
        _id: 'rev-3',
        customerName: 'David K. Henderson',
        customerRole: 'Operations Director, SunValley Agriculture Holdings',
        customerPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
        rating: 5,
        comment: 'During peak seasonal harvest, equipment downtime is catastrophic. Being able to secure John Deere utility tractors with flexible weekly terms saved our crop schedule entirely. Top-tier platform!',
        featured: true,
    },
    {
        _id: 'rev-4',
        customerName: 'Samantha Wu',
        customerRole: 'Lead Festival Producer, Horizon Music Events',
        customerPhoto: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
        rating: 5,
        comment: 'Rented 50kVA diesel silent generators and full aluminum stage trussing. Verified owner communication was crystal clear, and the transparent pricing with no hidden fees gave our finance team total peace of mind.',
        featured: true,
    },
];
// API Service Methods
export const api = {
    // Equipment endpoints
    getFeaturedEquipment: async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/equipment/featured`, { cache: 'no-store' });
            if (!res.ok)
                throw new Error('Failed to fetch featured equipment');
            const data = await res.json();
            return data.data && data.data.length > 0 ? data.data : fallbackEquipment.slice(0, 6);
        }
        catch {
            return fallbackEquipment.slice(0, 6);
        }
    },
    getAllEquipment: async (params = {}) => {
        try {
            const queryString = new URLSearchParams(params).toString();
            const res = await fetch(`${API_BASE_URL}/equipment?${queryString}`, { cache: 'no-store' });
            if (!res.ok)
                throw new Error('Failed to fetch equipment');
            const data = await res.json();
            return {
                data: data.data || fallbackEquipment,
                total: data.total || fallbackEquipment.length,
                totalPages: data.totalPages || 1,
                page: data.page || 1,
            };
        }
        catch {
            // Local filter fallback
            let filtered = [...fallbackEquipment];
            if (params.search) {
                const q = params.search.toLowerCase();
                filtered = filtered.filter((i) => i.name.toLowerCase().includes(q) || i.location.toLowerCase().includes(q));
            }
            if (params.category && params.category !== 'All') {
                filtered = filtered.filter((i) => i.category === params.category);
            }
            if (params.rentalType && params.rentalType !== 'All') {
                filtered = filtered.filter((i) => i.rentalType === params.rentalType);
            }
            if (params.minPrice) {
                filtered = filtered.filter((i) => i.rentalPrice >= Number(params.minPrice));
            }
            if (params.maxPrice) {
                filtered = filtered.filter((i) => i.rentalPrice <= Number(params.maxPrice));
            }
            if (params.sort === 'price-low-to-high') {
                filtered.sort((a, b) => a.rentalPrice - b.rentalPrice);
            }
            else if (params.sort === 'price-high-to-low') {
                filtered.sort((a, b) => b.rentalPrice - a.rentalPrice);
            }
            return { data: filtered, total: filtered.length, totalPages: 1, page: 1 };
        }
    },
    getEquipmentById: async (id) => {
        try {
            const res = await fetch(`${API_BASE_URL}/equipment/${id}`, { cache: 'no-store' });
            if (!res.ok)
                throw new Error('Not found');
            const data = await res.json();
            return data.data;
        }
        catch {
            return fallbackEquipment.find((item) => item._id === id) || fallbackEquipment[0];
        }
    },
    createEquipment: async (payload) => {
        const res = await fetch(`${API_BASE_URL}/equipment`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(payload),
        });
        return res.json();
    },
    updateEquipment: async (id, payload) => {
        const res = await fetch(`${API_BASE_URL}/equipment/${id}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(payload),
        });
        return res.json();
    },
    deleteEquipment: async (id) => {
        const res = await fetch(`${API_BASE_URL}/equipment/${id}`, {
            method: 'DELETE',
            headers: getAuthHeaders(),
        });
        return res.json();
    },
    updateEquipmentStatus: async (id, status) => {
        const res = await fetch(`${API_BASE_URL}/equipment/${id}/status`, {
            method: 'PATCH',
            headers: getAuthHeaders(),
            body: JSON.stringify({ status }),
        });
        return res.json();
    },
    getOwnerEquipment: async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/equipment/owner/my-equipment`, {
                headers: getAuthHeaders(),
                cache: 'no-store',
            });
            if (!res.ok)
                throw new Error('Failed');
            const data = await res.json();
            return data.data || [];
        }
        catch {
            return fallbackEquipment.slice(0, 3);
        }
    },
    getAdminAllEquipment: async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/equipment/admin/all`, {
                headers: getAuthHeaders(),
                cache: 'no-store',
            });
            if (!res.ok)
                throw new Error('Failed');
            const data = await res.json();
            return data.data || fallbackEquipment;
        }
        catch {
            return fallbackEquipment;
        }
    },
    // Booking endpoints
    createBooking: async (payload) => {
        try {
            const res = await fetch(`${API_BASE_URL}/bookings`, {
                method: 'POST',
                headers: getAuthHeaders(),
                body: JSON.stringify(payload),
            });
            return await res.json();
        }
        catch {
            return { success: false };
        }
    },
    getCustomerRentals: async () => {
        const getLocalUserRentals = () => {
            if (typeof window === 'undefined')
                return [];
            try {
                const localBookings = JSON.parse(localStorage.getItem('gearflow_local_bookings') || '[]');
                const storedUser = JSON.parse(localStorage.getItem('gearflow_user') || 'null');
                if (!storedUser)
                    return localBookings;
                return localBookings.filter((b) => b.customerEmail === storedUser.email || b.customerId === storedUser.id);
            }
            catch {
                return [];
            }
        };
        const localRentals = getLocalUserRentals();
        try {
            const res = await fetch(`${API_BASE_URL}/bookings/customer/my-rentals`, {
                headers: getAuthHeaders(),
                cache: 'no-store',
            });
            if (!res.ok)
                throw new Error('Failed');
            const data = await res.json();
            const remoteRentals = data.data || [];
            const seen = new Set(remoteRentals.map((r) => r._id));
            return [...localRentals.filter((r) => !seen.has(r._id)), ...remoteRentals];
        }
        catch {
            return localRentals;
        }
    },
    getOwnerRentals: async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/bookings/owner/my-equipment-rentals`, {
                headers: getAuthHeaders(),
                cache: 'no-store',
            });
            if (!res.ok)
                throw new Error('Failed');
            const data = await res.json();
            return data.data || [];
        }
        catch {
            return [];
        }
    },
    getAdminAllRentals: async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/bookings/admin/all`, {
                headers: getAuthHeaders(),
                cache: 'no-store',
            });
            if (!res.ok)
                throw new Error('Failed');
            const data = await res.json();
            return data.data || [];
        }
        catch {
            return [];
        }
    },
    updateBookingStatus: async (id, status) => {
        const res = await fetch(`${API_BASE_URL}/bookings/${id}/status`, {
            method: 'PATCH',
            headers: getAuthHeaders(),
            body: JSON.stringify({ bookingStatus: status }),
        });
        return res.json();
    },
    // Payment endpoints
    createPaymentIntent: async (bookingId) => {
        const res = await fetch(`${API_BASE_URL}/payments/create-payment-intent`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ bookingId }),
        });
        return res.json();
    },
    confirmPayment: async (bookingId, transactionId) => {
        const res = await fetch(`${API_BASE_URL}/payments/confirm`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ bookingId, transactionId }),
        });
        return res.json();
    },
    // Favorites endpoints
    addToFavorites: async (equipmentId) => {
        const res = await fetch(`${API_BASE_URL}/favorites/${equipmentId}`, {
            method: 'POST',
            headers: getAuthHeaders(),
        });
        return res.json();
    },
    getMyFavorites: async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/favorites/my-favorites`, {
                headers: getAuthHeaders(),
                cache: 'no-store',
            });
            if (!res.ok)
                throw new Error('Failed');
            const data = await res.json();
            return data.data || [];
        }
        catch {
            return [];
        }
    },
    removeFavorite: async (id) => {
        const res = await fetch(`${API_BASE_URL}/favorites/${id}`, {
            method: 'DELETE',
            headers: getAuthHeaders(),
        });
        return res.json();
    },
    // Reviews endpoints
    getReviews: async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/reviews`, { cache: 'no-store' });
            if (!res.ok)
                throw new Error('Failed');
            const data = await res.json();
            return data.data && data.data.length > 0 ? data.data : fallbackReviews;
        }
        catch {
            return fallbackReviews;
        }
    },
    // Analytics endpoints
    getAdminAnalytics: async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/analytics/admin`, {
                headers: getAuthHeaders(),
                cache: 'no-store',
            });
            if (!res.ok)
                throw new Error('Failed');
            const data = await res.json();
            return data;
        }
        catch {
            return {
                stats: {
                    totalUsers: 14,
                    totalEquipment: 11,
                    totalBookings: 8,
                    pendingApprovals: 1,
                    completedRentals: 4,
                    totalRevenue: 8450,
                },
                charts: {
                    monthlyStats: [
                        { name: 'Aug', bookings: 2, revenue: 1400 },
                        { name: 'Sep', bookings: 3, revenue: 2100 },
                        { name: 'Oct', bookings: 5, revenue: 3800 },
                        { name: 'Nov', bookings: 8, revenue: 5400 },
                    ],
                    equipmentByCategory: [
                        { name: 'Construction', value: 4 },
                        { name: 'Photography', value: 2 },
                        { name: 'Agriculture', value: 2 },
                        { name: 'Vehicles', value: 1 },
                        { name: 'Electronics', value: 2 },
                    ],
                },
            };
        }
    },
    getOwnerAnalytics: async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/analytics/owner`, {
                headers: getAuthHeaders(),
                cache: 'no-store',
            });
            if (!res.ok)
                throw new Error('Failed');
            const data = await res.json();
            return data;
        }
        catch {
            return {
                stats: {
                    totalEquipment: 8,
                    pendingEquipment: 1,
                    totalBookings: 6,
                    completedRentals: 3,
                    totalEarnings: 3910,
                },
                charts: {
                    monthlyEarnings: [
                        { name: 'Aug', earnings: 650, rentals: 1 },
                        { name: 'Sep', earnings: 1100, rentals: 2 },
                        { name: 'Oct', earnings: 1500, rentals: 2 },
                        { name: 'Nov', earnings: 3910, rentals: 4 },
                    ],
                    statusDistribution: [
                        { name: 'Completed', value: 3 },
                        { name: 'Confirmed', value: 2 },
                        { name: 'Pending', value: 1 },
                    ],
                },
            };
        }
    },
    // Admin user management
    getAllUsers: async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/users`, {
                headers: getAuthHeaders(),
                cache: 'no-store',
            });
            if (!res.ok)
                throw new Error('Failed');
            const data = await res.json();
            return data.data || [];
        }
        catch {
            return [
                {
                    _id: 'u-1',
                    name: 'Alexander Sterling',
                    email: 'admin@gearflow.com',
                    role: 'Admin',
                    createdAt: new Date().toISOString(),
                },
                {
                    _id: 'u-2',
                    name: 'Marcus Vance',
                    email: 'owner@gearflow.com',
                    role: 'Owner',
                    createdAt: new Date().toISOString(),
                },
                {
                    _id: 'u-3',
                    name: 'Sarah Jenkins',
                    email: 'customer@gearflow.com',
                    role: 'Customer',
                    createdAt: new Date().toISOString(),
                },
            ];
        }
    },
    updateUserRole: async (id, role) => {
        const res = await fetch(`${API_BASE_URL}/users/${id}/role`, {
            method: 'PATCH',
            headers: getAuthHeaders(),
            body: JSON.stringify({ role }),
        });
        return res.json();
    },
    deleteUser: async (id) => {
        const res = await fetch(`${API_BASE_URL}/users/${id}`, {
            method: 'DELETE',
            headers: getAuthHeaders(),
        });
        return res.json();
    },
};
