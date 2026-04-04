import { Routes, Route } from 'react-router-dom';
import Header from '../widgets/Header/Header';
import Sidebar from '../widgets/Sidebar/Sidebar';
import Footer from '../widgets/Footer/Footer';
import HomePage from '../pages/HomePage/HomePage';
import LoginPage from '../pages/LoginPage/LoginPage';
import CoursesPage from '../pages/CoursesPage/CoursesPage';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <div style={{ display: 'flex', flex: 1 }}>
        <Sidebar />
        <main style={{ flex: 1, padding: '1rem' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/courses" element={<CoursesPage />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;