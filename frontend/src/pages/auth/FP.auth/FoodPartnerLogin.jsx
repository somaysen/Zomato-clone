import React from 'react'

export default function FoodPartnerLogin() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-8">
      <div className="w-full max-w-md bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-8">
        <h1 className="text-xl font-semibold mb-1">Welcome back — Food Partner</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Sign in to manage your menu and orders.</p>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <label className="block">
            <span className="text-sm text-gray-500 dark:text-gray-400">Email</span>
            <input className="mt-1 w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-emerald-400" type="email" placeholder="owner@example.com" />
          </label>

          <label className="block">
            <span className="text-sm text-gray-500 dark:text-gray-400">Password</span>
            <input className="mt-1 w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-emerald-400" type="password" placeholder="••••••••" />
          </label>

          <button className="w-full py-2 rounded-md bg-emerald-500 hover:bg-emerald-600 text-white font-semibold" type="submit">Sign in</button>
        </form>

        <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">Need an account? <a className="text-emerald-500 font-semibold" href="/food-partner/register">Register</a></div>
      </div>
    </div>
  )
}
