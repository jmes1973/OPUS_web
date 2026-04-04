// src/entities/course/api/courseApi.js
import { Course } from '../model/course';

// Simula llamada a API
export const fetchCourses = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const courses = [
        new Course(1, 'React Básico', 'Aprende React desde cero', '4h', 'Principiante'),
        new Course(2, 'Tailwind CSS', 'Utilidades CSS', '2h', 'Intermedio'),
        new Course(3, 'Vite avanzado', 'Configuración y plugins', '3h', 'Avanzado'),
      ];
      resolve(courses);
    }, 800);
  });
};