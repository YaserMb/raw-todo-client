import React, { useState } from 'react';
import { register } from '../api/auth';
import Input from '../components/Input';
import Button from '../components/Button';
import { validateEmail, validatePassword } from '../utils/validators';
import useAuth from '../hooks/useAuth';

const RegisterPage = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateEmail(email)) {
      setError('Please enter a valid email');
      return;
    }

    if (!validatePassword(password)) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }

    setLoading(true);
    try {
      const response = await register({ fullName: name, email, password });
      const token = response.data.data?.token;
      if (token) {
        login(token);
      } else {
        setError('Registration successful but no token received');
      }
    } catch (err) {
      if (err.response && err.response.data.message) {
        setError(err.response.data.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-2xl bg-black">
            <svg className="h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 00-4 4v1h4m0 0v1m0-1a4 4 0 014 4v1h4m-6 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h2 className="mt-6 text-4xl font-bold text-black tracking-tight">
            Join Us Today
          </h2>
          <p className="mt-2 text-lg text-gray-600 font-medium">
            Create your account and start organizing
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="minimal-card px-8 py-10">
            <div className="space-y-6">
              <div>
                <Input
                  type="text"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-300 text-black placeholder-gray-400 rounded-lg px-4 py-4 text-lg focus:ring-2 focus:ring-black focus:border-black transition-all duration-200"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-300 text-black placeholder-gray-400 rounded-lg px-4 py-4 text-lg focus:ring-2 focus:ring-black focus:border-black transition-all duration-200"
                />
              </div>
              <div>
                <Input
                  type="password"
                  placeholder="Password (min. 6 characters)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-300 text-black placeholder-gray-400 rounded-lg px-4 py-4 text-lg focus:ring-2 focus:ring-black focus:border-black transition-all duration-200"
                />
              </div>
            </div>

            {error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 text-red-800 text-sm rounded-lg text-center">
                {error}
              </div>
            )}

            <div className="mt-8">
              <Button
                type="submit"
                disabled={loading}
                className="btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:transform-none"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Creating account...
                  </div>
                ) : (
                  'Create Account'
                )}
              </Button>
            </div>
          </div>
          
          <div className="text-center">
            <a href="/login" className="text-gray-600 hover:text-black font-medium text-lg transition-colors duration-200">
              Already have an account? <span className="text-black font-semibold">Sign in</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;