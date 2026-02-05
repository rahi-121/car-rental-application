import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { getCustomerBookings, createOrder, verifyPayment } from '../../services/bookingService';
import { getAllVariants } from '../../services/carService';
import { getUserId } from '../../utils/auth';
import Navbar from '../../components/Navbar';
import { CreditCard, CheckCircle, Clock, XCircle, MapPin, Car, Calendar } from 'lucide-react';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [variants, setVariants] = useState({});
  const [loading, setLoading] = useState(true);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [lastPayment, setLastPayment] = useState(null);
  const [selectedBookingForPayment, setSelectedBookingForPayment] = useState(null);
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    name: '',
    expiry: '',
    cvv: ''
  });

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const userId = getUserId();
      if (!userId) {
        console.error('No user ID found in token');
        setLoading(false);
        return;
      }
      
      // Fetch bookings and variants in parallel
      const [bookingsRes, variantsRes] = await Promise.all([
        getCustomerBookings(userId),
        getAllVariants()
      ]);

      // Create a map of variants for easy lookup
      const variantMap = {};
      if (variantsRes) {
        variantsRes.forEach(v => {
          variantMap[v.id] = v;
        });
      }
      
      setVariants(variantMap);
      setBookings(bookingsRes || []);
    } catch (error) {
      console.error('Error fetching bookings', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePayClick = (booking) => {
    setSelectedBookingForPayment(booking);
    setPaymentModalOpen(true);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (!selectedBookingForPayment) return;

    setProcessingPayment(true);
    try {
      // 1. Create Order
      const orderResponse = await createOrder(selectedBookingForPayment.bookingId);
      const orderId = orderResponse?.razorpayOrderId;

      if (!orderId) {
        throw new Error('Could not generate Razorpay Order ID. Check backend logs.');
      }

      // 2. Verify Payment (Simulating success with backend verify endpoint)
      // In real scenario, we would open Razorpay checkout here.
      // But user asked for simple form UI. So we send payment details + orderId to verify.
      
      const paymentData = {
        razorpayOrderId: orderId,
        razorpayPaymentId: 'pay_test_' + Date.now(), // Simulating payment ID
        razorpaySignature: 'simulated_signature',
        bookingId: selectedBookingForPayment.bookingId
      };

      console.log('Sending Payment Data:', paymentData);
      await verifyPayment(paymentData);
      
      setLastPayment({
        amount: selectedBookingForPayment.totalPrice,
        orderId: orderId,
        paymentId: paymentData.razorpayPaymentId,
        date: new Date().toLocaleString(),
        bookingId: selectedBookingForPayment.bookingId
      });

      toast.success('Payment Successful!');
      setPaymentModalOpen(false);
      setSuccessModalOpen(true);
      fetchBookings(); // Refresh status
    } catch (error) {
      console.error('Payment failed', error);
      const msg = error.response?.data?.message || error.message || 'Payment failed';
      toast.error(msg);
    } finally {
      setProcessingPayment(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'DEACTIVATED': return <span className='bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-sm flex items-center'><Clock className='w-4 h-4 mr-1'/> Pending Approval</span>;
      case 'APPROVED': return <span className='bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm flex items-center'><CheckCircle className='w-4 h-4 mr-1'/> Approved</span>;
      case 'REJECTED': return <span className='bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm flex items-center'><XCircle className='w-4 h-4 mr-1'/> Rejected</span>;
      case 'PAID_AND_CONFIRMED': return <span className='bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm flex items-center'><CheckCircle className='w-4 h-4 mr-1'/> Confirmed</span>;
      default: return <span className='bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-sm'>{status}</span>;
    }
  };

  if (loading) return <div className='text-center mt-20'>Loading...</div>;

  return (
    <div className='min-h-screen bg-gray-100'>
      <Navbar />
      <div className='max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8'>
        <h2 className='text-3xl font-bold text-gray-900 mb-8'>My Bookings</h2>
        
        <div className='bg-white shadow overflow-hidden sm:rounded-md'>
          <ul className='divide-y divide-gray-200'>
            {bookings.length === 0 ? (
                <li className='px-4 py-4 text-center text-gray-500'>No bookings found</li>
            ) : bookings.map((booking) => {
              const variant = variants[booking.carVariantId];
              return (
                <li key={booking.bookingId} className='px-4 py-4 sm:px-6 hover:bg-gray-50'>
                  <div className='flex items-center justify-between'>
                    <div className='flex-1'>
                      <div className='flex items-center justify-between'>
                        <div className='flex flex-col'>
                          <p className='text-sm font-medium text-blue-600 truncate'>
                            Booking #{booking.bookingId}
                          </p>
                          {variant && (
                            <div className='flex items-center mt-1'>
                              <Car className='w-4 h-4 mr-1 text-gray-500' />
                              <span className='text-lg font-bold text-gray-900'>{variant.variantName}</span>
                              <span className='ml-2 text-sm text-gray-500'>({variant.company?.name})</span>
                            </div>
                          )}
                        </div>
                        <div className='ml-2 flex-shrink-0 flex'>
                          {getStatusBadge(booking.status)}
                        </div>
                      </div>
                      <div className='mt-2 sm:flex sm:justify-between'>
                        <div className='sm:flex flex-col'>
                          <div className='flex items-center text-sm text-gray-500'>
                            <Calendar className='w-4 h-4 mr-1' />
                            <span>{new Date(booking.startDate).toLocaleDateString()} to {new Date(booking.endDate).toLocaleDateString()}</span>
                          </div>
                          {variant?.company?.address && (
                            <div className='flex items-start mt-2 text-sm text-blue-700 bg-blue-50 p-2 rounded'>
                              <MapPin className='w-4 h-4 mr-1 mt-0.5' />
                              <span><strong>Pickup Address:</strong> {variant.company.address}</span>
                            </div>
                          )}
                        </div>
                        <div className='mt-2 flex items-center text-sm text-gray-500 sm:mt-0'>
                          <p className='font-bold text-gray-900 text-lg'>Total: ₹{booking.totalPrice}</p>
                        </div>
                      </div>
                    </div>
                    <div className='ml-5 flex-shrink-0'>
                      {booking.status === 'APPROVED' && (
                        <button
                          onClick={() => handlePayClick(booking)}
                          className='inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700'
                        >
                          <CreditCard className='w-4 h-4 mr-2' />
                          Pay Now
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Payment Modal */}
      {paymentModalOpen && (
        <div className='fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50'>
          <div className='bg-white p-8 rounded-lg shadow-xl w-full max-w-md'>
            <h3 className='text-2xl font-bold mb-4'>Payment Details</h3>
            <p className='mb-4 text-gray-600'>Amount to Pay: ₹{selectedBookingForPayment?.totalPrice}</p>
            
            <form onSubmit={handlePaymentSubmit} className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Card Number</label>
                <input 
                  type='text' 
                  required 
                  maxLength='16'
                  className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500'
                  value={paymentDetails.cardNumber}
                  onChange={(e) => setPaymentDetails({...paymentDetails, cardNumber: e.target.value})}
                  placeholder='0000 0000 0000 0000'
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Cardholder Name</label>
                <input 
                  type='text' 
                  required 
                  className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500'
                  value={paymentDetails.name}
                  onChange={(e) => setPaymentDetails({...paymentDetails, name: e.target.value})}
                />
              </div>
              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-medium text-gray-700'>Expiry Date</label>
                  <input 
                    type='text' 
                    required 
                    placeholder='MM/YY'
                    className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500'
                    value={paymentDetails.expiry}
                    onChange={(e) => setPaymentDetails({...paymentDetails, expiry: e.target.value})}
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-700'>CVV</label>
                  <input 
                    type='password' 
                    required 
                    maxLength='3'
                    className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500'
                    value={paymentDetails.cvv}
                    onChange={(e) => setPaymentDetails({...paymentDetails, cvv: e.target.value})}
                  />
                </div>
              </div>
              
              <div className='flex justify-end space-x-3 mt-6'>
                <button 
                  type='button'
                  onClick={() => setPaymentModalOpen(false)}
                  disabled={processingPayment}
                  className='px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 disabled:opacity-50'
                >
                  Cancel
                </button>
                <button 
                  type='submit'
                  disabled={processingPayment}
                  className='px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 flex items-center'
                >
                  {processingPayment ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    `Pay ₹${selectedBookingForPayment?.totalPrice}`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payment Success Modal */}
      {successModalOpen && lastPayment && (
        <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 backdrop-blur-sm'>
          <div className='bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all animate-in fade-in zoom-in duration-300'>
            <div className='bg-green-500 p-8 flex flex-col items-center justify-center text-white'>
              <div className='bg-white p-3 rounded-full mb-4 shadow-lg'>
                <CheckCircle className='w-12 h-12 text-green-500' />
              </div>
              <h3 className='text-2xl font-bold'>Payment Successful</h3>
              <p className='text-green-100 mt-1'>Thank you for your payment!</p>
            </div>
            
            <div className='p-6 space-y-4'>
              <div className='flex justify-between items-center border-b pb-3'>
                <span className='text-gray-500 text-sm'>Amount Paid</span>
                <span className='text-lg font-bold text-gray-900'>₹{lastPayment.amount}</span>
              </div>
              <div className='flex justify-between items-center border-b pb-3'>
                <span className='text-gray-500 text-sm'>Booking ID</span>
                <span className='text-gray-900 font-medium'>#{lastPayment.bookingId}</span>
              </div>
              <div className='flex justify-between items-center border-b pb-3'>
                <span className='text-gray-500 text-sm'>Order ID</span>
                <span className='text-gray-900 font-medium text-xs truncate max-w-[150px]' title={lastPayment.orderId}>
                  {lastPayment.orderId}
                </span>
              </div>
              <div className='flex justify-between items-center border-b pb-3'>
                <span className='text-gray-500 text-sm'>Transaction ID</span>
                <span className='text-gray-900 font-medium text-xs truncate max-w-[150px]' title={lastPayment.paymentId}>
                  {lastPayment.paymentId}
                </span>
              </div>
              <div className='flex justify-between items-center pb-3'>
                <span className='text-gray-500 text-sm'>Date & Time</span>
                <span className='text-gray-900 font-medium text-sm'>{lastPayment.date}</span>
              </div>

              <button
                onClick={() => setSuccessModalOpen(false)}
                className='w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-colors shadow-md mt-4'
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
