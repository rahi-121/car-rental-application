import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Building2, Car, PlusCircle, List, LogOut, Home, UserPlus } from 'lucide-react';
import { logout } from '../services/authService';

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white';
  };

  return (
    <div className='flex flex-col w-64 h-screen bg-gray-800 text-white'>
      <div className='flex items-center justify-center h-16 border-b border-gray-700'>
        <h1 className='text-xl font-bold'>Admin Panel</h1>
      </div>
      <div className='flex-1 overflow-y-auto'>
        <nav className='px-2 py-4 space-y-1'>
          <Link to='/' className={`${isActive('/')} flex items-center px-2 py-2 text-sm font-medium rounded-md`}>
            <Home className='mr-3 h-6 w-6 text-blue-400' />
            Main Website Home
          </Link>
          <Link to='/admin/dashboard' className={`${isActive('/admin/dashboard')} flex items-center px-2 py-2 text-sm font-medium rounded-md`}>
            <LayoutDashboard className='mr-3 h-6 w-6' />
            Dashboard
          </Link>
          <Link to='/admin/add-company' className={`${isActive('/admin/add-company')} flex items-center px-2 py-2 text-sm font-medium rounded-md`}>
            <Building2 className='mr-3 h-6 w-6' />
            Add Company
          </Link>
          <Link to='/admin/add-variant' className={`${isActive('/admin/add-variant')} flex items-center px-2 py-2 text-sm font-medium rounded-md`}>
            <Car className='mr-3 h-6 w-6' />
            Add Variant
          </Link>
          <Link to='/admin/add-car' className={`${isActive('/admin/add-car')} flex items-center px-2 py-2 text-sm font-medium rounded-md`}>
            <PlusCircle className='mr-3 h-6 w-6' />
            Add Physical Car
          </Link>
          <Link to='/admin/bookings' className={`${isActive('/admin/bookings')} flex items-center px-2 py-2 text-sm font-medium rounded-md`}>
            <List className='mr-3 h-6 w-6' />
            Manage Bookings
          </Link>
          <Link to='/admin/register-admin' className={`${isActive('/admin/register-admin')} flex items-center px-2 py-2 text-sm font-medium rounded-md`}>
            <UserPlus className='mr-3 h-6 w-6' />
            Register Admin
          </Link>
        </nav>
      </div>
      <div className='p-4 border-t border-gray-700'>
        <button 
          onClick={logout}
          className='flex items-center w-full px-2 py-2 text-sm font-medium text-red-400 rounded-md hover:bg-gray-700 hover:text-red-300'
        >
          <LogOut className='mr-3 h-6 w-6' />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;