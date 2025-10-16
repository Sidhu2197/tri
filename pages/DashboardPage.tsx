import React, { useState } from 'react';
import type { PageId } from '../App';

interface DashboardPageProps {
    navigateTo: (pageId: PageId) => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ navigateTo }) => {
    const [isParentView, setParentView] = useState(false);

    const toggleParentView = () => setParentView(!isParentView);

    return (
        <div id="dashboard-content">
            <div id="mother-ai-dashboard" className={isParentView ? 'parent-mode' : ''}>
                <h2 className="ai-title"><i className="fas fa-heartbeat"></i> Mother AI: Your Personal Mentor</h2>

                <button id="parent-view-toggle" className="action-btn secondary-btn" onClick={toggleParentView} style={{ width: '100%', marginBottom: '20px' }}>
                    <i className={isParentView ? "fas fa-toggle-on" : "fas fa-toggle-off"}></i> 
                    {isParentView ? ' Switch to Student View' : ' Switch to Parent View'}
                </button>

                {!isParentView ? (
                    <>
                        <p className="ai-greeting-message">Mother AI is loading your progress...</p>
                        <div className="metric-card">
                            <p className="metric-label">Subject Mastery (Science)</p>
                            <div className="progress-bar-container">
                                <div className="progress-fill" style={{ width: '88%' }}>88%</div>
                            </div>
                        </div>
                        <div className="metric-card">
                            <p className="metric-label">Today's Focus Time</p>
                            <p className="metric-value">2h 45m</p>
                        </div>
                        <div className="metric-card">
                            <p className="metric-label">Weekly Test Overall Rank</p>
                            <p className="metric-value rank-number">#7</p>
                        </div>
                         <div className="metric-card">
                            <p className="metric-label">Emotional Well-being</p>
                            <p className="metric-value">Good</p>
                        </div>
                    </>
                ) : (
                     <>
                        <p className="ai-greeting-message">Displaying a simplified summary for parental review.</p>
                        <div className="metric-card">
                            <p className="metric-label">Emotional Health Status</p>
                            <p className="metric-value">GOOD</p>
                        </div>
                        <div className="metric-card">
                            <p className="metric-label">Last Session Duration</p>
                            <p className="metric-value">45 min</p>
                        </div>
                        <div className="metric-card">
                            <p className="metric-label">Weakest Subject</p>
                            <p className="metric-value">Geometry</p>
                        </div>
                    </>
                )}
            </div>

            <div id="dashboard-summary">
                <h2 id="summary-heading"><i className={isParentView ? 'fas fa-users' : 'fas fa-graduation-cap'}></i> {isParentView ? 'Parental Insight Summary' : 'Personalized Learning Summary'}</h2>
                <p className="summary-text" id="summary-text">
                    {isParentView 
                        ? 'Mother AI has processed the data and suggests a 20-minute discussion about Geometry. Your child is Emotionally Good, but needs encouragement in weak areas.'
                        : "Mother AI recommends you revisit **Newton's Laws** (Mastery: 72%) before starting **Organic Chemistry**. This will boost your rank significantly!"
                    }
                </p>

                {!isParentView && (
                    <div className="action-buttons">
                        <button className="action-btn" onClick={() => navigateTo('ai-modes-demo')}><i className="fas fa-user-astronaut"></i> AI Modes Demo</button>
                        <button className="action-btn secondary" onClick={() => alert('Launching VR Time Machine demo...')}><i className="fas fa-hourglass-half"></i> VR Time Machine</button>
                    </div>
                )}

                <div className="career-link">
                    <h3>Career Bridge: Your Progress &rarr; Future Job</h3>
                    <p>Since you excel in Math & Science, Mother AI maps your skills to: **Data Scientist**, **Aerospace Engineer**, and **AI Researcher**.</p>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
