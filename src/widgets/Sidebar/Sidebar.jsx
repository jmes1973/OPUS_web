import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="hidden md:block w-64 bg-gray-100 p-4 h-screen sticky top-0">
      <h2 className="font-bold mb-4">Menú lateral</h2>
      <ul className="space-y-2">
        <li><Link to="/" className="text-blue-600">Inicio</Link></li>
        <li><Link to="/courses" className="text-blue-600">Cursos</Link></li>
      </ul>
    </aside>
  );
};

export default Sidebar;   // ← línea clave