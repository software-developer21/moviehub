import { Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import MovieDetail from './pages/moviedetail';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movie/:id" element={<MovieDetail />} />
    </Routes>
  );
}

export default App;