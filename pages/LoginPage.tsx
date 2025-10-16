
import React, { useState } from 'react';

interface LoginPageProps {
    handleLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ handleLogin }) => {
    const [username, setUsername] = useState('ogteam');
    const [password, setPassword] = useState('ogteam');

    const onLoginSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simple validation for demo purposes
        if (username === 'ogteam' && password === 'ogteam') {
            handleLogin();
        } else {
            alert('Invalid credentials. Use ogteam / ogteam');
        }
    };

    return (
        <div className="login-container">
            <h2>EducationVision AI</h2>
            <p>Your Mother-like AI Mentor. Log in to transform your learning.</p>
            <form className="login-form" onSubmit={onLoginSubmit}>
                <input 
                    type="text" 
                    placeholder="Email or Username" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required 
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                />
                <button type="submit" className="login-btn">Log In</button>
            </form>
            <div className="signup-link">
                Default Login: <span style={{ color: 'var(--accent-green)', fontWeight: 600 }}>ogteam / ogteam</span>
            </div>
        </div>
    );
};

export default LoginPage;
