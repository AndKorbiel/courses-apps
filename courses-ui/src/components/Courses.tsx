import { useGetCourses } from "../hooks/courses/useGetCourses";
import { Course } from "./courses/Course";
import { CourseForm } from "./courses/CourseForm";

export const Courses = () => {
  const { courses } = useGetCourses();

  // console.log(data);

  return (
    <div style={{border: "1px solid red", padding: "10px"}}>
      <h2>Courses List</h2>
      {courses.map((course) => (
        <Course key={course.id} course={course} />
      ))}

      <CourseForm />
    </div>
  );
}