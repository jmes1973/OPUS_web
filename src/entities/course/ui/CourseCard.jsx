const CourseCard = ({ course }) => {
  return (
    <div className="border p-4 rounded shadow">
      <h3 className="font-bold">{course.title}</h3>
      <p>{course.description}</p>
      <span className="text-sm text-gray-600">{course.duration} - {course.level}</span>
    </div>
  );
};
export default CourseCard;