type Student = {
  id: number;
  name: string;
};

export type Course = {
  availableSeats: number;
  courseStudentsList: Student[];
  description: string;
  hoursPerWeek: number;
  id: number;
  name: string;
};
