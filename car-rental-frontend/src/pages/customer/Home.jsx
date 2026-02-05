import React, { useEffect, useState } from 'react';
import { getAllVariants } from '../../services/carService';
import { createBooking, checkCarAvailability, getBookedDates } from '../../services/bookingService';
import { getUserId, isAuthenticated, getUserRole } from '../../utils/auth';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Calendar, Fuel, Users, Wind, ShieldCheck, Clock, MapPin, Star } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const Home = () => {
  const [variants, setVariants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [bookingDates, setBookingDates] = useState({ startDate: '', endDate: '' });
  const [bookedDates, setBookedDates] = useState([]);
  const [isAvailable, setIsAvailable] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedVariant && bookingDates.startDate && bookingDates.endDate) {
      const verifyAvailability = async () => {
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
      verifyAvailability();
    }
  }, [bookingDates, selectedVariant]);

  useEffect(() => {
    fetchVariants();
  }, []);

  const fetchVariants = async () => {
    try {
      console.log('Home: Fetching variants...');
      const response = await getAllVariants();
      console.log('Home: Fetched variants response:', response);
      if (response && response.length > 0) {
        console.log('Home: First variant:', response[0]);
      } else {
        console.log('Home: Response is empty or not an array');
      }
      setVariants(response || []);
    } catch (error) {
      console.error('Home: Error fetching variants', error);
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

    if (!isAvailable) {
      alert('Sorry, this car is already booked for the selected dates. Please try different dates.');
      return;
    }

    setBookingLoading(true);
    try {
      const userId = getUserId();
      
      if (!userId) {
          alert('User ID not found. Please relogin.');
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
    }
  };

  if (loading) return <div className='flex justify-center items-center min-h-screen'>
    <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600'></div>
  </div>;

  return (
    <div className='min-h-screen bg-gray-50'>
      <Navbar />
      
      {/* Hero Section */}
      <section className='relative bg-blue-700 text-white overflow-hidden'>
        <div className='absolute inset-0 bg-black opacity-40'></div>
        <div className='relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 flex flex-col items-center text-center'>
          <div className='mb-6 flex items-center space-x-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30'>
            <MapPin className='w-5 h-5 text-blue-300' />
            <span className='font-bold tracking-wider uppercase text-sm'>Available in Pune City</span>
          </div>
          <h1 className='text-5xl md:text-6xl font-extrabold mb-6 tracking-tight'>
            🚗 Car Rental Service
          </h1>
          <p className='text-xl md:text-2xl mb-10 max-w-2xl text-blue-100'>
            Experience freedom with our premium car rental service in Pune. Choose from a wide range of luxury and economy cars tailored for your needs.
          </p>
          <div className='flex space-x-4'>
            <Link to='/cars' className='bg-white text-blue-700 px-8 py-3 rounded-full font-bold text-lg hover:bg-blue-50 transition shadow-lg'>
              Browse Cars
            </Link>
            {!isAuthenticated() && (
              <Link to='/register' className='bg-blue-600 border-2 border-white text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-blue-700 transition'>
                Sign Up Now
              </Link>
            )}
          </div>
        </div>
        
        {/* Abstract Background Decoration */}
        <div className='absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-gray-50 to-transparent'></div>
      </section>

      {/* Features Section */}
      <section className='py-20 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl font-extrabold text-gray-900 sm:text-4xl'>
              Why Choose CarRental?
            </h2>
            <div className='mt-4 h-1 w-20 bg-blue-600 mx-auto'></div>
          </div>
          
          <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>
            <div className='flex flex-col items-center p-6 text-center group hover:bg-blue-50 rounded-xl transition'>
              <div className='p-4 bg-blue-100 text-blue-600 rounded-full mb-6 group-hover:bg-blue-600 group-hover:text-white transition'>
                <ShieldCheck className='w-8 h-8' />
              </div>
              <h3 className='text-xl font-bold mb-3'>Safe & Secure</h3>
              <p className='text-gray-600'>All our vehicles are regularly maintained and go through a rigorous 50-point safety check.</p>
            </div>
            
            <div className='flex flex-col items-center p-6 text-center group hover:bg-blue-50 rounded-xl transition'>
              <div className='p-4 bg-blue-100 text-blue-600 rounded-full mb-6 group-hover:bg-blue-600 group-hover:text-white transition'>
                <Clock className='w-8 h-8' />
              </div>
              <h3 className='text-xl font-bold mb-3'>Quick Booking</h3>
              <p className='text-gray-600'>Book your favorite car in less than 2 minutes with our streamlined online reservation system.</p>
            </div>
            
            <div className='flex flex-col items-center p-6 text-center group hover:bg-blue-50 rounded-xl transition'>
              <div className='p-4 bg-blue-100 text-blue-600 rounded-full mb-6 group-hover:bg-blue-600 group-hover:text-white transition'>
                <MapPin className='w-8 h-8' />
              </div>
              <h3 className='text-xl font-bold mb-3'>Pickup Point</h3>
              <p className='text-gray-600'>Pick up and drop off your car at our designated address in Pune. Location details provided with every car.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Car Listing Section */}
      <section id='cars' className='py-20 bg-gray-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-end mb-12'>
            <div>
              <h2 className='text-3xl font-extrabold text-gray-900'>Our Featured Fleet</h2>
              <p className='text-gray-600 mt-2'>Explore our most popular rental choices</p>
            </div>
            <Link to='/cars' className='text-blue-600 font-semibold hover:underline'>View All Cars →</Link>
          </div>
          
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {variants.length > 0 ? (
              variants.slice(0, 6).map((variant) => (
                <div key={variant.id} className='bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1'>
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
                  
                  <div className='p-6'>
                    <div className='flex justify-between items-start mb-4'>
                      <div>
                        <h3 className='text-xl font-bold text-gray-900'>{variant.variantName}</h3>
                        <p className='text-gray-500 text-sm'>{variant.company?.name || 'Premium Series'}</p>
                        {variant.company?.address && (
                          <div className='flex items-center text-xs text-blue-600 mt-1'>
                            <MapPin className='w-3 h-3 mr-1' />
                            <span>Pickup: {variant.company.address}</span>
                          </div>
                        )}
                      </div>
                      <div className='flex items-center text-yellow-500'>
                        <Star className='w-4 h-4 fill-current' />
                        <span className='ml-1 text-sm font-bold text-gray-700'>4.8</span>
                      </div>
                    </div>
                    
                    <div className='grid grid-cols-2 gap-4 mb-6'>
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
              ))
            ) : (
              <div className='col-span-full text-center py-10 text-gray-500'>
                No cars available at the moment. Please check back later.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className='py-20 bg-white'>
        <div className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='bg-blue-600 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl'>
            <div className='relative z-10'>
              <h2 className='text-3xl md:text-4xl font-extrabold mb-6'>Ready to hit the road?</h2>
              <p className='text-blue-100 text-lg mb-10 max-w-xl mx-auto'>
                Join thousands of happy travelers who trust us for their journey. Create an account today and get 10% off your first rental.
              </p>
              <div className='flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4'>
                <Link to='/register' className='bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition'>
                  Get Started
                </Link>
                <Link to='/login' className='bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition'>
                  Login
                </Link>
              </div>
            </div>
            {/* Background elements */}
            <div className='absolute -top-24 -right-24 w-64 h-64 bg-blue-500 rounded-full opacity-20'></div>
            <div className='absolute -bottom-24 -left-24 w-64 h-64 bg-blue-400 rounded-full opacity-20'></div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Booking Modal (Simplified for landing page) */}
      {selectedVariant && (
        <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm'>
          <div className='bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative'>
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
                  className='w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg disabled:bg-blue-300'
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

export default Home;