import { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff } from 'lucide-react';

interface RegisterProps {
  onNavigate: (page: string) => void;
  onRegister: () => void;
  language: 'EN' | 'ES';
}

export function Register({ onNavigate, onRegister, language }: RegisterProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const content = {
    EN: {
      title: 'Gia nhập HOAIPHAM',
      subtitle: 'Create an account to get started',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email Address',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      createAccount: 'Create Account',
      continueWith: 'Continue with Google',
      haveAccount: 'Already have an account?',
      signIn: 'Sign in',
    },
    ES: {
      title: 'Gia nhập HOAIPHAM',
      subtitle: 'Crea una cuenta para comenzar',
      firstName: 'Nombre',
      lastName: 'Apellido',
      email: 'Correo Electrónico',
      password: 'Contraseña',
      confirmPassword: 'Confirmar Contraseña',
      createAccount: 'Crear Cuenta',
      continueWith: 'Continuar con Google',
      haveAccount: '¿Ya tienes una cuenta?',
      signIn: 'Iniciar sesión',
    },
  };

  const t = content[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRegister();
    onNavigate('account');
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-white">
      <div className="max-w-[480px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h1 
              className="text-[32px] mb-3 tracking-wide" 
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t.title}
            </h1>
            <p className="text-sm opacity-60 tracking-wide">{t.subtitle}</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] tracking-[0.15em] uppercase mb-3 opacity-70">
                  {t.firstName}
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3.5 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors text-sm"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
              </div>

              <div>
                <label className="block text-[11px] tracking-[0.15em] uppercase mb-3 opacity-70">
                  {t.lastName}
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3.5 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors text-sm"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-[11px] tracking-[0.15em] uppercase mb-3 opacity-70">
                {t.email}
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-3.5 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors text-sm"
                style={{ fontFamily: 'var(--font-body)' }}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-[11px] tracking-[0.15em] uppercase mb-3 opacity-70">
                {t.password}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="w-full px-4 py-3.5 pr-12 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors text-sm"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 opacity-40 hover:opacity-70 transition-opacity"
                >
                  {showPassword ? (
                    <EyeOff size={16} strokeWidth={1.5} />
                  ) : (
                    <Eye size={16} strokeWidth={1.5} />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-[11px] tracking-[0.15em] uppercase mb-3 opacity-70">
                {t.confirmPassword}
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  className="w-full px-4 py-3.5 pr-12 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors text-sm"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 opacity-40 hover:opacity-70 transition-opacity"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={16} strokeWidth={1.5} />
                  ) : (
                    <Eye size={16} strokeWidth={1.5} />
                  )}
                </button>
              </div>
            </div>

            {/* Create Account Button */}
            <button
              type="submit"
              className="w-full py-4 bg-black text-white hover:bg-black/90 transition-all text-[11px] tracking-[0.2em] uppercase mt-8"
            >
              {t.createAccount}
            </button>

            {/* Divider */}
            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-black/10"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-[10px] tracking-[0.2em] uppercase opacity-40">
                  or
                </span>
              </div>
            </div>

            {/* Google Sign Up */}
            <button
              type="button"
              className="w-full py-4 border border-black/15 hover:border-black/30 transition-all text-[11px] tracking-[0.15em] uppercase flex items-center justify-center gap-3 hover:bg-gray-50"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M15.68 8.18182C15.68 7.61455 15.6291 7.06909 15.5345 6.54545H8V9.64364H12.3055C12.12 10.64 11.5564 11.4836 10.7091 12.0509V14.0618H13.2945C14.8073 12.6691 15.68 10.6182 15.68 8.18182Z" fill="#4285F4"/>
                <path d="M8 16C10.16 16 11.9709 15.2873 13.2945 14.0618L10.7091 12.0509C9.99273 12.5309 9.07636 12.8182 8 12.8182C5.91636 12.8182 4.15273 11.4109 3.52364 9.52H0.850909V11.5927C2.16727 14.2073 4.87273 16 8 16Z" fill="#34A853"/>
                <path d="M3.52364 9.52C3.36364 9.04 3.27273 8.52727 3.27273 8C3.27273 7.47273 3.36364 6.96 3.52364 6.48V4.40727H0.850909C0.309091 5.48727 0 6.70909 0 8C0 9.29091 0.309091 10.5127 0.850909 11.5927L3.52364 9.52Z" fill="#FBBC05"/>
                <path d="M8 3.18182C9.17818 3.18182 10.2255 3.58545 11.0582 4.37818L13.3527 2.08364C11.9673 0.792727 10.1564 0 8 0C4.87273 0 2.16727 1.79273 0.850909 4.40727L3.52364 6.48C4.15273 4.58909 5.91636 3.18182 8 3.18182Z" fill="#EA4335"/>
              </svg>
              {t.continueWith}
            </button>
          </form>

          {/* Sign In Link */}
          <div className="text-center mt-10 pt-10 border-t border-black/5">
            <p className="text-[11px] tracking-wide opacity-60">
              {t.haveAccount}{' '}
              <button
                onClick={() => onNavigate('login')}
                className="underline opacity-100 hover:opacity-70 transition-opacity"
              >
                {t.signIn}
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
