import { Routes, Route } from 'react-router-dom';
import './App.css';
import SoftService from './pages/SoftService';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<SoftService />} />
        <Route path="/softservice" element={<SoftService />} />
      </Routes>
    </>
  );
}

export default App;
