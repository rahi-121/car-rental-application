import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import { addCar, getAllVariants } from '../../services/carService';

const AddCar = () => {
  const [variants, setVariants] = useState([]);
  const [variantId, setVariantId] = useState('');
  const [regNo, setRegNo] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchVariants();
  }, []);

  const fetchVariants = async () => {
    try {
      const response = await getAllVariants();
      setVariants(response || []);
    } catch (error) {
      console.error('Error fetching variants', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await addCar(variantId, regNo);
      console.log('Add Car Response:', response);
      alert('Physical Car added successfully!');
      setRegNo('');
      setVariantId('');
    } catch (error) {
      console.error('Add Car Error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to add car';
      alert(`Error: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex h-screen bg-gray-100'>
      <Sidebar />
      <div className='flex-1 p-10 overflow-y-auto'>
        <h1 className='text-3xl font-bold mb-6'>Add Physical Car</h1>
        <div className='bg-white p-8 rounded-lg shadow-md max-w-2xl'>
          <form onSubmit={handleSubmit} className='space-y-6'>
            <div>
              <label className='block text-sm font-medium text-gray-700'>Select Car Variant</label>
              <select
                required
                className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500'
                value={variantId}
                onChange={(e) => setVariantId(e.target.value)}
              >
                <option value=''>Select Variant</option>
                {variants.map(v => (
                  <option key={v.id} value={v.id}>{v.variantName} - {v.modelNumber}</option>
                ))}
              </select>
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700'>Registration Number</label>
              <input 
                type='text' 
                required 
                className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500'
                value={regNo}
                onChange={(e) => setRegNo(e.target.value)}
                placeholder='MH-12-AB-1234'
              />
            </div>
            <button 
              type='submit' 
              disabled={loading}
              className='w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300'
            >
              {loading ? 'Adding...' : 'Add Car'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCar;