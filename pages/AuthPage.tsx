
import React, { useState } from 'react';
import { APP_NAME } from '../config';

interface AuthPageProps {
  onAuthSuccess: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  
  // In a real app, this would use context or a state management library.
  // For this self-contained example, we simulate success immediately.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate a successful login/signup
    onAuthSuccess();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                {APP_NAME}
            </h1>
            <p className="text-gray-400 mt-2">The future of image generation is here.</p>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-2xl shadow-purple-500/10">
          <h2 className="text-2xl font-bold text-center mb-1">{isLogin ? 'Welcome Back!' : 'Create an Account'}</h2>
          <p className="text-gray-400 text-center mb-6">{isLogin ? 'Sign in to continue' : 'Get started with 10 free credits'}</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div>
                <label htmlFor="name" className="text-sm font-medium text-gray-300">Full Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  className="mt-1 w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500 transition"
                  placeholder="e.g., John Doe"
                />
              </div>
            )}
            <div>
              <label htmlFor="email" className="text-sm font-medium text-gray-300">Email Address</label>
              <input
                type="email"
                id="email"
                required
                className="mt-1 w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500 transition"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="text-sm font-medium text-gray-300">Password</label>
              <input
                type="password"
                id="password"
                required
                className="mt-1 w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500 transition"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-purple-500"
            >
              {isLogin ? 'Sign In' : 'Sign Up'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-6">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button onClick={() => setIsLogin(!isLogin)} className="font-medium text-purple-400 hover:text-purple-300 ml-1">
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
