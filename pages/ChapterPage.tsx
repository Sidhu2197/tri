import React, { useState, useEffect } from 'react';
import type { PageId } from '../App';

interface ChapterPageProps {
    navigateTo: (pageId: PageId, context?: any) => void;
    courseContext: {
        courseTitle: string;
        items: any[];
        selectedItemIndex: number;
        isVR: boolean;
    };
}

const ChapterPage: React.FC<ChapterPageProps> = ({ navigateTo, courseContext }) => {
    const { courseTitle, items, selectedItemIndex, isVR } = courseContext;
    const [currentItem, setCurrentItem] = useState(items[selectedItemIndex]);
    const [aiResponse, setAiResponse] = useState("MotherAI is ready to assist you!");

    useEffect(() => {
        setCurrentItem(items[selectedItemIndex]);
    }, [selectedItemIndex, items]);

    const getCleanEmbedUrl = (videoId: string) => {
        return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&controls=1&rel=0`;
    };

    const handleChapterSelect = (index: number) => {
        const newContext = { ...courseContext, selectedItemIndex: index };
        // "Re-navigate" to the same page with new context to trigger a re-render
        navigateTo('chapter', newContext); 
    };

    const handlePauseAndAsk = () => {
        setAiResponse("I've sent a detailed explanation to your chat window and recommend checking the VR simulation!");
    }

    return (
        <div id="chapter-page">
            <div className="chapter-sidebar">
                <h3>{courseTitle}</h3>
                <button 
                    className="back-btn" 
                    style={{width: '100%', marginBottom: '20px'}}
                    onClick={() => navigateTo(isVR ? 'vr-learning' : 'sub-courses')}
                >
                    <i className="fas fa-arrow-left"></i> Back to Curriculum
                </button>
                
                <div id="dynamic-chapter-list">
                    {items.map((item, index) => (
                        <button 
                            key={index}
                            className={`chapter-button ${index === selectedItemIndex ? 'active' : ''}`}
                            onClick={() => handleChapterSelect(index)}
                        >
                            {item.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="chapter-main">
                <h2>{currentItem.name}</h2>
                <div className="video-player">
                    {currentItem.videoId !== 'placeholder' ? (
                        <iframe 
                            src={getCleanEmbedUrl(currentItem.videoId)} 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen
                        ></iframe>
                    ) : (
                        <div style={{ padding: '20px', textAlign: 'center' }}>This lesson is coming soon!</div>
                    )}
                </div>

                <div className="pause-ask-container">
                    <h3><i className="fas fa-pause-circle"></i> Pause & Ask MotherAI</h3>
                    <p>Instantly clear your doubt without fear of judgment.</p>
                    <div className="pause-ask-input">
                        <input type="text" id="doubt-input" placeholder="Type your doubt here..." />
                        <button className="action-btn secondary" onClick={handlePauseAndAsk}>Ask Now</button>
                    </div>
                    <div id="mother-ai-response">
                        <i className="fas fa-robot"></i> {aiResponse}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChapterPage;
