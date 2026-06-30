import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Upload, 
  Send,
  CheckCircle,
  AlertCircle,
  MessageSquare
} from 'lucide-react';

interface ContactProps {
  language: 'EN' | 'ES';
}

export function Contact({ language }: ContactProps) {
  // State management
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    file: null as File | null
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Content with translations
  const content = {
    EN: {
      title: 'Liên hệ với chúng tôi',
      subtitle: 'Trải nghiệm dịch vụ thời trang cao cấp HOAIPHAM',
      name: 'Họ và tên',
      email: 'Địa chỉ email',
      subject: 'Tiêu đề',
      message: 'Nội dung',
      send: 'Gửi tin nhắn',
      sending: 'Đang gửi...',
      success: 'Cảm ơn bạn đã liên hệ!',
      successMessage: 'Đội ngũ HOAIPHAM sẽ phản hồi trong vòng 24 giờ.',
      info: 'Thông tin liên hệ',
      address: '123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
      phone: '+84 28 1234 5678',
      emailAddress: 'contact@hoaipham.vn',
      hours: 'Giờ làm việc',
      hoursText: 'Thứ 2 - Thứ 6: 8:00 - 18:00\nThứ 7: 9:00 - 17:00\nChủ nhật: Theo lịch hẹn',
      validation: {
        required: 'This field is required',
        email: 'Please enter a valid email address',
        fileSize: 'File size must be less than 5MB',
        fileType: 'Only images and PDFs are allowed'
      },
      uploadLabel: 'Upload additional files (optional)',
      uploadButton: 'Choose File',
      liveChat: 'Live Chat Available',
      chatMessage: 'Speak with our luxury concierge'
    },
    ES: {
      title: 'Contáctanos',
      subtitle: 'Experimenta el servicio de moda de lujo en su máxima expresión',
      name: 'Nombre Completo',
      email: 'Correo Electrónico',
      subject: 'Asunto',
      message: 'Tu Mensaje',
      send: 'Enviar Mensaje',
      sending: 'Enviando...',
      success: '¡Gracias por contactarnos!',
      successMessage: 'Nuestro equipo de conserjería de lujo se pondrá en contacto contigo en 24 horas.',
      info: 'Información de Contacto',
      address: '777 Madison Avenue, Nueva York, NY 10021',
      phone: '+1 (212) 867-5309',
      emailAddress: 'concierge@crystalcouture.com',
      hours: 'Horario Comercial',
      hoursText: 'Lunes - Viernes: 10AM - 8PM EST\nSábado: 11AM - 6PM EST\nDomingo: Solo con cita previa',
      validation: {
        required: 'Este campo es obligatorio',
        email: 'Por favor ingresa un correo válido',
        fileSize: 'El archivo debe ser menor a 5MB',
        fileType: 'Solo se permiten imágenes y PDFs'
      },
      uploadLabel: 'Subir archivos adicionales (opcional)',
      uploadButton: 'Elegir Archivo',
      liveChat: 'Chat en Vivo Disponible',
      chatMessage: 'Habla con nuestro conserje de lujo'
    }
  };

  const t = content[language];
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');

  // Form validation
  const validateField = (name: string, value: string) => {
    const newErrors = { ...errors };
    
    switch (name) {
      case 'email':
        if (!value) {
          newErrors.email = t.validation.required;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          newErrors.email = t.validation.email;
        } else {
          delete newErrors.email;
        }
        break;
      case 'name':
        if (!value.trim()) {
          newErrors.name = t.validation.required;
        } else {
          delete newErrors.name;
        }
        break;
      case 'message':
        if (!value.trim()) {
          newErrors.message = t.validation.required;
        } else {
          delete newErrors.message;
        }
        break;
    }
    
    setErrors(newErrors);
  };

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      validateField(name, value);
    }
  };

  // Handle file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file
      const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
      const maxSize = 5 * 1024 * 1024; // 5MB
      
      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, file: t.validation.fileType }));
        return;
      }
      
      if (file.size > maxSize) {
        setErrors(prev => ({ ...prev, file: t.validation.fileSize }));
        return;
      }
      
      setFormData(prev => ({ ...prev, file }));
      setErrors(prev => ({ ...prev, file: '' }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    Object.entries(formData).forEach(([key, value]) => {
      if (key !== 'file' && key !== 'subject') {
        validateField(key, value as string);
      }
    });
    
    if (Object.keys(errors).length > 0) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Reset form after success
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          file: null
        });
        setSubmitSuccess(false);
      }, 5000);
    }, 1500);
  };

  // Live chat handler
  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (chatMessage.trim()) {
      // Simulate chat message
      console.log('Chat message:', chatMessage);
      setChatMessage('');
      // In real app, this would send to your chat service
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 18px',
    backgroundColor: '#F9F7F4',
    border: '1px solid rgba(176,139,87,0.25)',
    color: '#4F3E31',
    fontFamily: 'var(--font-body)',
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '11px',
    letterSpacing: '0.3em',
    textTransform: 'uppercase' as const,
    marginBottom: '10px',
    color: '#4F3E31',
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F4EFE8' }}>
      <div className="h-[70px]" />

      {/* Hero band */}
      <div className="py-20 md:py-28 px-8 md:px-16 text-center" style={{ backgroundColor: '#4F3E31' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
          <div style={{ width: 40, height: 1, backgroundColor: '#B08B57', margin: '0 auto 24px' }} />
          <p className="text-[11px] tracking-[0.45em] uppercase mb-4" style={{ color: '#C9A96E', fontFamily: 'var(--font-body)', fontWeight: 600 }}>
            Kết nối với chúng tôi
          </p>
          <h1 className="text-4xl md:text-6xl font-light mb-5" style={{ fontFamily: 'var(--font-heading)', color: '#EFE7DC', letterSpacing: '0.04em' }}>
            {t.title}
          </h1>
          <p className="text-sm max-w-md mx-auto leading-relaxed" style={{ color: 'rgba(239,231,220,0.6)', fontFamily: 'var(--font-body)', fontWeight: 300 }}>
            {t.subtitle}
          </p>
        </motion.div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-16 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

          {/* ── FORM ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-10 md:p-14"
            style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(176,139,87,0.15)' }}
          >
            <p className="text-[11px] tracking-[0.4em] uppercase mb-3" style={{ color: '#B08B57', fontFamily: 'var(--font-body)', fontWeight: 600 }}>Gửi tin nhắn</p>
            <h2 className="text-2xl md:text-3xl font-light mb-10" style={{ fontFamily: 'var(--font-heading)', color: '#4F3E31', letterSpacing: '0.04em' }}>
              Chúng tôi lắng nghe bạn
            </h2>

            <AnimatePresence>
              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-8 p-5 flex items-center gap-4"
                  style={{ backgroundColor: '#F4EFE8', border: '1px solid rgba(176,139,87,0.3)' }}
                >
                  <CheckCircle size={22} style={{ color: '#B08B57', flexShrink: 0 }} />
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ color: '#4F3E31', fontFamily: 'var(--font-body)' }}>{t.success}</p>
                    <p className="text-sm" style={{ color: '#8A7665', fontFamily: 'var(--font-body)', fontWeight: 300 }}>{t.successMessage}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-7">
              <div>
                <label style={labelStyle}>{t.name}</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} onBlur={e => validateField('name', e.target.value)}
                  placeholder="Họ và tên của bạn" style={{ ...inputStyle, borderColor: errors.name ? '#c0392b' : 'rgba(176,139,87,0.25)' }}
                  onFocus={e => { e.currentTarget.style.borderColor = '#B08B57'; }}
                  onBlur={e => { validateField('name', e.currentTarget.value); e.currentTarget.style.borderColor = errors.name ? '#c0392b' : 'rgba(176,139,87,0.25)'; }}
                />
                {errors.name && <p className="mt-2 text-xs flex items-center gap-1" style={{ color: '#c0392b', fontFamily: 'var(--font-body)' }}><AlertCircle size={13} />{errors.name}</p>}
              </div>

              <div>
                <label style={labelStyle}>{t.email}</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange}
                  placeholder="email@example.com" style={{ ...inputStyle, borderColor: errors.email ? '#c0392b' : 'rgba(176,139,87,0.25)' }}
                  onFocus={e => { e.currentTarget.style.borderColor = '#B08B57'; }}
                  onBlur={e => { validateField('email', e.currentTarget.value); e.currentTarget.style.borderColor = errors.email ? '#c0392b' : 'rgba(176,139,87,0.25)'; }}
                />
                {errors.email && <p className="mt-2 text-xs flex items-center gap-1" style={{ color: '#c0392b', fontFamily: 'var(--font-body)' }}><AlertCircle size={13} />{errors.email}</p>}
              </div>

              <div>
                <label style={labelStyle}>{t.subject}</label>
                <input type="text" name="subject" value={formData.subject} onChange={handleChange}
                  placeholder="Chủ đề liên hệ" style={inputStyle}
                  onFocus={e => { e.currentTarget.style.borderColor = '#B08B57'; }}
                  onBlur={e => { e.currentTarget.style.borderColor = 'rgba(176,139,87,0.25)'; }}
                />
              </div>

              <div>
                <label style={labelStyle}>{t.message}</label>
                <textarea name="message" value={formData.message} onChange={handleChange} rows={5}
                  placeholder="Nội dung tin nhắn..."
                  style={{ ...inputStyle, resize: 'none', borderColor: errors.message ? '#c0392b' : 'rgba(176,139,87,0.25)' }}
                  onFocus={e => { e.currentTarget.style.borderColor = '#B08B57'; }}
                  onBlur={e => { validateField('message', e.currentTarget.value); e.currentTarget.style.borderColor = errors.message ? '#c0392b' : 'rgba(176,139,87,0.25)'; }}
                />
                {errors.message && <p className="mt-2 text-xs flex items-center gap-1" style={{ color: '#c0392b', fontFamily: 'var(--font-body)' }}><AlertCircle size={13} />{errors.message}</p>}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 text-[11px] tracking-[0.3em] uppercase font-semibold flex items-center justify-center gap-3 transition-colors disabled:opacity-50"
                style={{ backgroundColor: '#4F3E31', color: '#EFE7DC', fontFamily: 'var(--font-body)' }}
                onMouseEnter={e => { if (!isSubmitting) (e.currentTarget as HTMLElement).style.backgroundColor = '#B08B57'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = '#4F3E31'; }}
              >
                {isSubmitting
                  ? <><div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />{t.sending}</>
                  : <><Send size={15} />{t.send}</>
                }
              </motion.button>
            </form>
          </motion.div>

          {/* ── THÔNG TIN ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="flex flex-col gap-8"
          >
            <div className="p-10 md:p-14" style={{ backgroundColor: '#4F3E31' }}>
              <p className="text-[11px] tracking-[0.4em] uppercase mb-3" style={{ color: '#C9A96E', fontFamily: 'var(--font-body)', fontWeight: 600 }}>Thông tin</p>
              <h2 className="text-2xl md:text-3xl font-light mb-10" style={{ fontFamily: 'var(--font-heading)', color: '#EFE7DC', letterSpacing: '0.04em' }}>
                {t.info}
              </h2>

              <div className="space-y-8">
                {[
                  { icon: MapPin, label: 'Địa chỉ', value: t.address },
                  { icon: Phone, label: 'Điện thoại', value: t.phone },
                  { icon: Mail, label: 'Email', value: t.emailAddress },
                  { icon: Clock, label: t.hours, value: t.hoursText },
                ].map(({ icon: Icon, label, value }) => (
                  <motion.div key={label} whileHover={{ x: 4 }} className="flex items-start gap-5">
                    <div className="w-11 h-11 flex items-center justify-center flex-shrink-0" style={{ border: '1px solid rgba(176,139,87,0.35)' }}>
                      <Icon size={18} strokeWidth={1.3} style={{ color: '#C9A96E' }} />
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.3em] uppercase mb-2" style={{ color: 'rgba(239,231,220,0.45)', fontFamily: 'var(--font-body)' }}>{label}</p>
                      <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: '#EFE7DC', fontFamily: 'var(--font-body)', fontWeight: 300 }}>{value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Cửa hàng */}
            <div className="p-10 md:p-12" style={{ backgroundColor: '#EFE7DC', border: '1px solid rgba(176,139,87,0.2)' }}>
              <p className="text-[11px] tracking-[0.4em] uppercase mb-3" style={{ color: '#B08B57', fontFamily: 'var(--font-body)', fontWeight: 600 }}>Showroom</p>
              <h3 className="text-xl font-light mb-4" style={{ fontFamily: 'var(--font-heading)', color: '#4F3E31', letterSpacing: '0.04em' }}>
                Cửa hàng HOAIPHAM
              </h3>
              <p className="text-sm leading-relaxed mb-6" style={{ color: '#8A7665', fontFamily: 'var(--font-body)', fontWeight: 300 }}>
                Ghé thăm showroom để trải nghiệm trực tiếp các thiết kế HOAIPHAM và nhận tư vấn phong cách từ đội ngũ chuyên gia của chúng tôi.
              </p>
              <div className="aspect-[16/9] flex items-center justify-center" style={{ backgroundColor: 'rgba(176,139,87,0.1)', border: '1px dashed rgba(176,139,87,0.4)' }}>
                <div className="text-center">
                  <MapPin size={28} style={{ color: '#B08B57', margin: '0 auto 10px' }} />
                  <p className="text-[11px] tracking-[0.2em] uppercase" style={{ color: '#8A7665', fontFamily: 'var(--font-body)' }}>Bản đồ đường đi</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}