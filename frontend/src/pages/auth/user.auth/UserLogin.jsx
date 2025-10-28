import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router';

export default function UserLogin() {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate(); // ✅ useNavigate here

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const res = await axios.post('http://localhost:3000/api/user/login', {
        email,
        password,
      });

      setSuccess('Account login successfully');
      setError('');
      e.target.reset();

      // ✅ Navigate after login success
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      setSuccess('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-8">
      <div className="w-full max-w-md bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-8">
        <h1 className="text-xl font-semibold mb-1">Welcome back — User</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          Sign in to continue ordering.
        </p>

        {/* ✅ Corrected form onSubmit */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm text-gray-500 dark:text-gray-400">Email</span>
            <input
              name="email" // ✅ added
              className="mt-1 w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-emerald-400"
              type="email"
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm text-gray-500 dark:text-gray-400">Password</span>
            <input
              name="password" // ✅ added
              className="mt-1 w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-emerald-400"
              type="password"
              placeholder="••••••••"
              required
            />
          </label>

          <button
            className="w-full py-2 rounded-md bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
            type="submit"
          >
            Sign in
          </button>

          {success && <p className="text-green-600 mt-2">{success}</p>}
          {error && <p className="text-red-600 mt-2">{error}</p>}
        </form>

        <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          Don't have an account?{' '}
          <a className="text-emerald-500 font-semibold" href="/user/register">
            Register
          </a>
        </div>
      </div>
    </div>
  );
}
