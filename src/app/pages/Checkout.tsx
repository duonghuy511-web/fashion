import { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

interface CheckoutProps {
  onNavigate: (page: string) => void;
  language: 'EN' | 'ES';
}

export function Checkout({ onNavigate, language }: CheckoutProps) {
  const [step, setStep] = useState(1);

  const content = {
    EN: {
      checkout: 'Checkout',
      shipping: 'Shipping Information',
      payment: 'Payment',
      review: 'Review Order',
      email: 'Email',
      firstName: 'First Name',
      lastName: 'Last Name',
      address: 'Address',
      city: 'City',
      state: 'State',
      zipCode: 'Zip Code',
      country: 'Country',
      phone: 'Phone Number',
      continue: 'Continue to Payment',
      back: 'Back',
      placeOrder: 'Place Order',
      orderSummary: 'Order Summary',
      subtotal: 'Subtotal',
      shipping: 'Shipping',
      tax: 'Tax',
      total: 'Total',
    },
    ES: {
      checkout: 'Finalizar Compra',
      shipping: 'Información de Envío',
      payment: 'Pago',
      review: 'Revisar Pedido',
      email: 'Correo Electrónico',
      firstName: 'Nombre',
      lastName: 'Apellido',
      address: 'Dirección',
      city: 'Ciudad',
      state: 'Estado',
      zipCode: 'Código Postal',
      country: 'País',
      phone: 'Número de Teléfono',
      continue: 'Continuar al Pago',
      back: 'Volver',
      placeOrder: 'Realizar Pedido',
      orderSummary: 'Resumen del Pedido',
      subtotal: 'Subtotal',
      shipping: 'Envío',
      tax: 'Impuestos',
      total: 'Total',
    },
  };

  const t = content[language];

  const orderTotal = {
    subtotal: 2090,
    shipping: 0,
    tax: 167.2,
    total: 2257.2,
  };

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl tracking-wide mb-12"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.checkout}
        </motion.h1>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  s <= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-500'
                } transition-colors`}
              >
                {s < step ? <Check size={20} /> : s}
              </div>
              {s < 3 && (
                <div
                  className={`w-24 h-px ${s < step ? 'bg-black' : 'bg-gray-200'} transition-colors`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <h2 className="text-2xl tracking-wide mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                  {t.shipping}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2 opacity-70">{t.firstName}</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 opacity-70">{t.lastName}</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2 opacity-70">{t.email}</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 opacity-70">{t.address}</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm mb-2 opacity-70">{t.city}</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 opacity-70">{t.state}</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 opacity-70">{t.zipCode}</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2 opacity-70">{t.phone}</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                  />
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="w-full py-4 bg-black text-white hover:bg-black/90 transition-colors tracking-wider text-sm"
                >
                  {t.continue}
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <h2 className="text-2xl tracking-wide mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                  {t.payment}
                </h2>

                <div>
                  <label className="block text-sm mb-2 opacity-70">
                    {language === 'EN' ? 'Card Number' : 'Número de Tarjeta'}
                  </label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2 opacity-70">
                      {language === 'EN' ? 'Expiry Date' : 'Fecha de Vencimiento'}
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 opacity-70">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                    />
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 border border-black hover:bg-black hover:text-white transition-colors tracking-wider text-sm"
                  >
                    {t.back}
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 py-4 bg-black text-white hover:bg-black/90 transition-colors tracking-wider text-sm"
                  >
                    {language === 'EN' ? 'Review Order' : 'Revisar Pedido'}
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <h2 className="text-2xl tracking-wide mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                  {t.review}
                </h2>

                <div className="bg-gray-50 p-6 space-y-4">
                  <div>
                    <h3 className="text-sm tracking-wider uppercase mb-2 opacity-70">
                      {language === 'EN' ? 'Shipping Address' : 'Dirección de Envío'}
                    </h3>
                    <p className="text-sm">John Doe</p>
                    <p className="text-sm opacity-70">123 Fashion Street</p>
                    <p className="text-sm opacity-70">New York, NY 10001</p>
                  </div>
                  <div>
                    <h3 className="text-sm tracking-wider uppercase mb-2 opacity-70">
                      {language === 'EN' ? 'Payment Method' : 'Método de Pago'}
                    </h3>
                    <p className="text-sm">{language === 'EN' ? 'Card ending in' : 'Tarjeta terminada en'} ••••3456</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-4 border border-black hover:bg-black hover:text-white transition-colors tracking-wider text-sm"
                  >
                    {t.back}
                  </button>
                  <button className="flex-1 py-4 bg-black text-white hover:bg-black/90 transition-colors tracking-wider text-sm">
                    {t.placeOrder}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gray-50 p-8 sticky top-32"
            >
              <h2 className="text-2xl tracking-wide mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                {t.orderSummary}
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="opacity-70">{t.subtotal}</span>
                  <span>${orderTotal.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="opacity-70">{t.shipping}</span>
                  <span>{language === 'EN' ? 'Free' : 'Gratis'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="opacity-70">{t.tax}</span>
                  <span>${orderTotal.tax.toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-black/10 flex justify-between text-lg">
                  <span>{t.total}</span>
                  <span>${orderTotal.total.toFixed(2)}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
