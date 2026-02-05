import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { getAllBookings, approveBooking, rejectBooking } from '../../services/bookingService';
import { getAvailableCars, getAllVariants } from '../../services/carService';
import { Check, X, Car } from 'lucide-react';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [variants, setVariants] = useState({});
  const [loading, setLoading] = useState(true);
  const [approvalModalOpen, setApprovalModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [availableCars, setAvailableCars] = useState([]);
  const [selectedCarId, setSelectedCarId] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const [bookingsRes, variantsRes] = await Promise.all([
        getAllBookings(),
        getAllVariants()
      ]);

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

  const handleApproveClick = async (booking) => {
    setSelectedBooking(booking);
    try {
      const response = await getAvailableCars(booking.carVariantId);
      setAvailableCars(response || []);
      setApprovalModalOpen(true);
    } catch (error) {
      console.error('Error fetching available cars', error);
      alert('Failed to fetch available cars for this variant');
    }
  };

  const confirmApproval = async () => {
    if (!selectedCarId) {
      alert('Please select a car to assign');
      return;
    }
    try {
      await approveBooking(selectedBooking.bookingId, selectedCarId);
      alert('Booking approved successfully');
      setApprovalModalOpen(false);
      fetchBookings();
    } catch (error) {
      console.error('Error approving booking', error);
      alert('Failed to approve booking');
    }
  };

  const handleReject = async (bookingId) => {
    if (!window.confirm('Are you sure you want to reject this booking?')) return;
    try {
      await rejectBooking(bookingId);
      alert('Booking rejected');
      fetchBookings();
    } catch (error) {
      console.error('Error rejecting booking', error);
      alert('Failed to reject booking');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'DEACTIVATED': return <span className='bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-semibold'>Pending Approval</span>;
      case 'APPROVED': return <span className='bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold'>Approved</span>;
      case 'REJECTED': return <span className='bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-semibold'>Rejected</span>;
      case 'PAID_AND_CONFIRMED': return <span className='bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-semibold'>Confirmed</span>;
      default: return <span className='bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-semibold'>{status}</span>;
    }
  };

  if (loading) return <div className='flex h-screen items-center justify-center'>Loading...</div>;

  return (
    <div className='flex h-screen bg-gray-100'>
      <Sidebar />
      <div className='flex-1 p-10 overflow-y-auto'>
        <h1 className='text-3xl font-bold mb-6'>Manage Bookings</h1>
        <div className='bg-white shadow overflow-hidden sm:rounded-lg'>
          <table className='min-w-full divide-y divide-gray-200'>
            <thead className='bg-gray-50'>
              <tr>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>ID</th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Customer ID</th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Car Variant</th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Dates</th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Status</th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Actions</th>
              </tr>
            </thead>
            <tbody className='bg-white divide-y divide-gray-200'>
              {bookings.map((booking) => (
                <tr key={booking.bookingId}>
                  <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>{booking.bookingId}</td>
                  <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono'>{booking.customerId}</td>
                  <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
                    {variants[booking.carVariantId] ? (
                      <div className='flex flex-col'>
                        <span className='font-bold'>{variants[booking.carVariantId].variantName}</span>
                        <span className='text-xs text-gray-500'>{variants[booking.carVariantId].company?.name}</span>
                      </div>
                    ) : booking.carVariantId}
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
                    {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>{getStatusBadge(booking.status)}</td>
                  <td className='px-6 py-4 whitespace-nowrap text-sm font-medium'>
                    {booking.status === 'DEACTIVATED' && (
                      <div className='flex space-x-2'>
                        <button onClick={() => handleApproveClick(booking)} className='text-green-600 hover:text-green-900'><Check className='w-5 h-5' /></button>
                        <button onClick={() => handleReject(booking.bookingId)} className='text-red-600 hover:text-red-900'><X className='w-5 h-5' /></button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approval Modal */}
      {approvalModalOpen && (
        <div className='fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50'>
          <div className='bg-white p-8 rounded-lg shadow-xl w-full max-w-md'>
            <h3 className='text-2xl font-bold mb-4'>Assign Car for Booking #{selectedBooking?.bookingId}</h3>
            
            {availableCars.length === 0 ? (
              <p className='text-red-500 mb-4'>No physical cars available for this variant.</p>
            ) : (
              <div className='mb-4'>
                <label className='block text-sm font-medium text-gray-700'>Select Physical Car</label>
                <select 
                  className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500'
                  value={selectedCarId}
                  onChange={(e) => setSelectedCarId(e.target.value)}
                >
                  <option value=''>Select Car</option>
                  {availableCars.map(car => (
                    <option key={car.id} value={car.id}>{car.registrationNumber}</option>
                  ))}
                </select>
              </div>
            )}

            <div className='flex justify-end space-x-3 mt-6'>
              <button 
                onClick={() => setApprovalModalOpen(false)}
                className='px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300'
              >
                Cancel
              </button>
              <button 
                onClick={confirmApproval}
                disabled={availableCars.length === 0}
                className='px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-green-300'
              >
                Confirm Approval
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bookings;
