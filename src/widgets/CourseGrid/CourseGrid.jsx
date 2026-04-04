import { useEffect, useState } from 'react';
import { fetchCourses } from '@entities/course/api/courseApi';
import CourseCard from '@entities/course/ui/CourseCard';

const CourseGrid = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses()
      .then(setCourses)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Cargando cursos...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {courses.map(course => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
};

export default CourseGrid;