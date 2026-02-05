import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { getAllVariants } from '../../services/carService';
import { Users, Fuel, Wind, ShieldCheck, MapPin, Star } from 'lucide-react';

const AdminDashboard = () => {
  const [variants, setVariants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVariants = async () => {
      try {
        const response = await getAllVariants();
        setVariants(response || []);
      } catch (error) {
        console.error('Error fetching variants', error);
      } finally {
        setLoading(false);
      }
    };
    fetchVariants();
  }, []);

  return (
    <div className='flex h-screen bg-gray-100 overflow-hidden'>
      <Sidebar />
      <div className='flex-1 p-10 overflow-y-auto'>
        <h1 className='text-3xl font-bold mb-6'>Admin Dashboard</h1>
        
        {/* Stats Section */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-10'>
          <div className='bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500'>
            <h2 className='text-xl font-semibold mb-2'>Total Car Models</h2>
            <p className='text-3xl font-bold text-blue-600'>{variants.length}</p>
          </div>
          <div className='bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500'>
            <h2 className='text-xl font-semibold mb-2'>System Status</h2>
            <p className='text-3xl font-bold text-green-600'>Active</p>
          </div>
          <div className='bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500'>
            <h2 className='text-xl font-semibold mb-2'>Admin Role</h2>
            <p className='text-3xl font-bold text-orange-600'>Verified</p>
          </div>
        </div>

        {/* Car Listing Section for Admin View Only */}
        <div className='mt-10'>
          <div className='flex justify-between items-center mb-6'>
            <h2 className='text-2xl font-bold'>Current Fleet (View Only)</h2>
            <span className='bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium'>
              {variants.length} Models Available
            </span>
          </div>
          
          {loading ? (
            <div className='flex justify-center py-20'>
              <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600'></div>
            </div>
          ) : (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
              {variants.length > 0 ? (
                variants.map((variant) => (
                  <div key={variant.id} className='bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300'>
                    <div className='relative'>
                      <img 
                        src={variant.imageUrl || 'https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format&fit=crop&w=800&q=80'} 
                        alt={variant.variantName} 
                        className='w-full h-48 object-cover'
                      />
                      <div className='absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-blue-600 font-bold text-sm shadow-sm'>
                        ₹{variant.rentPerDay}/day
                      </div>
                    </div>
                    
                    <div className='p-5'>
                      <div className='flex justify-between items-start mb-3'>
                        <div>
                          <h3 className='text-lg font-bold text-gray-900'>{variant.variantName}</h3>
                          <p className='text-gray-500 text-xs'>{variant.company?.name || 'Premium Series'}</p>
                        </div>
                        <div className='flex items-center text-yellow-500'>
                          <Star className='w-3 h-3 fill-current' />
                          <span className='ml-1 text-xs font-bold text-gray-700'>4.8</span>
                        </div>
                      </div>
                      
                      <div className='grid grid-cols-2 gap-3 mb-4'>
                        <div className='flex items-center text-gray-600 text-xs'>
                          <Users className='w-3 h-3 mr-2 text-blue-500' />
                          <span>{variant.seatCapacity} Seats</span>
                        </div>
                        <div className='flex items-center text-gray-600 text-xs'>
                          <Fuel className='w-3 h-3 mr-2 text-blue-500' />
                          <span>{variant.fuelType}</span>
                        </div>
                        <div className='flex items-center text-gray-600 text-xs'>
                          <Wind className='w-3 h-3 mr-2 text-blue-500' />
                          <span>{variant.acType === 'AC' ? 'AC' : 'Non-AC'}</span>
                        </div>
                        <div className='flex items-center text-gray-600 text-xs'>
                          <ShieldCheck className='w-3 h-3 mr-2 text-blue-500' />
                          <span>Insured</span>
                        </div>
                      </div>

                      <div className='pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 italic'>
                        <div className='flex items-center'>
                          <MapPin className='w-3 h-3 mr-1' />
                          <span className='truncate max-w-[150px]'>{variant.company?.address || 'Pune City'}</span>
                        </div>
                        <span className='font-medium text-blue-500 not-italic'>Admin View</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className='col-span-full text-center py-10 text-gray-500'>
                  No cars found in the database.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;