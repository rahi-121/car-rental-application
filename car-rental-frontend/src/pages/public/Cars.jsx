import React, { useEffect, useState } from 'react';
import { getAllVariants } from '../../services/carService';
import { createBooking, checkCarAvailability, getBookedDates } from '../../services/bookingService';
import { isAuthenticated, getUserId, getUserRole } from '../../utils/auth';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Fuel, Users, Wind, Star, ShieldCheck, Search, Filter, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cars = () => {
  const [variants, setVariants] = useState([]);
  const [filteredVariants, setFilteredVariants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [bookingDates, setBookingDates] = useState({ startDate: '', endDate: '' });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookedDates, setBookedDates] = useState([]);
  const [isAvailable, setIsAvailable] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedVariant && bookingDates.startDate && bookingDates.endDate) {
      checkAvailability();
    }
  }, [bookingDates, selectedVariant]);

  const checkAvailability = async () => {
    try {
      const available = await checkCarAvailability(
        selectedVariant.id,
        bookingDates.startDate,
        bookingDates.endDate
      );
      setIsAvailable(available);
    } catch (error) {
      console.error('Error checking availability', error);
    }
  };

  useEffect(() => {
    fetchVariants();
  }, []);

  useEffect(() => {
    console.log('Filtering variants...', variants.length);
    const filtered = variants.filter(v => {
      if (!v) return false;
      const nameMatch = (v.variantName?.toLowerCase() || '').includes(searchTerm.toLowerCase());
      const companyMatch = (v.company?.name?.toLowerCase() || '').includes(searchTerm.toLowerCase());
      const descMatch = (v.description?.toLowerCase() || '').includes(searchTerm.toLowerCase());
      return nameMatch || companyMatch || descMatch;
    });
    console.log('Filtered count:', filtered.length);
    setFilteredVariants(filtered);
  }, [searchTerm, variants]);

  const fetchVariants = async () => {
    try {
      console.log('Fetching variants...');
      const response = await getAllVariants();
      console.log('Fetched variants response:', response);
      if (response && response.length > 0) {
        console.log('First variant structure:', response[0]);
      } else {
        console.log('Response is empty or not an array');
      }
      setVariants(response || []);
      setFilteredVariants(response || []);
    } catch (error) {
      console.error('Error fetching variants:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookClick = async (variant) => {
    if (!isAuthenticated()) {
      alert('Please login to book a car');
      navigate('/login');
      return;
    }
    setSelectedVariant(variant);
    // Fetch booked dates for this variant
    try {
      const dates = await getBookedDates(variant.id);
      setBookedDates(dates || []);
    } catch (error) {
      console.error('Error fetching booked dates', error);
    }
  };

  const handleConfirmBooking = async () => {
    if (!bookingDates.startDate || !bookingDates.endDate) {
      alert('Please select start and end dates');
      return;
    }

    setBookingLoading(true);
    try {
      if (!isAvailable) {
        alert('Sorry, this car is already booked for the selected dates. Please try different dates.');
        setBookingLoading(false);
        return;
      }

      const userId = getUserId();
      
      if (!userId) {
          alert('User ID not found. Please relogin.');
          navigate('/login');
          return;
      }

      const bookingData = {
        carVariantId: selectedVariant.id,
        startDate: bookingDates.startDate,
        endDate: bookingDates.endDate,
        pricePerDay: selectedVariant.rentPerDay
      };

      await createBooking(userId, bookingData);
      alert('Booking request sent successfully! Wait for admin approval.');
      setSelectedVariant(null);
      navigate('/customer/my-bookings');
    } catch (error) {
      console.error('Booking Error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Booking failed';
      alert(`Error: ${errorMessage}`);
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return (
    <div className='flex justify-center items-center min-h-screen'>
      <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600'></div>
    </div>
  );

  return (
    <div className='min-h-screen bg-gray-50 flex flex-col'>
      <Navbar />
      
      <div className='flex-grow'>
        {/* Header Section */}
        <div className='bg-white border-b'>
          <div className='max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8'>
            <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
              <div>
                <h1 className='text-3xl font-extrabold text-gray-900'>Explore Our Fleet</h1>
                <p className='mt-2 text-gray-600'>Choose from our wide range of premium vehicles in Pune City.</p>
              </div>
              <div className='bg-blue-50 px-4 py-2 rounded-lg border border-blue-100'>
                <span className='text-blue-700 font-bold'>{filteredVariants.length}</span>
                <span className='text-blue-600 ml-1'>Cars Available</span>
              </div>
            </div>
            
            {/* Search and Filter Bar */}
            <div className='mt-8 flex flex-col md:flex-row gap-4'>
              <div className='relative flex-grow'>
                <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                  <Search className='h-5 w-5 text-gray-400' />
                </div>
                <input
                  type='text'
                  className='block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all'
                  placeholder='Search by car name or brand...'
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className='inline-flex items-center px-6 py-3 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'>
                <Filter className='h-5 w-5 mr-2 text-gray-400' />
                Filters
              </button>
            </div>
          </div>
        </div>

        {/* Cars Grid */}
        <div className='max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8'>
          {filteredVariants.length > 0 ? (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
              {filteredVariants.map((variant) => {
                try {
                  return (
                    <div key={variant.id} className='bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col'>
                      <div className='relative'>
                        <img 
                          src={variant.imageUrl || 'https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format&fit=crop&w=800&q=80'} 
                          alt={variant.variantName} 
                          className='w-full h-56 object-cover'
                          onError={(e) => {
                            e.target.onerror = null; 
                            e.target.src = 'https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format&fit=crop&w=800&q=80';
                          }}
                        />
                        <div className='absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-blue-600 font-bold text-sm shadow-sm'>
                          ₹{variant.rentPerDay}/day
                        </div>
                      </div>
                      
                      <div className='p-6 flex-grow flex flex-col'>
                        <div className='flex justify-between items-start mb-4'>
                          <div>
                            <h3 className='text-xl font-bold text-gray-900'>{variant.variantName}</h3>
                            <p className='text-gray-500 text-sm'>{variant.company?.name || 'Premium Series'}</p>
                            {variant.company?.address && (
                              <p className='text-blue-600 text-[10px] mt-1 italic'>Pickup: {variant.company.address}</p>
                            )}
                          </div>
                          <div className='flex items-center text-yellow-500'>
                            <Star className='w-4 h-4 fill-current' />
                            <span className='ml-1 text-sm font-bold text-gray-700'>4.8</span>
                          </div>
                        </div>
                        
                        <p className='text-gray-600 text-sm mb-6 line-clamp-2'>{variant.description}</p>
                        
                        <div className='grid grid-cols-2 gap-4 mb-6 mt-auto'>
                          <div className='flex items-center text-gray-600 text-sm'>
                            <Users className='w-4 h-4 mr-2 text-blue-500' />
                            <span>{variant.seatCapacity} Seats</span>
                          </div>
                          <div className='flex items-center text-gray-600 text-sm'>
                            <Fuel className='w-4 h-4 mr-2 text-blue-500' />
                            <span>{variant.fuelType}</span>
                          </div>
                          <div className='flex items-center text-gray-600 text-sm'>
                            <Wind className='w-4 h-4 mr-2 text-blue-500' />
                            <span>{variant.acType === 'AC' ? 'Air Conditioned' : 'Non-AC'}</span>
                          </div>
                          <div className='flex items-center text-gray-600 text-sm'>
                            <ShieldCheck className='w-4 h-4 mr-2 text-blue-500' />
                            <span>Insured</span>
                          </div>
                        </div>
                        
                        {(getUserRole() !== 'ROLE_ADMIN' && getUserRole() !== 'ADMIN') && (
                          <button 
                            onClick={() => handleBookClick(variant)}
                            className='w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-md active:scale-95'
                          >
                            Rent This Car
                          </button>
                        )}
                      </div>
                    </div>
                  );
                } catch (err) {
                  console.error('Error rendering variant card:', variant, err);
                  return <div className='p-4 border border-red-200 bg-red-50 rounded-xl'>Error loading car card</div>;
                }
              })}
            </div>
          ) : (
            <div className='text-center py-20'>
              <div className='inline-flex items-center justify-center p-4 bg-gray-100 rounded-full mb-4'>
                <Search className='h-12 w-12 text-gray-400' />
              </div>
              <h3 className='text-xl font-bold text-gray-900'>No cars found</h3>
              <p className='text-gray-500 mt-2'>Try adjusting your search or filters to find what you're looking for.</p>
              <button 
                onClick={() => setSearchTerm('')}
                className='mt-6 text-blue-600 font-semibold hover:underline'
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />

      {/* Booking Modal */}
      {selectedVariant && (
        <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm'>
          <div className='bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-in fade-in zoom-in duration-200'>
            <button 
              onClick={() => {
                setSelectedVariant(null);
                setBookedDates([]);
                setIsAvailable(true);
                setBookingDates({ startDate: '', endDate: '' });
              }}
              className='absolute top-4 right-4 text-gray-400 hover:text-gray-600'
            >
              ✕
            </button>
            <h2 className='text-2xl font-bold mb-6'>Complete Booking</h2>
            
            {/* Booked Dates Info */}
            {bookedDates.length > 0 && (
              <div className='mb-6 p-4 bg-orange-50 border border-orange-200 rounded-xl'>
                <h3 className='text-sm font-bold text-orange-800 mb-2 flex items-center'>
                  <Clock className='w-4 h-4 mr-2' />
                  Already Booked Dates:
                </h3>
                <div className='space-y-1'>
                  {bookedDates.map((b, i) => (
                    <p key={i} className='text-xs text-orange-700 font-medium'>
                      • {b.startDate} to {b.endDate}
                    </p>
                  ))}
                </div>
              </div>
            )}

            <div className='space-y-6'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Start Date</label>
                <input 
                  type='date' 
                  className='w-full border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 p-3 bg-gray-50'
                  value={bookingDates.startDate}
                  onChange={(e) => setBookingDates({...bookingDates, startDate: e.target.value})}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>End Date</label>
                <input 
                  type='date' 
                  className='w-full border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 p-3 bg-gray-50'
                  value={bookingDates.endDate}
                  onChange={(e) => setBookingDates({...bookingDates, endDate: e.target.value})}
                  min={bookingDates.startDate || new Date().toISOString().split('T')[0]}
                />
              </div>

              {!isAvailable && bookingDates.startDate && bookingDates.endDate && (
                <div className='p-3 bg-red-50 border border-red-200 rounded-lg flex items-center text-red-700 text-sm font-bold animate-pulse'>
                  <span className='mr-2'>⚠️</span>
                  Not available for these dates!
                </div>
              )}

              <div className='pt-4'>
                <div className='flex justify-between items-center mb-6 text-lg'>
                  <span className='text-gray-600'>Total Rent</span>
                  <span className='font-bold text-blue-600'>₹{selectedVariant.rentPerDay} / day</span>
                </div>
                <button 
                  onClick={handleConfirmBooking}
                  disabled={bookingLoading}
                  className='w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg active:scale-95 disabled:bg-blue-300 disabled:cursor-not-allowed'
                >
                  {bookingLoading ? 'Processing...' : 'Confirm Reservation'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cars;
