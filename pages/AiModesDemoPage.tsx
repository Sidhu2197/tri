import React, { useState } from 'react';
import type { PageId } from '../App';

interface AiModesDemoPageProps {
     navigateTo: (pageId: PageId) => void;
}

const AiModesDemoPage: React.FC<AiModesDemoPageProps> = ({ navigateTo }) => {
    const [preview, setPreview] = useState({ title: '', desc: '' });

    const showModePreview = (modeName: string, description: string) => {
        setPreview({
            title: `Mode Preview: ${modeName}`,
            desc: description,
        });
    };

    return (
        <div className="ai-modes-container">
            <h2>AI Tutor Swarm: Adaptive Teaching Demo</h2>
            <p className="vision-intro">MotherAI instantly switches the lesson delivery mode based on your needs.</p>

            <div className="feature-grid">
                <div className="feature-card" onClick={() => showModePreview('Scientist', 'Focuses on technical depth, equations, and rigorous proof.')}>
                    <i className="fas fa-flask"></i>
                    <h3>Scientist Mode</h3>
                    <p>Technical, detailed explanations.</p>
                </div>

                <div className="feature-card" onClick={() => showModePreview('Storyteller', 'Converts concepts into gamified stories and analogies.')}>
                    <i className="fas fa-book"></i>
                    <h3>Storyteller Mode</h3>
                    <p>Narrative-based learning.</p>
                </div>

                <div className="feature-card" onClick={() => showModePreview('Engineer', 'Links concepts to real-world applications and experiments.')}>
                    <i className="fas fa-tools"></i>
                    <h3>Engineer Mode</h3>
                    <p>Practical applications.</p>
                </div>
            </div>

            <div className="adaptive-mode-container" style={{ marginTop: '40px' }}>
                <h4><i className="fas fa-chalkboard"></i> {preview.title || 'Select a Mode to Preview'}</h4>
                <p>{preview.desc || 'Click any card above to see how MotherAI adapts the lesson.'}</p>
            </div>
            
            <button className="back-btn" onClick={() => navigateTo('mother-ai-dashboard')}>
                <i className="fas fa-arrow-left"></i> Back to Dashboard
            </button>
        </div>
    );
};

export default AiModesDemoPage;
