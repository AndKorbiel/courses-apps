import { useGetCourses } from "../hooks/courses/useGetCourses";

export const Courses = () => {
  useGetCourses();

  // console.log(data);

  return (
    <div>
      <h2>Courses Component</h2>
    </div>
  );
}