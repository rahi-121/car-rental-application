import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Eye, EyeOff } from 'lucide-react';
import { register, sendOtp } from '../../services/authService';
import Navbar from '../../components/Navbar';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    role: 'CUSTOMER'
  });
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendOtp = async () => {
    if (!formData.email) {
      toast.error('Please enter email first');
      return;
    }
    if (!validateEmail(formData.email)) {
      toast.error('Invalid email format');
      return;
    }

    setLoading(true);
    try {
      await sendOtp(formData.email);
      setOtpSent(true);
      toast.success('Verification OTP sent to your email!');
    } catch (err) {
      console.error('OTP send error:', err);
      const errorMsg = err.response?.data?.message || 'Failed to send verification OTP. Please check your connection.';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.phone) {
      toast.error('All fields are required');
      return;
    }

    if (!validateEmail(formData.email)) {
      toast.error('Invalid email format');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (!otpSent) {
        toast.error('Please verify your email with OTP first');
        return;
    }

    if (!otp) {
        toast.error('Please enter the OTP');
        return;
    }

    setLoading(true);
    try {
      // Include OTP in registration data
      const registrationData = {
        ...formData,
        otp: otp
      };
      await register(registrationData);
      toast.success('Registration successful! Please login to continue.');
      navigate('/login');
    } catch (err) {
      console.error('Registration error:', err);
      const errorMsg = err.response?.data?.message || 'Registration failed. Please check your details and try again.';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gray-100'>
      <Navbar />
      <div className='flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-md'>
          <div>
            <h2 className='mt-6 text-center text-3xl font-extrabold text-gray-900'>
              Create your account
            </h2>
          </div>
          <form className='mt-8 space-y-6' onSubmit={handleSubmit}>
            <div className='rounded-md shadow-sm -space-y-px'>
              <div className='grid grid-cols-2 gap-2'>
                 <input
                  name='firstName'
                  type='text'
                  required
                  className='appearance-none rounded-t-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm'
                  placeholder='First Name'
                  value={formData.firstName}
                  onChange={handleChange}
                />
                 <input
                  name='lastName'
                  type='text'
                  required
                  className='appearance-none rounded-t-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm'
                  placeholder='Last Name'
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>
              <div className='flex space-x-2'>
                <input
                  name='email'
                  type='email'
                  required
                  className='appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm'
                  placeholder='Email address'
                  value={formData.email}
                  onChange={handleChange}
                />
                <button
                    type='button'
                    onClick={handleSendOtp}
                    disabled={loading || otpSent}
                    className='bg-gray-200 px-3 py-2 text-sm font-medium hover:bg-gray-300 disabled:bg-gray-100'
                >
                    {otpSent ? 'Sent' : 'Verify'}
                </button>
              </div>

              {otpSent && (
                  <div>
                    <input
                      name='otp'
                      type='text'
                      required
                      className='appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm'
                      placeholder='Enter OTP sent to email'
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                    />
                  </div>
              )}

              <div className='relative'>
                <input
                  name='password'
                  type={showPassword ? 'text' : 'password'}
                  required
                  className='appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm'
                  placeholder='Password'
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type='button'
                  className='absolute inset-y-0 right-0 pr-3 flex items-center z-20'
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className='h-5 w-5 text-gray-400' />
                  ) : (
                    <Eye className='h-5 w-5 text-gray-400' />
                  )}
                </button>
              </div>

              <div>
                <input
                  name='phone'
                  type='text'
                  required
                  className='appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm'
                  placeholder='Phone Number'
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div>
                <textarea
                  name='address'
                  className='appearance-none rounded-b-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm'
                  placeholder='Address (Optional)'
                  rows='2'
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <button
                type='submit'
                disabled={loading}
                className='group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300'
              >
                {loading ? 'Registering...' : 'Register'}
              </button>
            </div>
             <div className='text-center'>
               <Link to='/login' className='text-blue-600 hover:text-blue-500'>Already have an account? Login</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;