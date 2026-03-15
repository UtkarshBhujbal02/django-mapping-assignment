import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './components/ui/ToastProvider';
import AppLayout from './components/layout/AppLayout';

// Pages
import Dashboard from './pages/Dashboard';
import Vendors from './pages/Vendors';
import Products from './pages/Products';
import Courses from './pages/Courses';
import Certifications from './pages/Certifications';
import VendorProductMappings from './pages/VendorProductMappings';
import ProductCourseMappings from './pages/ProductCourseMappings';
import CourseCertificationMappings from './pages/CourseCertificationMappings';

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="vendors" element={<Vendors />} />
            <Route path="products" element={<Products />} />
            <Route path="courses" element={<Courses />} />
            <Route path="certifications" element={<Certifications />} />
            <Route path="mappings/vendor-product" element={<VendorProductMappings />} />
            <Route path="mappings/product-course" element={<ProductCourseMappings />} />
            <Route path="mappings/course-certification" element={<CourseCertificationMappings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
