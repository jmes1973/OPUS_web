import { Link } from 'react-router-dom';

const Header = () => (
  <header className="bg-gray-800 text-white p-4 shadow-md">
    <nav className="container mx-auto flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">OPUS</Link>
      <div className="space-x-4">
        <Link to="/" className="hover:underline">Inicio</Link>
        <Link to="/courses" className="hover:underline">Cursos</Link>
        <Link to="/login" className="hover:underline">Login</Link>
      </div>
    </nav>
  </header>
);

export default Header;   // ← línea clave