import React, { useEffect, useState } from 'react';
import { getUserProfile, updateUserProfile } from '../../services/authService';
import { getUserId } from '../../utils/auth';
import Navbar from '../../components/Navbar';
import { User, CreditCard, Calendar } from 'lucide-react';

const MyProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    drivingLicenceNumber: '',
    drivingLicenceExpiry: '',
    drivingLicenceImage: '' // In a real app, handle file upload properly
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const userId = getUserId();
      if (!userId) {
        console.error('No user ID found');
        setLoading(false);
        return;
      }
      
      const response = await getUserProfile(userId);
      const userData = response;
      setUser(userData);
      setFormData({
        drivingLicenceNumber: userData.drivingLicenceNumber || '',
        drivingLicenceExpiry: userData.drivingLicenceExpiry || '',
        drivingLicenceImage: userData.drivingLicenceImage || ''
      });
    } catch (error) {
      console.error('Error fetching profile', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateUserProfile(user.id, formData);
      setIsEditing(false);
      fetchProfile();
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile', error);
      alert('Failed to update profile');
    }
  };

  if (loading) return <div className='text-center mt-20'>Loading...</div>;

  return (
    <div className='min-h-screen bg-gray-100'>
      <Navbar />
      <div className='max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8'>
        <div className='bg-white shadow overflow-hidden sm:rounded-lg'>
          <div className='px-4 py-5 sm:px-6 flex justify-between items-center'>
            <div>
              <h3 className='text-lg leading-6 font-medium text-gray-900'>My Profile</h3>
              <p className='mt-1 max-w-2xl text-sm text-gray-500'>Personal details and driving licence.</p>
            </div>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className='bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700'
              >
                Edit Profile
              </button>
            )}
          </div>
          
          <div className='border-t border-gray-200'>
            <dl>
              <div className='bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6'>
                <dt className='text-sm font-medium text-gray-500'>Full name</dt>
                <dd className='mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2'>{user?.firstName} {user?.lastName}</dd>
              </div>
              <div className='bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6'>
                <dt className='text-sm font-medium text-gray-500'>Email address</dt>
                <dd className='mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2'>{user?.email}</dd>
              </div>
              <div className='bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6'>
                <dt className='text-sm font-medium text-gray-500'>Phone number</dt>
                <dd className='mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2'>{user?.phone}</dd>
              </div>
              
              {isEditing ? (
                <form onSubmit={handleSubmit} className='px-4 py-5 sm:px-6 border-t border-gray-200 bg-gray-50'>
                  <div className='grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6'>
                    <div className='sm:col-span-3'>
                      <label className='block text-sm font-medium text-gray-700'>Driving Licence Number</label>
                      <div className='mt-1'>
                        <input
                          type='text'
                          name='drivingLicenceNumber'
                          value={formData.drivingLicenceNumber}
                          onChange={handleChange}
                          className='shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md p-2'
                        />
                      </div>
                    </div>

                    <div className='sm:col-span-3'>
                      <label className='block text-sm font-medium text-gray-700'>Licence Expiry Date</label>
                      <div className='mt-1'>
                        <input
                          type='date'
                          name='drivingLicenceExpiry'
                          value={formData.drivingLicenceExpiry}
                          onChange={handleChange}
                          className='shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md p-2'
                        />
                      </div>
                    </div>

                    <div className='sm:col-span-6'>
                      <label className='block text-sm font-medium text-gray-700'>Licence Image URL</label>
                      <div className='mt-1'>
                         <input
                          type='text'
                          name='drivingLicenceImage'
                          value={formData.drivingLicenceImage}
                          onChange={handleChange}
                          placeholder='https://example.com/licence.jpg'
                          className='shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md p-2'
                        />
                      </div>
                      <p className='mt-2 text-sm text-gray-500'>For demo purposes, paste an image URL.</p>
                    </div>
                  </div>
                  
                  <div className='mt-4 flex justify-end space-x-3'>
                    <button
                      type='button'
                      onClick={() => setIsEditing(false)}
                      className='bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                    >
                      Cancel
                    </button>
                    <button
                      type='submit'
                      className='inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                    >
                      Save
                    </button>
                  </div>
                </form>
              ) : (
                <>
                   <div className='bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6'>
                    <dt className='text-sm font-medium text-gray-500'>Driving Licence</dt>
                    <dd className='mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2'>
                      {user?.drivingLicenceNumber || 'Not provided'}
                    </dd>
                  </div>
                  <div className='bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6'>
                    <dt className='text-sm font-medium text-gray-500'>Expiry Date</dt>
                    <dd className='mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2'>
                      {user?.drivingLicenceExpiry || 'Not provided'}
                    </dd>
                  </div>
                  <div className='bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6'>
                    <dt className='text-sm font-medium text-gray-500'>Licence Image</dt>
                    <dd className='mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2'>
                      {user?.drivingLicenceImage ? (
                        <img src={user.drivingLicenceImage} alt='Licence' className='h-32 w-auto object-cover rounded' />
                      ) : 'Not provided'}
                    </dd>
                  </div>
                </>
              )}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
