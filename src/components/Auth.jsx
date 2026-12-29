import React, { useState } from 'react';

export default function Auth({ onAuthSuccess }) {
    const [activeTab, setActiveTab] = useState('login');

    // Login Form State
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [loginErrors, setLoginErrors] = useState({});

    // Register Form State
    const [registerName, setRegisterName] = useState('');
    const [registerEmail, setRegisterEmail] = useState('');
    const [registerPassword, setRegisterPassword] = useState('');
    const [registerErrors, setRegisterErrors] = useState({});

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const handleLoginSubmit = (e) => {
        e.preventDefault();
        const errors = {};

        if (!loginEmail || !validateEmail(loginEmail)) {
            errors.email = 'Please enter a valid email address.';
        }
        if (!loginPassword || loginPassword.length < 6) {
            errors.password = 'Password must be at least 6 characters.';
        }

        if (Object.keys(errors).length > 0) {
            setLoginErrors(errors);
            return;
        }

        setLoginErrors({});
        const users = JSON.parse(localStorage.getItem('mehndi_registered_users')) || [];
        const foundUser = users.find(u => u.email === loginEmail && u.password === loginPassword);

        if (foundUser) {
            const userObj = { name: foundUser.name, email: foundUser.email };
            localStorage.setItem('mehndi_user', JSON.stringify(userObj));
            onAuthSuccess(userObj);
        } else {
            alert('Invalid email or password. You can register as a new user!');
        }
    };

    const handleRegisterSubmit = (e) => {
        e.preventDefault();
        const errors = {};

        if (!registerName.trim()) {
            errors.name = 'Name is required.';
        }
        if (!registerEmail || !validateEmail(registerEmail)) {
            errors.email = 'Please enter a valid email address.';
        }
        if (!registerPassword || registerPassword.length < 6) {
            errors.password = 'Password must be at least 6 characters.';
        }

        if (Object.keys(errors).length > 0) {
            setRegisterErrors(errors);
            return;
        }

        setRegisterErrors({});
        const users = JSON.parse(localStorage.getItem('mehndi_registered_users')) || [];
        if (users.some(u => u.email === registerEmail)) {
            alert('An account with this email already exists.');
            return;
        }

        const newUser = { name: registerName, email: registerEmail, password: registerPassword };
        users.push(newUser);
        localStorage.setItem('mehndi_registered_users', JSON.stringify(users));

        const userObj = { name: registerName, email: registerEmail };
        localStorage.setItem('mehndi_user', JSON.stringify(userObj));
        
        alert('Registration successful! Welcome to Mehndi Magic.');
        onAuthSuccess(userObj);
    };

    return (
        <div class="section" style={{ backgroundColor: 'rgba(245, 237, 222, 0.3)', minHeight: '75vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div class="auth-container">
                <div class="auth-tabs">
                    <button 
                        class={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}
                        style={{ background: 'none', border: 'none' }}
                        onClick={() => setActiveTab('login')}
                    >
                        Login
                    </button>
                    <button 
                        class={`auth-tab ${activeTab === 'register' ? 'active' : ''}`}
                        style={{ background: 'none', border: 'none' }}
                        onClick={() => setActiveTab('register')}
                    >
                        Register
                    </button>
                </div>

                {activeTab === 'login' ? (
                    <form onSubmit={handleLoginSubmit}>
                        <div class="form-group">
                            <label>Email Address:</label>
                            <input 
                                type="email" 
                                placeholder="Enter your registered email" 
                                value={loginEmail}
                                onChange={(e) => setLoginEmail(e.target.value)}
                                required 
                            />
                            {loginErrors.email && <div class="form-error">{loginErrors.email}</div>}
                        </div>
                        
                        <div class="form-group">
                            <label>Password:</label>
                            <input 
                                type="password" 
                                placeholder="Enter password (min 6 chars)" 
                                value={loginPassword}
                                onChange={(e) => setLoginPassword(e.target.value)}
                                required 
                            />
                            {loginErrors.password && <div class="form-error">{loginErrors.password}</div>}
                        </div>

                        <button type="submit" class="btn btn-primary auth-submit-btn">Sign In</button>
                    </form>
                ) : (
                    <form onSubmit={handleRegisterSubmit}>
                        <div class="form-group">
                            <label>Your Full Name:</label>
                            <input 
                                type="text" 
                                placeholder="Enter full name" 
                                value={registerName}
                                onChange={(e) => setRegisterName(e.target.value)}
                                required 
                            />
                            {registerErrors.name && <div class="form-error">{registerErrors.name}</div>}
                        </div>

                        <div class="form-group">
                            <label>Email Address:</label>
                            <input 
                                type="email" 
                                placeholder="Enter email address" 
                                value={registerEmail}
                                onChange={(e) => setRegisterEmail(e.target.value)}
                                required 
                            />
                            {registerErrors.email && <div class="form-error">{registerErrors.email}</div>}
                        </div>

                        <div class="form-group">
                            <label>Password:</label>
                            <input 
                                type="password" 
                                placeholder="Choose a password (min 6 chars)" 
                                value={registerPassword}
                                onChange={(e) => setRegisterPassword(e.target.value)}
                                required 
                            />
                            {registerErrors.password && <div class="form-error">{registerErrors.password}</div>}
                        </div>

                        <button type="submit" class="btn btn-primary auth-submit-btn">Create Account</button>
                    </form>
                )}
            </div>
        </div>
    );
}
