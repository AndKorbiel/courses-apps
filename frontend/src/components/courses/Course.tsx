import type { Course as CourseType } from "../../types/courses"

export const Course = ({course}: {course: CourseType}) => {
  return (
    <div style={{border: "1px solid blue", padding: "10px", margin: "10px"}}>
      <h2>Name: {course.name}</h2>
      <p>Description: {course.description}</p>
      <p>Hours per week: {course.hoursPerWeek}</p>
      <p>Available seats: {course.availableSeats}</p>
      <p>Enrolled students list:</p>
      <ul>
        {course.courseStudentsList.map((student, index) => (
          <li key={index}>{student.name}</li>
        ))}
      </ul>
    </div>
  )

}