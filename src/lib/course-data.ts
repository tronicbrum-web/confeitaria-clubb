// This file is deprecated and its logic has been moved to lib/data.ts
// It is kept for compatibility but should not be used for new features.

import { type Course, type CourseDetails, coursesData as initialCourses, allCourseContent } from "./data";

export { type Lesson, type Module, type CourseDetails, type Course } from './data';

// This is a temporary solution to make data mutable across the app
export const coursesData: Course[] = initialCourses;

// This remains for admin module editing compatibility
// Consider refactoring admin pages to use `allCourseContent`
export let courseContent: CourseDetails | undefined = allCourseContent.find(c => c.courseId === coursesData[0]?.id);
