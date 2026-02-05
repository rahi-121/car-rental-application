import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { addCompany } from '../../services/carService';

const AddCompany = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await addCompany({ name, description, address });
      console.log('Add Company Response:', response);
      alert('Company added successfully!');
      setName('');
      setDescription('');
      setAddress('');
    } catch (error) {
      console.error('Add Company Error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to add company';
      alert(`Error: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex h-screen bg-gray-100'>
      <Sidebar />
      <div className='flex-1 p-10 overflow-y-auto'>
        <h1 className='text-3xl font-bold mb-6'>Add Company</h1>
        <div className='bg-white p-8 rounded-lg shadow-md max-w-2xl'>
          <form onSubmit={handleSubmit} className='space-y-6'>
            <div>
              <label className='block text-sm font-medium text-gray-700'>Company Name</label>
              <input 
                type='text' 
                required 
                className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500'
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700'>Description</label>
              <textarea 
                rows='4'
                className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500'
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700'>Pickup & Return Address (for Customers)</label>
              <textarea 
                rows='3'
                required
                placeholder='Enter the full address where customers should pick up and return cars'
                className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500'
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
            <button 
              type='submit' 
              disabled={loading}
              className='w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300'
            >
              {loading ? 'Adding...' : 'Add Company'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCompany;