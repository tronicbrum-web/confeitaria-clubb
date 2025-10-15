import { type Course, type CourseDetails } from "./data";

export { type Lesson, type Module, type CourseDetails, type Course } from './data';

// This is a temporary solution to make data mutable across the app
export const coursesData: Course[] = [];
export const courseContent: CourseDetails = { courseId: '', welcomeVideoId: '', modules: [] };

// populate with initial data
import { coursesData as initialCourses, courseContent as initialContent } from './data';
Array.prototype.push.apply(coursesData, initialCourses);
Object.assign(courseContent, initialContent);
