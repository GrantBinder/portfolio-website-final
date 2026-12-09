import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return (
    <div className="homePage">
      <div className="rightAllignedButtons">
        <div className="homeHeader">
          <Link to="/projects">Projects</Link>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <div>
      <Link to="/">Back home</Link>
      <h1>Projects</h1>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;