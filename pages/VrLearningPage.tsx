import React from 'react';
import type { PageId } from '../App';
import { VR_LESSONS } from '../data/courseData';

interface VrLearningPageProps {
    navigateTo: (pageId: PageId, context?: any) => void;
}

const VrLearningPage: React.FC<VrLearningPageProps> = ({ navigateTo }) => {
    
    const onChapterSelect = (item: any, index: number) => {
        navigateTo('chapter', {
            courseTitle: VR_LESSONS.title,
            items: VR_LESSONS.items,
            selectedItemIndex: index,
            isVR: true,
        });
    };
    
    return (
        <>
            <h2 id="vr-learning-title">{VR_LESSONS.title}</h2>
            <div className="sub-course-content">
                <div className="sub-course-image" style={{flex: 1}}>
                    <img id="vr-learning-image-src" src={VR_LESSONS.image} alt="VR Lab Image" />
                </div>
                <ul id="vr-learning-list" className="styled-list">
                    {VR_LESSONS.items.map((item, index) => (
                         <li key={index} onClick={() => onChapterSelect(item, index)}>
                            {item.name}
                        </li>
                    ))}
                </ul>
            </div>
            <button className="back-btn" onClick={() => navigateTo('home')}>
                <i className="fas fa-arrow-left"></i> Back to Home Page
            </button>
        </>
    );
};

export default VrLearningPage;
