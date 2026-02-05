import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import { addVariant, getAllCompanies } from '../../services/carService';

const AddVariant = () => {
  const [companies, setCompanies] = useState([]);
  const [formData, setFormData] = useState({
    variantName: '',
    description: '',
    modelNumber: '',
    fuelType: 'PETROL',
    acType: 'AC',
    seatCapacity: 4,
    rentPerDay: '',
    imageUrl: '',
    companyId: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await getAllCompanies();
      setCompanies(response || []);
    } catch (error) {
      console.error('Error fetching companies', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await addVariant(formData);
      console.log('Add Variant Response:', response);
      alert('Car Variant added successfully!');
      setFormData({
        variantName: '',
        description: '',
        modelNumber: '',
        fuelType: 'PETROL',
        acType: 'AC',
        seatCapacity: 4,
        rentPerDay: '',
        imageUrl: '',
        companyId: ''
      });
    } catch (error) {
      console.error('Add Variant Error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to add variant';
      alert(`Error: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex h-screen bg-gray-100'>
      <Sidebar />
      <div className='flex-1 p-10 overflow-y-auto'>
        <h1 className='text-3xl font-bold mb-6'>Add Car Variant</h1>
        <div className='bg-white p-8 rounded-lg shadow-md max-w-3xl'>
          <form onSubmit={handleSubmit} className='space-y-6'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Company</label>
                <select
                  name='companyId'
                  required
                  className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500'
                  value={formData.companyId}
                  onChange={handleChange}
                >
                  <option value=''>Select Company</option>
                  {companies.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Variant Name</label>
                <input type='text' name='variantName' required value={formData.variantName} onChange={handleChange} className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3' />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Model Number</label>
                <input type='text' name='modelNumber' required value={formData.modelNumber} onChange={handleChange} className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3' />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Fuel Type</label>
                <select name='fuelType' value={formData.fuelType} onChange={handleChange} className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3'>
                  <option value='PETROL'>Petrol</option>
                  <option value='DIESEL'>Diesel</option>
                  <option value='ELECTRIC'>Electric</option>
                </select>
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700'>AC Type</label>
                <select name='acType' value={formData.acType} onChange={handleChange} className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3'>
                  <option value='AC'>AC</option>
                  <option value='NON_AC'>Non-AC</option>
                </select>
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Seat Capacity</label>
                <input type='number' name='seatCapacity' required value={formData.seatCapacity} onChange={handleChange} className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3' />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Rent Per Day (₹)</label>
                <input type='number' name='rentPerDay' required value={formData.rentPerDay} onChange={handleChange} className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3' />
              </div>
              <div className='md:col-span-2'>
                <label className='block text-sm font-medium text-gray-700'>Image URL</label>
                <input type='text' name='imageUrl' required value={formData.imageUrl} onChange={handleChange} className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3' placeholder='https://example.com/car.jpg' />
              </div>
              <div className='md:col-span-2'>
                <label className='block text-sm font-medium text-gray-700'>Description</label>
                <textarea rows='3' name='description' value={formData.description} onChange={handleChange} className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3' />
              </div>
            </div>
            <button 
              type='submit' 
              disabled={loading}
              className='w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300'
            >
              {loading ? 'Adding...' : 'Add Variant'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddVariant;