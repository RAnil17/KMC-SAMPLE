import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Product from './pages/Product';
import Collections from './pages/Collections';
import './App.css'; // Just in case, though index.css has globals

function App() {
  // To handle scroll to top on route change
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/collections" element={<Collections />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
