import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GradientBackground from './components/GradientBackground';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Support from './pages/Support';

function App() {
  return (
    <Router>
      <GradientBackground />
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/support" element={<Support />} />
      </Routes>
    </Router>
  );
}

export default App;
