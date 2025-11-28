import { useEffect, useState } from 'react';
import {coursesService} from '../../api/coursesService';
import type { Course } from '../../types/courses';

export const useGetCourses = () => {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await coursesService.getAll();
        setCourses(response.data);
      } catch (err) {

        console.error(err);
      }
    };

    fetchCourses();
  }, []);

  return { courses };
}