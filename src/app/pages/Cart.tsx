import { motion } from 'motion/react';
import { X, Plus, Minus } from 'lucide-react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
}

interface CartProps {
  onNavigate: (page: string) => void;
  language: 'EN' | 'ES';
}

export function Cart({ onNavigate, language }: CartProps) {
  const content = {
    EN: {
      cart: 'Giỏ hàng của bạn',
      empty: 'Giỏ hàng đang trống',
      continueShopping: 'Tiếp tục mua sắm',
      subtotal: 'Tạm tính',
      shipping: 'Phí vận chuyển',
      tax: 'Thuế',
      total: 'Tổng cộng',
      checkout: 'Tiến hành thanh toán',
      remove: 'Xóa',
      update: 'Cập nhật giỏ',
      freeShipping: 'Miễn phí',
      calculated: 'Tính tại bước thanh toán',
    },
    ES: {
      cart: 'Giỏ hàng của bạn',
      empty: 'Giỏ hàng đang trống',
      continueShopping: 'Tiếp tục mua sắm',
      subtotal: 'Tạm tính',
      shipping: 'Phí vận chuyển',
      tax: 'Thuế',
      total: 'Total',
      checkout: 'Proceder al Pago',
      remove: 'Eliminar',
      update: 'Actualizar Carrito',
      freeShipping: 'Gratis',
      calculated: 'Calculado al pagar',
    },
  };

  const t = content[language];

  // Mock cart items
  const cartItems: CartItem[] = [
    {
      id: 1,
      name: 'Silk Evening Dress',
      price: 890,
      image:
        'https://images.unsplash.com/photo-1706099347777-002ab5e8190c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwZWRpdG9yaWFsJTIwd29tYW58ZW58MXx8fHwxNzY3ODY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      size: 'M',
      quantity: 1,
    },
    {
      id: 2,
      name: 'Leather Handbag',
      price: 1200,
      image:
        'https://images.unsplash.com/photo-1575201046471-082b5c1a1e79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBsdXh1cnl8ZW58MXx8fHwxNzY3ODQzOTEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      size: 'One Size',
      quantity: 1,
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 200 ? 0 : 25;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-24">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl tracking-wide mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              {t.cart}
            </h1>
            <p className="text-lg opacity-60 mb-8">{t.empty}</p>
            <button
              onClick={() => onNavigate('shop')}
              className="px-12 py-4 bg-black text-white hover:bg-black/90 transition-colors tracking-wider text-sm"
            >
              {t.continueShopping}
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl tracking-wide mb-12"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.cart}
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-6 pb-6 border-b border-black/10"
              >
                {/* Image */}
                <div className="w-32 h-32 bg-gray-100 flex-shrink-0 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between mb-2">
                    <h3 className="text-lg" style={{ fontFamily: 'var(--font-body)' }}>
                      {item.name}
                    </h3>
                    <button className="opacity-50 hover:opacity-100 transition-opacity">
                      <X size={20} />
                    </button>
                  </div>
                  <p className="text-sm opacity-60 mb-4">
                    {language === 'EN' ? 'Size' : 'Talla'}: {item.size}
                  </p>
                  <div className="flex items-center justify-between">
                    {/* Quantity */}
                    <div className="flex items-center gap-3">
                      <button className="w-8 h-8 border border-black/20 hover:bg-black hover:text-white transition-colors flex items-center justify-center">
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button className="w-8 h-8 border border-black/20 hover:bg-black hover:text-white transition-colors flex items-center justify-center">
                        <Plus size={14} />
                      </button>
                    </div>
                    {/* Price */}
                    <p className="text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="bg-gray-50 p-8 sticky top-32">
              <h2 className="text-2xl tracking-wide mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                {language === 'EN' ? 'Order Summary' : 'Resumen del Pedido'}
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="opacity-70">{t.subtotal}</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="opacity-70">{t.shipping}</span>
                  <span>{shipping === 0 ? t.freeShipping : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="opacity-70">{t.tax}</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-black/10 flex justify-between text-lg">
                  <span>{t.total}</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('checkout')}
                className="w-full py-4 bg-black text-white hover:bg-black/90 transition-colors tracking-wider text-sm mb-4"
              >
                {t.checkout}
              </button>

              <button
                onClick={() => onNavigate('shop')}
                className="w-full py-4 border border-black hover:bg-black hover:text-white transition-colors tracking-wider text-sm"
              >
                {t.continueShopping}
              </button>

              {shipping > 0 && (
                <p className="text-xs opacity-60 mt-4 text-center">
                  {language === 'EN'
                    ? `Add $${(200 - subtotal).toFixed(2)} more for free shipping`
                    : `Añade $${(200 - subtotal).toFixed(2)} más para envío gratis`}
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
