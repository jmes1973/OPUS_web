export class Course {
  constructor(id, title, description, duration, level) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.duration = duration;
    this.level = level;
  }
}

export const mockCourses = [
  new Course(1, 'React Básico', 'Aprende React desde cero', '4h', 'Principiante'),
  new Course(2, 'Tailwind CSS', 'Utilidades CSS', '2h', 'Intermedio'),
];