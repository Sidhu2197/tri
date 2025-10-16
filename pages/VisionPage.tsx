import React from 'react';

const VisionPage: React.FC = () => {
    return (
        <div className="vision-container" style={{textAlign: 'center'}}>
            <h2>EducationVision AI: The Future Vision (Edu-OS)</h2>
            <p className="vision-intro">Our roadmap shows how we progress from a prototype to a **Global Education Operating System (Edu-OS)**.</p>

            <div className="roadmap-grid">
                <div className="roadmap-card phase-1">
                    <h3>Phase 1: Prototype (0-3 Months)</h3>
                    <p><strong>Status:</strong> CURRENTLY DEMOED</p>
                    <ul>
                        <li>MotherAI MVP (Emotional Check-in/Reminders)</li>
                        <li>AI Doubt Solver (Text + Visuals)</li>
                        <li>Parent Lite Dashboard (Simple reports)</li>
                    </ul>
                </div>

                <div className="roadmap-card phase-2">
                    <h3>Phase 2: Expansion (1-3 Years)</h3>
                    <p><strong>Status:</strong> HIGH-PRIORITY DEVELOPMENT</p>
                    <ul>
                        <li>Full VR/AR Integrated Modules</li>
                        <li>Full Parent Dashboard (Well-being Insights)</li>
                        <li>Adaptive Learning Engine</li>
                    </ul>
                </div>

                <div className="roadmap-card phase-3">
                    <h3>Phase 3: Global Scale (3-7 Years)</h3>
                    <p><strong>Status:</strong> LONG-TERM STRATEGY</p>
                    <ul>
                        <li>India's First Al-Driven Virtual Global Campus</li>
                        <li>Career Pipeline Engine</li>
                        <li>Edu-OS (Education Operating System)</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default VisionPage;
