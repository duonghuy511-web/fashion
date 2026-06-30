import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles } from 'lucide-react';

interface NewsletterPopupProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'EN' | 'ES';
}

export function NewsletterPopup({ isOpen, onClose, language }: NewsletterPopupProps) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const content = {
    EN: {
      headline: 'Gia nhập HOAIPHAM',
      subtext: 'Nhận thông tin bộ sưu tập mới nhất và ưu đãi độc quyền dành riêng cho thành viên HOAIPHAM.',
      placeholder: 'Địa chỉ email',
      button: 'Đăng ký ngay',
      continue: 'Tiếp tục mà không đăng ký',
      success: 'Chào mừng bạn đến với HOAIPHAM',
      successMsg: 'Bạn sẽ nhận được thông tin độc quyền và ưu tiên trải nghiệm bộ sưu tập mới.',
    },
    ES: {
      headline: 'Gia nhập HOAIPHAM',
      subtext: 'Nhận thông tin bộ sưu tập mới nhất và ưu đãi độc quyền dành riêng cho thành viên HOAIPHAM.',
      placeholder: 'Địa chỉ email',
      button: 'Đăng ký ngay',
      continue: 'Tiếp tục mà không đăng ký',
      success: 'Chào mừng bạn đến với HOAIPHAM',
      successMsg: 'Bạn sẽ nhận được thông tin độc quyền và ưu tiên trải nghiệm bộ sưu tập mới.',
    },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Close after showing success message
      setTimeout(() => {
        onClose();
      }, 3000);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="backdrop-blur-md shadow-2xl w-full max-w-2xl pointer-events-auto relative overflow-hidden"
              style={{ backgroundColor: '#F9F7F4' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Subtle background texture */}
              <div className="absolute inset-0 opacity-[0.02]" style={{ 
                backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)',
                backgroundSize: '40px 40px'
              }} />

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-6 right-6 z-10 w-10 h-10 flex items-center justify-center hover:bg-black/5 rounded-full transition-colors"
              >
                <X size={20} strokeWidth={1} className="text-black/40" />
              </button>

              {/* Content */}
              <div className="relative px-8 md:px-16 py-12 md:py-16">
                {!isSuccess ? (
                  <>
                    {/* Icon */}
                    <div className="flex justify-center mb-8">
                      <div className="w-16 h-16 flex items-center justify-center">
                        <Sparkles size={32} strokeWidth={0.5} className="text-black/10" />
                      </div>
                    </div>

                    {/* Headline */}
                    <h2 
                      className="text-3xl md:text-4xl text-center mb-6 tracking-wide"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {content[language].headline}
                    </h2>

                    {/* Subtext */}
                    <p 
                      className="text-center text-black/60 mb-12 max-w-lg mx-auto leading-relaxed"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {content[language].subtext}
                    </p>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-6">
                      {/* Email Input */}
                      <div className="relative">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={content[language].placeholder}
                          required
                          className="w-full px-6 py-4 bg-transparent border-b border-black/10 focus:border-black/30 outline-none transition-colors text-center placeholder:text-black/30"
                          style={{ fontFamily: 'var(--font-body)' }}
                        />
                      </div>

                      {/* Submit Button */}
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-4 tracking-widest uppercase text-sm transition-colors disabled:opacity-50"
                        style={{ backgroundColor: '#4F3E31', color: '#EFE7DC', fontFamily: 'var(--font-body)' }}
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {isSubmitting ? '...' : content[language].button}
                      </motion.button>
                    </form>

                    {/* Continue as guest */}
                    <div className="text-center mt-8">
                      <button
                        onClick={onClose}
                        className="text-xs text-black/40 hover:text-black/60 transition-colors tracking-wider uppercase"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {content[language].continue}
                      </button>
                    </div>
                  </>
                ) : (
                  /* Success State */
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-8"
                  >
                    <div className="flex justify-center mb-6">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                        className="w-20 h-20 bg-black/5 rounded-full flex items-center justify-center"
                      >
                        <Sparkles size={36} strokeWidth={1} className="text-black/30" />
                      </motion.div>
                    </div>
                    <h3 
                      className="text-2xl md:text-3xl mb-4 tracking-wide"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {content[language].success}
                    </h3>
                    <p 
                      className="text-black/60 max-w-md mx-auto"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {content[language].successMsg}
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
