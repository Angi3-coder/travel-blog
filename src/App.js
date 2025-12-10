import logo from './logo.svg';
import './App.css';
import Home from './pages/Home';
import ReactNavbar from './components/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Destinations from './pages/Destinations';
import Gallery from './pages/Gallery';

function App() {
  return (
    <BrowserRouter>
      <ReactNavbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/destinations' element={<Destinations />} />
        <Route path='/gallery' element={<Gallery />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// router - navigater
// npm install react-router-dom
