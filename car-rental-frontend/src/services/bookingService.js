import { bookingApi, paymentApi } from './api';

// Booking Service (port 8083)
// Controllers:
// - CustomerController @ /api/customer/bookings
//   • POST /{customerId}   -> create booking (returns ApiResponse<BookingResponseDTO>)
//   • GET  /{customerId}   -> list bookings for customer (ApiResponse<List<BookingResponseDTO>>)
// - AdminController    @ /api/admin/bookings
//   • GET  /             -> list all bookings
//   • PUT  /{bookingId}/approve?assignedCarId=... -> approve and assign car
//   • PUT  /{bookingId}/reject  -> reject booking
// All functions return the ApiResponse wrapper from backend.
// Customer APIs
export const createBooking = async (userId, bookingData) => {
  const response = await bookingApi.post(`/customer/bookings/${userId}`, bookingData);
  return response.data?.data;
};

export const getCustomerBookings = async (userId) => {
  const response = await bookingApi.get(`/customer/bookings/${userId}`);
  return response.data?.data;
};

export const checkCarAvailability = async (carVariantId, startDate, endDate) => {
  const response = await bookingApi.get(`/customer/bookings/availability/check`, {
    params: { carVariantId, startDate, endDate }
  });
  return response.data?.data; // returns true if available, false otherwise
};

export const getBookedDates = async (carVariantId) => {
  const response = await bookingApi.get(`/customer/bookings/availability/booked-dates/${carVariantId}`);
  return response.data?.data; // returns list of bookings
};

// Admin APIs
export const getAllBookings = async () => {
  const response = await bookingApi.get('/admin/bookings');
  return response.data?.data;
};

export const approveBooking = async (bookingId, carId) => {
  const response = await bookingApi.put(`/admin/bookings/${bookingId}/approve?assignedCarId=${carId}`);
  return response.data?.data;
};

export const rejectBooking = async (bookingId) => {
  const response = await bookingApi.put(`/admin/bookings/${bookingId}/reject`);
  return response.data?.data;
};

// Payment APIs (Using paymentApi for /api/payment routes)
export const createOrder = async (bookingId) => {
  const response = await paymentApi.post(`/payment/create-order/${bookingId}`);
  return response.data?.data;
};

export const verifyPayment = async (paymentData) => {
  const response = await paymentApi.post('/payment/verify', null, {
    params: {
      orderId: paymentData.razorpayOrderId,
      paymentId: paymentData.razorpayPaymentId,
      signature: paymentData.razorpaySignature,
      bookingId: paymentData.bookingId
    }
  });
  return response.data?.data;
};
