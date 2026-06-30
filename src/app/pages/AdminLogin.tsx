import { useState } from 'react';
import { Shield, Mail, Lock } from 'lucide-react';
import { motion } from 'motion/react';

interface AdminLoginProps {
  onLogin: () => void;
}

export function AdminLogin({ onLogin }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock authentication - in production, this would validate against a backend
    if (email && password) {
      onLogin();
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-neutral-900 rounded-lg mb-4">
            <Shield size={28} className="text-white" strokeWidth={1.5} />
          </div>
          <h1 className="text-2xl tracking-wider mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
            Admin Access
          </h1>
          <p className="text-sm text-neutral-500" style={{ fontFamily: 'var(--font-body)' }}>
            Sign in to access the admin dashboard
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm tracking-wider mb-2 text-neutral-700">
                Email Address
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" strokeWidth={1.5} />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@crystal.com"
                  required
                  className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm tracking-wider mb-2 text-neutral-700">
                Password
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" strokeWidth={1.5} />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-neutral-900 text-white py-3 rounded-lg hover:bg-neutral-800 transition-colors text-sm tracking-wider uppercase"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Sign in to Admin
            </button>
          </form>

          {/* Note */}
          <p className="text-xs text-neutral-400 text-center mt-6">
            This is a protected area for authorized personnel only
          </p>
        </div>
      </motion.div>
    </div>
  );
}
