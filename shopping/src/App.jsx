import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import Login from './components/Login';
import Signup from './components/Signup';

function App() {
  return (
    <Router>
<Navbar/>
<Login/>
      <Routes>
        <Route path="/" element={<Hero />} />
        {/* Placeholder routes */}
        <Route path="/shop" element={<div>Shop Page</div>} />
        <Route path="/about" element={<div>About Page</div>} />
        <Route path="/contact" element={<div>Contact Page</div>} />
        <Route path="/login" element={<div>Login Page</div>} />
         <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<div>Cart Page</div>} />
        <Route path="/category/:categoryId" element={<div>Category Page</div>} />
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
