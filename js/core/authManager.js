// Authentication and session management

const STORAGE_KEY = 'smartcity_auth';
const TOKEN_EXPIRY = 24 * 60 * 60 * 1000;

function generateToken(payload) {
    const header = { alg: 'HS256', typ: 'JWT' };
    const encodedHeader = btoa(JSON.stringify(header));
    const encodedPayload = btoa(JSON.stringify(payload));
    const signature = btoa(`${encodedHeader}.${encodedPayload}.secret`);

    return `${encodedHeader}.${encodedPayload}.${signature}`;
}

function decodeToken(token) {
    try {
        const parts = token.split('.');
        if (parts.length !== 3) return null;

        const payload = JSON.parse(atob(parts[1]));
        return payload;
    } catch (error) {
        return null;
    }
}

function hashPassword(password) {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return hash.toString(36);
}

export class AuthManager {
    constructor() {
        this.currentUser = null;
        this.users = this._loadUsers();
        this._initializeDefaultUsers();
        this._loadSession();
    }

    _loadUsers() {
        try {
            const data = localStorage.getItem('smartcity_users');
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error loading users:', error);
            return [];
        }
    }

    _saveUsers() {
        try {
            localStorage.setItem('smartcity_users', JSON.stringify(this.users));
        } catch (error) {
            console.error('Error saving users:', error);
        }
    }

    _initializeDefaultUsers() {
        if (this.users.length === 0) {
            this.users = [
                {
                    id: '1',
                    username: 'admin',
                    email: 'admin@smartcity.com',
                    password: hashPassword('admin123'),
                    role: 'admin',
                    name: 'Administrator',
                    createdAt: new Date().toISOString(),
                },
                {
                    id: '2',
                    username: 'demo',
                    email: 'demo@smartcity.com',
                    password: hashPassword('demo123'),
                    role: 'user',
                    name: 'Demo User',
                    createdAt: new Date().toISOString(),
                },
            ];
            this._saveUsers();
        }
    }

    _loadSession() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            if (!data) return;

            const session = JSON.parse(data);
            const payload = decodeToken(session.token);

            if (!payload) return;

            if (Date.now() > payload.exp) {
                this.logout();
                return;
            }

            this.currentUser = payload.user;
        } catch (error) {
            console.error('Error loading session:', error);
        }
    }

    _saveSession(token) {
        try {
            const session = {
                token,
                timestamp: Date.now(),
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
        } catch (error) {
            console.error('Error saving session:', error);
        }
    }

    register({ username, email, password, name }) {
        if (!username || !email || !password || !name) {
            return { success: false, message: 'All fields are required' };
        }

        if (username.length < 3) {
            return { success: false, message: 'Username must be at least 3 characters' };
        }

        if (password.length < 6) {
            return { success: false, message: 'Password must be at least 6 characters' };
        }

        if (this.users.some(u => u.username === username)) {
            return { success: false, message: 'Username already exists' };
        }

        if (this.users.some(u => u.email === email)) {
            return { success: false, message: 'Email already exists' };
        }

        const newUser = {
            id: Date.now().toString(),
            username,
            email,
            password: hashPassword(password),
            role: 'user',
            name,
            createdAt: new Date().toISOString(),
        };

        this.users.push(newUser);
        this._saveUsers();

        return { success: true, message: 'Registration successful' };
    }

    login(username, password) {
        const hashedPassword = hashPassword(password);

        const user = this.users.find(
            u => (u.username === username || u.email === username) && u.password === hashedPassword
        );

        if (!user) {
            return { success: false, message: 'Invalid username or password' };
        }

        const userWithoutPassword = {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role,
            name: user.name,
        };

        const payload = {
            user: userWithoutPassword,
            iat: Date.now(),
            exp: Date.now() + TOKEN_EXPIRY,
        };

        const token = generateToken(payload);
        this.currentUser = userWithoutPassword;
        this._saveSession(token);

        return {
            success: true,
            message: 'Login successful',
            user: userWithoutPassword,
            token,
        };
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem(STORAGE_KEY);
    }

    isAuthenticated() {
        return this.currentUser !== null;
    }

    getCurrentUser() {
        return this.currentUser;
    }

    hasRole(role) {
        return this.currentUser && this.currentUser.role === role;
    }

    isAdmin() {
        return this.hasRole('admin');
    }

    updateProfile(updates) {
        if (!this.isAuthenticated()) {
            return { success: false, message: 'Not authenticated' };
        }

        const userIndex = this.users.findIndex(u => u.id === this.currentUser.id);
        if (userIndex === -1) {
            return { success: false, message: 'User not found' };
        }

        const allowedFields = ['name', 'email'];
        for (const field of allowedFields) {
            if (updates[field]) {
                this.users[userIndex][field] = updates[field];
                this.currentUser[field] = updates[field];
            }
        }

        this._saveUsers();
        return { success: true, message: 'Profile updated successfully' };
    }

    changePassword(oldPassword, newPassword) {
        if (!this.isAuthenticated()) {
            return { success: false, message: 'Not authenticated' };
        }

        const userIndex = this.users.findIndex(u => u.id === this.currentUser.id);
        if (userIndex === -1) {
            return { success: false, message: 'User not found' };
        }

        const hashedOldPassword = hashPassword(oldPassword);
        if (this.users[userIndex].password !== hashedOldPassword) {
            return { success: false, message: 'Current password is incorrect' };
        }

        if (newPassword.length < 6) {
            return { success: false, message: 'New password must be at least 6 characters' };
        }

        this.users[userIndex].password = hashPassword(newPassword);
        this._saveUsers();

        return { success: true, message: 'Password changed successfully' };
    }

    getAllUsers() {
        if (!this.isAdmin()) {
            return null;
        }

        return this.users.map(u => ({
            id: u.id,
            username: u.username,
            email: u.email,
            role: u.role,
            name: u.name,
            createdAt: u.createdAt,
        }));
    }
}

export const authManager = new AuthManager();
