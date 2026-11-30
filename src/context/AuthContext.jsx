'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import Swal from 'sweetalert2';
const AuthContext = createContext(undefined);
const rawApiUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');
const API_BASE_URL = rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl}/api`;
const showAuthToast = (icon, title, text, timer = 2200) => {
    const isDark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
    Swal.fire({
        toast: true,
        position: 'top-end',
        icon,
        title,
        text,
        showConfirmButton: false,
        timer,
        timerProgressBar: true,
        background: isDark ? '#19191b' : '#ffffff',
        color: isDark ? '#ededed' : '#171717',
        customClass: {
            popup: 'rounded-xl border border-black/10 dark:border-white/10 shadow-lg',
        },
    });
};
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);
    // Restore session from localStorage on initial load
    useEffect(() => {
        const initializeAuth = async () => {
            try {
                const storedToken = localStorage.getItem('gearflow_token');
                const storedUser = localStorage.getItem('gearflow_user');
                if (storedToken && storedUser) {
                    setToken(storedToken);
                    setUser(JSON.parse(storedUser));
                    // Optionally revalidate session with server in background
                    try {
                        const res = await fetch(`${API_BASE_URL}/auth/me`, {
                            headers: { Authorization: `Bearer ${storedToken}` },
                        });
                        if (res.ok) {
                            const data = await res.json();
                            if (data.user) {
                                setUser(data.user);
                                localStorage.setItem('gearflow_user', JSON.stringify(data.user));
                            }
                        }
                    }
                    catch {
                        // Keep storedUser if offline or backend cold start
                    }
                }
            }
            catch (err) {
                console.error('Auth initialization error:', err);
            }
            finally {
                setLoading(false);
            }
        };
        initializeAuth();
    }, []);
    const login = async (email, password) => {
        const cleanEmail = email.trim().toLowerCase();
        try {
            const res = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: cleanEmail, password }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToken(data.token);
                setUser(data.user);
                localStorage.setItem('gearflow_token', data.token);
                localStorage.setItem('gearflow_user', JSON.stringify(data.user));
                showAuthToast('success', 'Signed in', `${data.user.name} (${data.user.role})`, 2000);
                return { success: true };
            }
            if (res.status >= 500) {
                throw new Error('SERVER_UNAVAILABLE');
            }
            throw new Error(data.message || 'Login failed');
        }
        catch (error) {
            // Fallback to locally registered users, custom admin credentials, or seeded accounts
            if (typeof window !== 'undefined') {
                const localUsers = JSON.parse(localStorage.getItem('gearflow_local_users') || '[]');
                const matched = localUsers.find((u) => u.email.toLowerCase() === cleanEmail && u.password === password);
                const savedAdminCreds = JSON.parse(localStorage.getItem('gearflow_admin_credentials') || '{}');
                const customAdminMatch = savedAdminCreds.email &&
                    savedAdminCreds.password &&
                    cleanEmail === savedAdminCreds.email.toLowerCase() &&
                    password === savedAdminCreds.password
                    ? {
                        id: 'u-admin-seeded',
                        name: savedAdminCreds.name || 'Alexander Sterling (Platform Admin)',
                        email: cleanEmail,
                        role: 'Admin',
                        photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
                    }
                    : null;
                const demoAccounts = {
                    'admin@gearflow.com': {
                        id: 'u-admin-seeded',
                        name: 'Alexander Sterling (Platform Admin)',
                        email: 'admin@gearflow.com',
                        password: 'Admin123!',
                        role: 'Admin',
                        photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
                        phone: '+1 (555) 019-9000',
                        address: 'GearFlow HQ, 100 Tech Blvd, San Francisco, CA',
                    },
                    'owner@gearflow.com': {
                        id: 'u-owner-seeded',
                        name: 'Marcus Vance (Vance Heavy Rentals)',
                        email: 'owner@gearflow.com',
                        password: 'Owner123!',
                        role: 'Owner',
                        photoURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
                    },
                    'customer@gearflow.com': {
                        id: 'u-customer-seeded',
                        name: 'Sarah Jenkins (Apex Buildworks)',
                        email: 'customer@gearflow.com',
                        password: 'Customer123!',
                        role: 'Customer',
                        photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
                    },
                };
                const seededMatch = demoAccounts[cleanEmail] && demoAccounts[cleanEmail].password === password
                    ? demoAccounts[cleanEmail]
                    : null;
                const foundUser = customAdminMatch || matched || seededMatch;
                if (foundUser) {
                    const { password: _p, ...safeUser } = foundUser;
                    const fallbackToken = 'mock_jwt_user_' + Date.now();
                    setToken(fallbackToken);
                    setUser(safeUser);
                    localStorage.setItem('gearflow_token', fallbackToken);
                    localStorage.setItem('gearflow_user', JSON.stringify(safeUser));
                    showAuthToast('success', 'Signed in', `${safeUser.name} (${safeUser.role})`, 2000);
                    return { success: true };
                }
            }
            const msg = error.message === 'SERVER_UNAVAILABLE'
                ? 'Invalid email or password credentials'
                : error.message || 'Invalid email or password';
            showAuthToast('error', 'Login Error', msg, 3000);
            return { success: false, message: msg };
        }
    };
    const adminLogin = async (email, password) => {
        const cleanEmail = email.trim().toLowerCase();
        try {
            let res = await fetch(`${API_BASE_URL}/auth/admin-login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: cleanEmail, password }),
            });
            // Fallback to /auth/login if the deployed server hasn't been redeployed with /admin-login yet
            if (res.status === 404) {
                res = await fetch(`${API_BASE_URL}/auth/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: cleanEmail, password }),
                });
            }
            const data = await res.json();
            if (res.ok && data.success) {
                if (data.user?.role !== 'Admin') {
                    throw new Error('Access denied. This portal is restricted to Admin accounts only.');
                }
                setToken(data.token);
                setUser(data.user);
                localStorage.setItem('gearflow_token', data.token);
                localStorage.setItem('gearflow_user', JSON.stringify(data.user));
                showAuthToast('success', 'Admin Access Granted', `Welcome, ${data.user.name}`, 2000);
                return { success: true };
            }
            // If server returned 500 (e.g. cold-start DB timeout), check local/seeded Admin fallback
            if (res.status >= 500) {
                throw new Error('SERVER_UNAVAILABLE');
            }
            throw new Error(data.message || 'Invalid admin credentials');
        }
        catch (error) {
            // Fallback for updated or seeded Admin when remote DB is unreachable/timing out
            const savedCreds = typeof window !== 'undefined'
                ? JSON.parse(localStorage.getItem('gearflow_admin_credentials') || '{}')
                : {};
            const hasCustomCreds = Boolean(savedCreds.email && savedCreds.password);
            const isMatchedCustom = hasCustomCreds &&
                cleanEmail === savedCreds.email.toLowerCase() &&
                password === savedCreds.password;
            const isSeededAdmin = cleanEmail === 'admin@gearflow.com' && password === 'Admin123!';
            if (isMatchedCustom || isSeededAdmin) {
                const adminUser = {
                    id: 'u-admin-seeded',
                    name: savedCreds.name || 'Alexander Sterling (Platform Admin)',
                    email: cleanEmail,
                    role: 'Admin',
                    photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
                    phone: '+1 (555) 019-9000',
                    address: 'GearFlow HQ, 100 Tech Blvd, San Francisco, CA',
                };
                const fallbackToken = 'mock_jwt_admin_' + Date.now();
                setToken(fallbackToken);
                setUser(adminUser);
                localStorage.setItem('gearflow_token', fallbackToken);
                localStorage.setItem('gearflow_user', JSON.stringify(adminUser));
                showAuthToast('success', 'Admin Access Granted', `Welcome, ${adminUser.name}`, 2000);
                return { success: true };
            }
            const msg = error.message === 'SERVER_UNAVAILABLE'
                ? 'Invalid admin credentials or server unavailable'
                : error.message || 'Invalid admin credentials';
            showAuthToast('error', 'Access Denied', msg, 3000);
            return { success: false, message: msg };
        }
    };
    const adminRegister = async (name, email, password) => {
        const cleanEmail = email.trim().toLowerCase();
        try {
            if (password.length < 6 || !/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
                throw new Error('Password must have at least 1 uppercase letter, 1 lowercase letter, and minimum 6 characters.');
            }
            const res = await fetch(`${API_BASE_URL}/auth/admin-register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email: cleanEmail, password }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToken(data.token);
                setUser(data.user);
                localStorage.setItem('gearflow_token', data.token);
                localStorage.setItem('gearflow_user', JSON.stringify(data.user));
                showAuthToast('success', 'Admin Registered', `Welcome, ${data.user.name}`, 2200);
                return { success: true };
            }
            if (res.status === 404 || res.status >= 500) {
                throw new Error('SERVER_UNAVAILABLE');
            }
            throw new Error(data.message || 'Admin registration failed');
        }
        catch (error) {
            if (error.message === 'SERVER_UNAVAILABLE' || error instanceof TypeError) {
                const localAdmins = JSON.parse(localStorage.getItem('gearflow_local_admins') || '[]');
                if (localAdmins.some((a) => a.email.toLowerCase() === cleanEmail) || cleanEmail === 'admin@gearflow.com') {
                    showAuthToast('error', 'Registration Error', 'An admin account with this email already exists', 3000);
                    return { success: false, message: 'An admin account with this email already exists' };
                }
                const newAdmin = {
                    id: 'u-admin-' + Date.now(),
                    name,
                    email: cleanEmail,
                    password,
                };
                localStorage.setItem('gearflow_local_admins', JSON.stringify([newAdmin, ...localAdmins]));
                const adminUser = {
                    id: newAdmin.id,
                    name,
                    email: cleanEmail,
                    role: 'Admin',
                    photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
                };
                const fallbackToken = 'mock_jwt_admin_' + Date.now();
                setToken(fallbackToken);
                setUser(adminUser);
                localStorage.setItem('gearflow_token', fallbackToken);
                localStorage.setItem('gearflow_user', JSON.stringify(adminUser));
                showAuthToast('success', 'Admin Registered', `Welcome, ${name}`, 2200);
                return { success: true };
            }
            showAuthToast('error', 'Registration Error', error.message || 'Failed to register admin', 3000);
            return { success: false, message: error.message };
        }
    };
    const register = async (name, email, password, photoURL, role = 'Customer') => {
        const cleanEmail = email.trim().toLowerCase();
        try {
            // Password validation: must have uppercase, lowercase, length >= 6
            if (password.length < 6 || !/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
                throw new Error('Password must have at least 1 uppercase letter, 1 lowercase letter, and minimum 6 characters.');
            }
            const res = await fetch(`${API_BASE_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email: cleanEmail, password, photoURL, role }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToken(data.token);
                setUser(data.user);
                localStorage.setItem('gearflow_token', data.token);
                localStorage.setItem('gearflow_user', JSON.stringify(data.user));
                showAuthToast('success', 'Account Created', `Welcome to GearFlow, ${data.user.name}`, 2500);
                return { success: true };
            }
            if (res.status >= 500) {
                throw new Error('SERVER_UNAVAILABLE');
            }
            throw new Error(data.message || 'Registration failed');
        }
        catch (error) {
            if (typeof window !== 'undefined' && (error.message === 'SERVER_UNAVAILABLE' || error instanceof TypeError)) {
                const localUsers = JSON.parse(localStorage.getItem('gearflow_local_users') || '[]');
                if (localUsers.some((u) => u.email.toLowerCase() === cleanEmail)) {
                    const dupMsg = 'An account with this email already exists';
                    showAuthToast('error', 'Registration Error', dupMsg, 3000);
                    return { success: false, message: dupMsg };
                }
                const assignedRole = role === 'Owner' ? 'Owner' : 'Customer';
                const newUser = {
                    id: 'u-local-' + Date.now(),
                    name,
                    email: cleanEmail,
                    password,
                    role: assignedRole,
                    photoURL: photoURL ||
                        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
                    phone: '+1 (555) 012-3344',
                    address: 'San Jose, CA',
                };
                localStorage.setItem('gearflow_local_users', JSON.stringify([newUser, ...localUsers]));
                const { password: _p, ...safeUser } = newUser;
                const fallbackToken = 'mock_jwt_user_' + Date.now();
                setToken(fallbackToken);
                setUser(safeUser);
                localStorage.setItem('gearflow_token', fallbackToken);
                localStorage.setItem('gearflow_user', JSON.stringify(safeUser));
                showAuthToast('success', 'Account Created', `Welcome to GearFlow, ${safeUser.name}`, 2500);
                return { success: true };
            }
            showAuthToast('error', 'Registration Error', error.message || 'Failed to register account', 3000);
            return { success: false, message: error.message };
        }
    };
    const loginWithGoogle = async (demoName, demoEmail, role = 'Customer') => {
        let email = demoEmail?.trim();
        let name = demoName?.trim();
        if (!email && typeof window !== 'undefined') {
            const { value: formValues, isConfirmed } = await Swal.fire({
                title: 'Connect Google Account',
                html: `
          <div style="text-align:left;display:flex;flex-direction:column;gap:10px;margin-top:8px;">
            <div>
              <label style="font-size:12px;font-weight:600;display:block;margin-bottom:4px;">Google Gmail Address</label>
              <input id="swal-google-email" type="email" placeholder="yourname@gmail.com" class="swal2-input" style="margin:0;width:100%;font-size:14px;" />
            </div>
            <div>
              <label style="font-size:12px;font-weight:600;display:block;margin-bottom:4px;">Full Name (Optional)</label>
              <input id="swal-google-name" type="text" placeholder="Your Name" class="swal2-input" style="margin:0;width:100%;font-size:14px;" />
            </div>
          </div>
        `,
                focusConfirm: false,
                showCancelButton: true,
                confirmButtonText: 'Continue with Google',
                confirmButtonColor: '#000000',
                preConfirm: () => {
                    const emailInput = document.getElementById('swal-google-email')?.value?.trim();
                    const nameInput = document.getElementById('swal-google-name')?.value?.trim();
                    if (!emailInput || !emailInput.includes('@')) {
                        Swal.showValidationMessage('Please enter a valid Gmail / email address');
                        return false;
                    }
                    return { email: emailInput, name: nameInput };
                },
            });
            if (!isConfirmed || !formValues) {
                return { success: false, message: 'Google sign-in cancelled' };
            }
            email = formValues.email;
            name = formValues.name || email.split('@')[0];
        }
        const finalEmail = (email || (role === 'Owner' ? 'google.owner@gearflow.com' : 'google.user@gearflow.com')).toLowerCase();
        const finalName = name || finalEmail.split('@')[0];
        const photoURL = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80';
        try {
            const res = await fetch(`${API_BASE_URL}/auth/google`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: finalName, email: finalEmail, photoURL, role }),
            });
            const data = await res.json();
            if (!res.ok || !data.success) {
                throw new Error(data.message || 'Google login failed');
            }
            setToken(data.token);
            setUser(data.user);
            localStorage.setItem('gearflow_token', data.token);
            localStorage.setItem('gearflow_user', JSON.stringify(data.user));
            showAuthToast('success', 'Google Sign-In Successful', `${data.user.email} (${data.user.role})`, 2200);
            return { success: true };
        }
        catch {
            // Local fallback for Google OAuth demo
            const googleUser = {
                id: 'u-google-' + Date.now(),
                name: finalName,
                email: finalEmail,
                role,
                photoURL,
                phone: '+1 (555) 012-3344',
                address: 'San Jose, CA',
            };
            const mockToken = 'mock_jwt_google_' + Date.now();
            setToken(mockToken);
            setUser(googleUser);
            localStorage.setItem('gearflow_token', mockToken);
            localStorage.setItem('gearflow_user', JSON.stringify(googleUser));
            showAuthToast('success', 'Google Sign-In Successful', `${finalEmail} (${role})`, 2200);
            return { success: true };
        }
    };
    const quickDemoLogin = async (role) => {
        if (role === 'Owner') {
            await login('owner@gearflow.com', 'Owner123!');
        }
        else {
            await login('customer@gearflow.com', 'Customer123!');
        }
    };
    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem('gearflow_token');
        localStorage.removeItem('gearflow_user');
        showAuthToast('info', 'Signed out', 'You have been safely signed out.', 1500);
    };
    const updateUser = (updatedData) => {
        if (!user)
            return;
        const updated = { ...user, ...updatedData };
        setUser(updated);
        localStorage.setItem('gearflow_user', JSON.stringify(updated));
    };
    return (<AuthContext.Provider value={{
            user,
            token,
            loading,
            login,
            adminLogin,
            adminRegister,
            register,
            loginWithGoogle,
            quickDemoLogin,
            logout,
            updateUser,
        }}>
      {children}
    </AuthContext.Provider>);
};
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
