import React from 'react'

export default function FoodPartnerRegister() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-8">
      <div className="w-full max-w-md bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-8">
        <h1 className="text-xl font-medium mb-1">Sign up — Food Partner</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Join as a food partner and manage your menu.</p>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <label className="block">
            <span className="text-sm text-gray-500 dark:text-gray-400">Business name</span>
            <input className="mt-1 w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-emerald-400" type="text" placeholder="Restaurant or cloud kitchen" />
          </label>

          <label className="block">
            <span className="text-sm text-gray-500 dark:text-gray-400">Contact email</span>
            <input className="mt-1 w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-emerald-400" type="email" placeholder="owner@example.com" />
          </label>

          <label className="block">
            <span className="text-sm text-gray-500 dark:text-gray-400">Password</span>
            <input className="mt-1 w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-emerald-400" type="password" placeholder="••••••••" />
          </label>

          <button className="w-full py-2 rounded-md bg-emerald-500 hover:bg-emerald-600 text-white font-semibold" type="submit">Create account</button>
        </form>

        <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">Already onboard? <a className="text-emerald-500 font-semibold" href="/food-partner/login">Login</a></div>
      </div>
    </div>
  )
}
