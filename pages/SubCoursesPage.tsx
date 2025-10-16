import React from 'react';
import type { PageId } from '../App';
import { COURSE_DATA } from '../data/courseData';

interface SubCoursesPageProps {
    navigateTo: (pageId: PageId, context?: any) => void;
    courseContext: { courseKey: keyof typeof COURSE_DATA };
}

const SubCoursesPage: React.FC<SubCoursesPageProps> = ({ navigateTo, courseContext }) => {
    if (!courseContext || !COURSE_DATA[courseContext.courseKey]) {
        return (
            <div>
                <h2>Course not found</h2>
                <button className="back-btn" onClick={() => navigateTo('courses')}>
                    <i className="fas fa-arrow-left"></i> Back to Main Categories
                </button>
            </div>
        );
    }
    
    const data = COURSE_DATA[courseContext.courseKey];

    const onChapterSelect = (item: any, index: number) => {
        navigateTo('chapter', {
            courseTitle: data.title,
            items: data.items,
            selectedItemIndex: index,
            isVR: false,
        });
    };

    return (
        <>
            <h2 id="sub-courses-title">{data.title} - Curriculum</h2>
            <div className="sub-course-content">
                <div className="sub-course-image" style={{flex: 1}}>
                    <img id="sub-course-image-src" src={data.image} alt="Course Image" />
                </div>
                <ul id="sub-course-list" className="styled-list">
                    {data.items.map((item, index) => (
                        <li key={index} onClick={() => onChapterSelect(item, index)}>
                            {item.name}
                        </li>
                    ))}
                    {data.items.length === 0 && <li>Coming soon!</li>}
                </ul>
            </div>
            <button className="back-btn" onClick={() => navigateTo('courses')}>
                <i className="fas fa-arrow-left"></i> Back to Main Categories
            </button>
        </>
    );
};

export default SubCoursesPage;
