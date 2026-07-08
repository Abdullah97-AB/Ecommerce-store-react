import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PrivateLayout from './components/PrivateLayout';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import './App.css';

function App() {
  return (
    <Router>
      {/* پرائیویٹ لے آؤٹ ہیڈر اور فوٹر کو سنبھالے گا */}
      <PrivateLayout>
        {/* یہاں سر کی گائیڈ لائن کے مطابق تمام پیجز کے راؤٹس آئیں گے */}
        <Routes>
          {/* جب راستہ بالکل خالی (/) ہوگا تو ہوم پیج کھلے گا */}
          <Route path="/" element={<Home />} />
          
          {/* جب راستہ (/about) ہوگا تو اباؤٹ اس کا پیج کھلے گا */}
          <Route path="/about" element={<AboutUs />} />
        </Routes>
      </PrivateLayout>
    </Router>
  );
}

export default App;