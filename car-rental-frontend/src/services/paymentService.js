import { paymentApi } from './api';

// Payment Service (port 8084 - independent service)
// Controllers:
// - PaymentController @ /api/payment
//   • POST /create-order/{bookingId} -> Create Razorpay order
//   • POST /verify                   -> Verify Razorpay payment

export const createOrder = async (bookingId) => {
  const response = await paymentApi.post(`/payment/create-order/${bookingId}`);
  return response.data?.data;
};

export const verifyPayment = async (paymentData) => {
  const response = await paymentApi.post('/payment/verify', null, { params: paymentData });
  return response.data?.data;
};
