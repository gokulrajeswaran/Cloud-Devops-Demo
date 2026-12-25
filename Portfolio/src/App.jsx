import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from '../frontend/pages/nav';
import Home from '../frontend/pages/home';
import Cinematic from './Cinematic';

function App() {
  return (
    <Router>
      <Cinematic />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;