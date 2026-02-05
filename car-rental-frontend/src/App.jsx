import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Cars from './pages/public/Cars';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AddCompany from './pages/admin/AddCompany';
import AddVariant from './pages/admin/AddVariant';
import AddCar from './pages/admin/AddCar';
import Bookings from './pages/admin/Bookings';
import RegisterAdmin from './pages/admin/RegisterAdmin';

// Customer Pages
import Home from './pages/customer/Home';
import MyBookings from './pages/customer/MyBookings';
import MyProfile from './pages/customer/MyProfile';

function App() {
  return (
    <BrowserRouter>
      <div className='min-h-screen bg-gray-100'>
        <Toaster position="top-right" />
        <Routes>
          {/* Public Routes */}
          <Route path='/' element={<Home />} />
          <Route path='/home' element={<Navigate to='/' replace />} />
          <Route path='/cars' element={<Cars />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path='/signup' element={<Navigate to='/register' replace />} />
          
          {/* Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
            <Route path='/admin/dashboard' element={<AdminDashboard />} />
            <Route path='/admin/add-company' element={<AddCompany />} />
            <Route path='/admin/add-variant' element={<AddVariant />} />
            <Route path='/admin/add-car' element={<AddCar />} />
            <Route path='/admin/bookings' element={<Bookings />} />
            <Route path='/admin/register-admin' element={<RegisterAdmin />} />
          </Route>
          <Route path='/admin' element={<Navigate to='/admin/dashboard' replace />} />

          {/* Customer Routes */}
          <Route element={<ProtectedRoute allowedRoles={['CUSTOMER']} />}>
            <Route path='/customer/home' element={<Home />} />
            <Route path='/customer/my-bookings' element={<MyBookings />} />
            <Route path='/customer/profile' element={<MyProfile />} />
          </Route>
          <Route path='/customer' element={<Navigate to='/customer/home' replace />} />

          {/* Fallback */}
          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;