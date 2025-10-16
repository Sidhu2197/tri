import React from 'react';
import type { PageId } from '../App';
import { COURSE_DATA } from '../data/courseData';

interface CoursesPageProps {
    navigateTo: (pageId: PageId, context: any) => void;
}

const CoursesPage: React.FC<CoursesPageProps> = ({ navigateTo }) => {
    
    const allCourses = [
        { key: 'school', title: '1. Lower Education (School Level)', desc: 'Nursery to 10th Grade curriculum, foundation building.', imgId: 10 },
        { key: 'higher_secondary', title: '2. Higher Secondary (Grades 11-12)', desc: 'Detailed streams: Science, Commerce, Arts.', imgId: 11 },
        // Add more course categories here
    ];

    return (
        <>
            <h2>Find Your Personalized Path</h2>
            <div className="course-grid">
                {allCourses.map(course => (
                    <div className="course-card" key={course.key} onClick={() => navigateTo('sub-courses', { courseKey: course.key })}>
                        <img src={`https://picsum.photos/400/200?random=${course.imgId}`} alt={`${course.title} Image`} />
                        <div className="course-info">
                            <h3>{course.title}</h3>
                            <p>{course.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default CoursesPage;
