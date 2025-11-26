import { useEffect } from 'react';
import {coursesService} from '../../api/coursesService';

export const useGetCourses = () => {
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await coursesService.getAll();
        console.log(response.data);
      } catch (err) {

        console.error(err);
      }
    };
    fetchProducts();
  }, []);
}