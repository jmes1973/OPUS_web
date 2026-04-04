import { Routes, Route } from 'react-router-dom';
import Header from '../widgets/Header/Header';
import Sidebar from '../widgets/Sidebar/Sidebar';
import HomePage from '../pages/HomePage/HomePage';
import LoginPage from '../pages/LoginPage/LoginPage';
import CoursesPage from '../pages/CoursesPage/CoursesPage';

function App() {
  return (
    <div style={{ display: 'flex' }}>
      <Header />
      <Sidebar />
      <main style={{ flex: 1, padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/courses" element={<CoursesPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;