import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import OurWorksPage from './pages/OurWorksPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PersonDetailPage from './pages/PersonDetailPage';
import WorkDetailPage from './pages/WorkDetailPage';
import ProvinceWorksPage from './pages/ProvinceWorksPage';
import ProvinceDetailsPage from './pages/ProvinceDetailsPage';
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminContactMessagesPage from "./pages/AdminContactMessagesPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/works" element={<Layout><OurWorksPage /></Layout>} />
        <Route path="/our-works" element={<Layout><OurWorksPage /></Layout>} />
        <Route path="/about" element={<Layout><AboutPage /></Layout>} />
        <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
        <Route path="/person/:personId" element={<Layout><PersonDetailPage /></Layout>} />
        <Route path="/work/:workId" element={<Layout><WorkDetailPage /></Layout>} />
        <Route path="/province/:provinceId" element={<Layout><ProvinceDetailsPage /></Layout>} />
        <Route path="/province/:provinceId/works" element={<Layout><ProvinceWorksPage /></Layout>} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                <Route path="/admin/contact-messages" element={<AdminContactMessagesPage />} />
      </Routes>
    </Router>
  );
}

export default App;
