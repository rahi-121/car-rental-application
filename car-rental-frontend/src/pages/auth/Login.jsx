import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Eye, EyeOff } from 'lucide-react';
import { login, sendOtp, verifyOtp } from '../../services/authService';
import { getUserRole } from '../../utils/auth';
import Navbar from '../../components/Navbar';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'CUSTOMER'
  });
  const [otpMode, setOtpMode] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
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
      toast.error('Please enter a valid email address');
      return;
    }
    setLoading(true);
    try {
      await sendOtp(formData.email);
      setOtpSent(true);
      toast.success('OTP sent to your email!');
    } catch (err) {
      toast.error('Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.email) {
      toast.error('Email is required');
      return;
    }
    if (!validateEmail(formData.email)) {
      toast.error('Invalid email format');
      return;
    }

    if (!otpMode) {
      if (!formData.password) {
        toast.error('Password is required');
        return;
      }
      if (formData.password.length < 6) {
        toast.error('Password must be at least 6 characters');
        return;
      }
    } else {
      if (!otp) {
        toast.error('OTP is required');
        return;
      }
    }

    setLoading(true);
    try {
      if (otpMode) {
        if (!otpSent) {
          toast.error('Please send OTP first');
          setLoading(false);
          return;
        }
        await verifyOtp(formData.email, otp, formData.role);
      } else {
        await login({ 
          email: formData.email, 
          password: formData.password,
          role: formData.role 
        });
      }

      toast.success('Login successful! Welcome.');
      const role = getUserRole();
      if (role === 'ROLE_ADMIN' || role === 'ADMIN') {
        navigate('/admin/dashboard');
      } else {
        navigate('/cars');
      }
    } catch (err) {
      console.error('Login error:', err);
      const errorMsg = err.response?.data?.message || (otpMode ? 'Invalid OTP' : 'Invalid credentials or server error');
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
              {otpMode ? 'Sign in with OTP' : 'Sign in to your account'}
            </h2>
          </div>
          <form className='mt-8 space-y-6' onSubmit={handleSubmit}>
            <div className='rounded-md shadow-sm -space-y-px'>
              <div>
                <input
                  name='email'
                  type='email'
                  required
                  className='appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm'
                  placeholder='Email address'
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              {!otpMode ? (
                <div className='relative'>
                  <input
                    name='password'
                    type={showPassword ? 'text' : 'password'}
                    required
                    className='appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm'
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
              ) : (
                <div className='flex space-x-2'>
                  <input
                    name='otp'
                    type='text'
                    required={otpMode}
                    className='appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm'
                    placeholder='Enter OTP'
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                  />
                  <button
                    type='button'
                    onClick={handleSendOtp}
                    disabled={loading || otpSent}
                    className='bg-gray-200 px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-300 disabled:bg-gray-100'
                  >
                    {otpSent ? 'Sent' : 'Get OTP'}
                  </button>
                </div>
              )}

              <div>
                <select
                  name='role'
                  className='appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm'
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value='CUSTOMER'>Customer</option>
                  <option value='ADMIN'>Admin</option>
                </select>
              </div>
            </div>

            <div className='flex items-center justify-between'>
              <button
                type='button'
                onClick={() => {
                  setOtpMode(!otpMode);
                }}
                className='text-sm text-blue-600 hover:text-blue-500'
              >
                {otpMode ? 'Use Password instead' : 'Login with OTP'}
              </button>
              <Link to='/forgot-password' title='Forgot Password'  className='text-sm text-blue-600 hover:text-blue-500'>Forgot Password?</Link>
            </div>

            <div>
              <button
                type='submit'
                disabled={loading}
                className='group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300'
              >
                {loading ? 'Processing...' : (otpMode ? 'Verify & Sign in' : 'Sign in')}
              </button>
            </div>
            <div className='text-center'>
               <Link to='/register' className='text-blue-600 hover:text-blue-500'>Don't have an account? Register</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;