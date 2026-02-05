import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated, getUserRole, removeToken, getUserName } from '../utils/auth';
import { LogOut, User, Car, Calendar, Menu, X } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const authenticated = isAuthenticated();
  const role = getUserRole()?.replace('ROLE_', '');
  const userName = getUserName();
  const [isOpen, setIsOpen] = React.useState(false);

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  return (
    <nav className='bg-white shadow-md'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between h-16'>
          <div className='flex items-center'>
            <Link to='/' className='flex-shrink-0 flex items-center'>
              <span className='text-2xl font-bold text-blue-600'>CarRental</span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className='hidden md:flex items-center space-x-4'>
            {authenticated && (
              <span className='text-gray-600 mr-4 font-medium'>
                Welcome, <span className='text-blue-600'>{userName}</span>
              </span>
            )}
            <Link to='/' className='text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium'>Home</Link>
            <Link to='/cars' className='text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium'>Available Cars</Link>
            {authenticated ? (
              <>
                {role === 'ADMIN' ? (
                  <>
                    <Link to='/admin/dashboard' className='text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium'>Dashboard</Link>
                    <Link to='/admin/bookings' className='text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium'>Bookings</Link>
                    <Link to='/admin/add-car' className='text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium'>Add Car</Link>
                  </>
                ) : (
                  <>
                    <Link to='/customer/home' className='text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium'>Home</Link>
                    <Link to='/customer/my-bookings' className='text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium'>My Bookings</Link>
                    <Link to='/customer/profile' className='text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium'>Profile</Link>
                  </>
                )}
                <button
                  onClick={handleLogout}
                  className='flex items-center bg-red-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-600 transition'
                >
                  <LogOut className='w-4 h-4 mr-2' />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to='/login' className='text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium'>Login</Link>
                <Link to='/register' className='bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition'>Register</Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className='md:hidden flex items-center'>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className='inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500'
            >
              {isOpen ? <X className='block h-6 w-6' /> : <Menu className='block h-6 w-6' />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className='md:hidden'>
          <div className='px-2 pt-2 pb-3 space-y-1 sm:px-3'>
            <Link to='/' className='block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium'>Home</Link>
            <Link to='/cars' className='block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium'>Available Cars</Link>
             {authenticated ? (
              <>
                {role === 'ADMIN' ? (
                  <>
                    <Link to='/admin/dashboard' className='block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium'>Dashboard</Link>
                    <Link to='/admin/bookings' className='block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium'>Bookings</Link>
                  </>
                ) : (
                  <>
                    <Link to='/customer/home' className='block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium'>Home</Link>
                    <Link to='/customer/my-bookings' className='block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium'>My Bookings</Link>
                  </>
                )}
                 <button
                  onClick={handleLogout}
                  className='w-full text-left block text-red-600 px-3 py-2 rounded-md text-base font-medium'
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to='/login' className='block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium'>Login</Link>
                <Link to='/register' className='block text-blue-600 px-3 py-2 rounded-md text-base font-medium'>Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;