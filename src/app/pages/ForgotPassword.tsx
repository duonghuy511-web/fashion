import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

interface ForgotPasswordProps {
  onNavigate: (page: string) => void;
  language: 'EN' | 'ES';
}

export function ForgotPassword({ onNavigate, language }: ForgotPasswordProps) {
  const content = {
    EN: {
      title: 'Reset Password',
      subtitle: "Enter your email address and we'll send you instructions to reset your password",
      email: 'Email Address',
      resetButton: 'Send Reset Link',
      backToLogin: 'Back to Login',
      helperText: "Check your email for a link to reset your password. If it doesn't appear within a few minutes, check your spam folder.",
    },
    ES: {
      title: 'Restablecer Contraseña',
      subtitle: 'Ingresa tu correo electrónico y te enviaremos instrucciones para restablecer tu contraseña',
      email: 'Correo Electrónico',
      resetButton: 'Enviar Enlace',
      backToLogin: 'Volver al Inicio',
      helperText: 'Revisa tu correo electrónico para obtener un enlace para restablecer tu contraseña. Si no aparece en unos minutos, revisa tu carpeta de spam.',
    },
  };

  const t = content[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send a password reset email
    alert(t.helperText);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-white">
      <div className="max-w-[480px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Back Button */}
          <button
            onClick={() => onNavigate('login')}
            className="flex items-center gap-2 mb-12 opacity-60 hover:opacity-100 transition-opacity"
          >
            <ArrowLeft size={16} strokeWidth={1.5} />
            <span className="text-[11px] tracking-[0.15em] uppercase">
              {t.backToLogin}
            </span>
          </button>

          {/* Header */}
          <div className="text-center mb-12">
            <h1 
              className="text-[32px] mb-3 tracking-wide" 
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t.title}
            </h1>
            <p className="text-sm opacity-60 tracking-wide leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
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

            {/* Reset Button */}
            <button
              type="submit"
              className="w-full py-4 bg-black text-white hover:bg-black/90 transition-all text-[11px] tracking-[0.2em] uppercase mt-8"
            >
              {t.resetButton}
            </button>
          </form>

          {/* Helper Text */}
          <div className="mt-10 pt-10 border-t border-black/5">
            <p className="text-[11px] leading-relaxed opacity-50 text-center">
              {t.helperText}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}