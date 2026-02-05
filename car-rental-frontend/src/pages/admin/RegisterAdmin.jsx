import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Sidebar from '../../components/Sidebar';
import { registerAdmin } from '../../services/authService';

const RegisterAdmin = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await registerAdmin(formData);
      toast.success('New Admin registered successfully!');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        phone: '',
        address: ''
      });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to register admin');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex h-screen bg-gray-100'>
      <Sidebar />
      <div className='flex-1 p-10 overflow-y-auto'>
        <div className='max-w-2xl mx-auto'>
          <h1 className='text-3xl font-bold mb-6'>Register New Admin</h1>
          <div className='bg-white p-8 rounded-lg shadow-md'>
            <form onSubmit={handleSubmit} className='space-y-4'>
              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-medium text-gray-700'>First Name</label>
                  <input
                    name='firstName'
                    type='text'
                    required
                    className='mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm'
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-700'>Last Name</label>
                  <input
                    name='lastName'
                    type='text'
                    required
                    className='mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm'
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Email Address</label>
                <input
                  name='email'
                  type='email'
                  required
                  className='mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm'
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Password</label>
                <input
                  name='password'
                  type='password'
                  required
                  className='mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm'
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Phone Number</label>
                <input
                  name='phone'
                  type='text'
                  required
                  className='mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm'
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Address</label>
                <textarea
                  name='address'
                  className='mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm'
                  rows='3'
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>
              <div className='pt-4'>
                <button
                  type='submit'
                  disabled={loading}
                  className='w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300'
                >
                  {loading ? 'Registering...' : 'Register Admin'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterAdmin;
