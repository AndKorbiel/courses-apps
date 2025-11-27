export const CourseForm = ()=> {

  return (
    <div>
      <h2>Course Form Component</h2>
      <form>
        <div>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" />
        </div>
        <div>
          <label htmlFor="description">Description:</label>
          <textarea id="description" name="description"></textarea>
        </div>
        <div>
          <label htmlFor="hoursPerWeek">Hours per week:</label>
          <input type="number" id="hoursPerWeek" name="hoursPerWeek" />
        </div>
        <div>
          <label htmlFor="availableSeats">Available seats:</label>
          <input type="number" id="availableSeats" name="availableSeats" />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}