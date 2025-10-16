import React from 'react';
import type { PageId } from '../App';

interface HomePageProps {
    navigateTo: (page: PageId) => void;
}

const HomePage: React.FC<HomePageProps> = ({ navigateTo }) => {
    const openVrLearning = () => navigateTo('vr-learning');

    return (
        <>
            <div className="hero-section">
                <div className="hero-content">
                    <h1>Transforming Education Through AI</h1>
                    <p>Experience Personalized, Immersive Learning. Your Mother-like AI Guide: personalized mentorship, care, and progress tracking.</p>
                    <button className="try-demo-btn" onClick={() => navigateTo('courses')}>Explore Courses <i className="fas fa-arrow-right"></i></button>
                </div>
            </div>

            <div className="features-section">
                <h2>Core Pillars of Personalized Learning</h2>
                <div className="feature-grid">
                    <div className="feature-card" onClick={() => navigateTo('mother-ai-dashboard')}>
                        <i className="fas fa-heart"></i>
                        <h3>MotherAI Guidance</h3>
                        <p>Tracks motivation, sends reminders to attend class, take breaks, and stay balanced.</p>
                    </div>
                    <div className="feature-card" onClick={() => alert('Pause & Ask is available in any active video lesson!')}>
                        <i className="fas fa-question-circle"></i>
                        <h3>Pause & Ask</h3>
                        <p>Instantly pause a class, ask a doubt, and get answers with videos or VR experiences.</p>
                    </div>
                    <div className="feature-card" onClick={openVrLearning}>
                        <i className="fas fa-vr-cardboard"></i>
                        <h3>VR Story-Based Learning</h3>
                        <p>Dive into immersive VR labs, historical events, and complex simulations.</p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default HomePage;
