import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Chat from './pages/Chat';
import './App.css';

const Navbar = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path ? 'active' : '';

  return (
    <nav>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Emergence</div>
      <div className="nav-links">
        <Link to="/" className={isActive('/')}>Home</Link>
        <Link to="/about" className={isActive('/about')}>About</Link>
        <Link to="/projects" className={isActive('/projects')}>Projects</Link>
        <Link to="/chat" className={isActive('/chat')}>Chat</Link>
      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <Navbar />
      <main className="layout-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
