

import React, { useState, useEffect } from 'react';
import ChatModal from './components/ChatModal';

// Dynamically import all page components
const pages = {
    login: React.lazy(() => import('./pages/LoginPage')),
    home: React.lazy(() => import('./pages/HomePage')),
    'mother-ai-dashboard': React.lazy(() => import('./pages/DashboardPage')),
    courses: React.lazy(() => import('./pages/CoursesPage')),
    'sub-courses': React.lazy(() => import('./pages/SubCoursesPage')),
    'vr-learning': React.lazy(() => import('./pages/VrLearningPage')),
    chapter: React.lazy(() => import('./pages/ChapterPage')),
    vision: React.lazy(() => import('./pages/VisionPage')),
    'ai-modes-demo': React.lazy(() => import('./pages/AiModesDemoPage')),
};

export type PageId = keyof typeof pages;

const App: React.FC = () => {
    const [activePage, setActivePage] = useState<PageId>('login');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isChatOpen, setChatOpen] = useState(false);
    
    // This state would be passed down to sub-course and chapter pages
    const [courseContext, setCourseContext] = useState<any>(null);

    const navigateTo = (pageId: PageId, context: any = null) => {
        setActivePage(pageId);
        setCourseContext(context);
        window.scrollTo(0, 0);
    };

    const handleLogin = () => {
        setIsLoggedIn(true);
        navigateTo('home');
    };

    useEffect(() => {
        // Hide/show the main header based on login status
        const header = document.getElementById('main-header');
        if (header) {
            header.style.display = isLoggedIn ? 'flex' : 'none';
        }
    }, [isLoggedIn]);

    const pageProps = { navigateTo, courseContext };

    return (
        <>
            {isLoggedIn && (
                 <header id="main-header">
                    <div className="logo" onClick={() => navigateTo('home')}>EducationVision AI</div>
                    <nav>
                        <a href="#courses" onClick={(e) => { e.preventDefault(); navigateTo('courses'); }}>Courses</a>
                        <a href="#dashboard" onClick={(e) => { e.preventDefault(); navigateTo('mother-ai-dashboard'); }}>MotherAI Dashboard</a>
                        <a href="#vision" onClick={(e) => { e.preventDefault(); navigateTo('vision'); }}>Vision</a>
                        <button className="nav-btn" onClick={() => setChatOpen(true)}>AI Chatbox</button>
                        <a href="#dashboard" onClick={(e) => { e.preventDefault(); navigateTo('mother-ai-dashboard'); }}><i className="fas fa-user-circle"></i> Dashboard</a>
                    </nav>
                </header>
            )}

            <React.Suspense fallback={<div>Loading...</div>}>
                {Object.keys(pages).map(pageId => (
                    <div key={pageId} id={`${pageId}-page`} className={`page ${activePage === pageId ? 'active' : ''}`}>
                       {activePage === pageId && (
                           // FIX: Changed condition to use `activePage` which allows for correct type narrowing.
                           // This resolves the error where `handleLogin` was considered missing for other pages.
                           activePage === 'login' 
                           ? <pages.login handleLogin={handleLogin} /> 
                           : <pages[activePage] {...pageProps} />
                        )}
                    </div>
                ))}
            </React.Suspense>
           
            {isLoggedIn && (
                <>
                    <div className="ai-chat-btn" onClick={() => setChatOpen(true)}>
                        <i className="fas fa-robot"></i>
                    </div>
                    <ChatModal isOpen={isChatOpen} onClose={() => setChatOpen(false)} />
                </>
            )}
        </>
    );
};

export default App;