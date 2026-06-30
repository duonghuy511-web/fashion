import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Package, MapPin, Heart, LogOut } from 'lucide-react';

interface AccountProps {
  onNavigate: (page: string) => void;
  language: 'EN' | 'ES';
}

export function Account({ onNavigate, language }: AccountProps) {
  const [activeTab, setActiveTab] = useState('orders');

  const content = {
    EN: {
      account: 'My Account',
      profile: 'Profile',
      orders: 'Orders',
      addresses: 'Addresses',
      wishlist: 'Wishlist',
      logout: 'Logout',
      welcome: 'Welcome back',
      noOrders: 'No orders yet',
      startShopping: 'Start Shopping',
      orderNumber: 'Order',
      date: 'Date',
      total: 'Total',
      status: 'Status',
      viewOrder: 'View Order',
      delivered: 'Delivered',
      processing: 'Processing',
      shipped: 'Shipped',
      noAddresses: 'No saved addresses',
      addAddress: 'Add New Address',
      defaultAddress: 'Default',
      edit: 'Edit',
      remove: 'Remove',
      emptyWishlist: 'Your wishlist is empty',
      addToCart: 'Add to Cart',
    },
    ES: {
      account: 'Mi Cuenta',
      profile: 'Perfil',
      orders: 'Pedidos',
      addresses: 'Direcciones',
      wishlist: 'Favoritos',
      logout: 'Cerrar Sesión',
      welcome: 'Bienvenido de nuevo',
      noOrders: 'Aún no hay pedidos',
      startShopping: 'Comenzar a Comprar',
      orderNumber: 'Pedido',
      date: 'Fecha',
      total: 'Total',
      status: 'Estado',
      viewOrder: 'Ver Pedido',
      delivered: 'Entregado',
      processing: 'Procesando',
      shipped: 'Enviado',
      noAddresses: 'No hay direcciones guardadas',
      addAddress: 'Añadir Nueva Dirección',
      defaultAddress: 'Predeterminada',
      edit: 'Editar',
      remove: 'Eliminar',
      emptyWishlist: 'Tu lista de favoritos está vacía',
      addToCart: 'Añadir al Carrito',
    },
  };

  const t = content[language];

  // Mock data
  const orders = [
    {
      id: '#CR-2026-0123',
      date: 'January 5, 2026',
      total: 890.0,
      status: 'delivered',
      items: 2,
    },
    {
      id: '#CR-2025-0456',
      date: 'December 20, 2025',
      total: 1245.0,
      status: 'processing',
      items: 3,
    },
  ];

  const addresses = [
    {
      id: 1,
      name: 'John Doe',
      address: '123 Fashion Street',
      city: 'New York, NY 10001',
      isDefault: true,
    },
  ];

  const wishlistItems = [
    {
      id: 1,
      name: 'Silk Evening Dress',
      price: 890,
      image:
        'https://images.unsplash.com/photo-1706099347777-002ab5e8190c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwZWRpdG9yaWFsJTIwd29tYW58ZW58MXx8fHwxNzY3ODY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      id: 2,
      name: 'Leather Handbag',
      price: 1200,
      image:
        'https://images.unsplash.com/photo-1575201046471-082b5c1a1e79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBsdXh1cnl8ZW58MXx8fHwxNzY3ODQzOTEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  const tabs = [
    { id: 'orders', icon: Package, label: t.orders },
    { id: 'addresses', icon: MapPin, label: t.addresses },
    { id: 'wishlist', icon: Heart, label: t.wishlist },
    { id: 'profile', icon: User, label: t.profile },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl tracking-wide mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
            {t.account}
          </h1>
          <p className="text-sm opacity-60">{t.welcome}, John</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'bg-black text-white'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.5} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm bg-gray-50 hover:bg-gray-100 transition-colors text-red-600">
                <LogOut size={18} strokeWidth={1.5} />
                <span>{t.logout}</span>
              </button>
            </nav>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div>
                <h2 className="text-2xl tracking-wide mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
                  {t.orders}
                </h2>
                {orders.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-lg opacity-60 mb-6">{t.noOrders}</p>
                    <button
                      onClick={() => onNavigate('shop')}
                      className="px-8 py-3 bg-black text-white hover:bg-black/90 transition-colors tracking-wider text-sm"
                    >
                      {t.startShopping}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="bg-gray-50 p-6">
                        <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                          <div>
                            <p className="text-sm opacity-60 mb-1">
                              {t.orderNumber} {order.id}
                            </p>
                            <p className="text-sm opacity-60">{order.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg mb-1">${order.total.toFixed(2)}</p>
                            <p
                              className={`text-xs tracking-wider uppercase ${
                                order.status === 'delivered'
                                  ? 'text-green-600'
                                  : order.status === 'shipped'
                                  ? 'text-blue-600'
                                  : 'text-yellow-600'
                              }`}
                            >
                              {t[order.status as keyof typeof t]}
                            </p>
                          </div>
                        </div>
                        <button className="text-sm underline opacity-60 hover:opacity-100 transition-opacity">
                          {t.viewOrder}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div>
                <h2 className="text-2xl tracking-wide mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
                  {t.addresses}
                </h2>
                <div className="space-y-4 mb-6">
                  {addresses.map((address) => (
                    <div key={address.id} className="bg-gray-50 p-6">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="mb-1">{address.name}</p>
                          <p className="text-sm opacity-60">{address.address}</p>
                          <p className="text-sm opacity-60">{address.city}</p>
                        </div>
                        {address.isDefault && (
                          <span className="text-xs tracking-wider uppercase bg-black text-white px-2 py-1">
                            {t.defaultAddress}
                          </span>
                        )}
                      </div>
                      <div className="flex gap-4 mt-4">
                        <button className="text-sm underline opacity-60 hover:opacity-100 transition-opacity">
                          {t.edit}
                        </button>
                        <button className="text-sm underline opacity-60 hover:opacity-100 transition-opacity text-red-600">
                          {t.remove}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="px-6 py-3 border border-black hover:bg-black hover:text-white transition-colors tracking-wider text-sm">
                  {t.addAddress}
                </button>
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div>
                <h2 className="text-2xl tracking-wide mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
                  {t.wishlist}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {wishlistItems.map((item) => (
                    <div key={item.id}>
                      <div className="aspect-square bg-gray-100 mb-4 overflow-hidden group">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <h3 className="text-sm mb-2">{item.name}</h3>
                      <p className="text-sm mb-4">${item.price.toFixed(2)}</p>
                      <button className="w-full py-2 text-xs border border-black hover:bg-black hover:text-white transition-colors tracking-wider uppercase">
                        {t.addToCart}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-2xl tracking-wide mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
                  {t.profile}
                </h2>
                <form className="space-y-6 max-w-xl">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2 opacity-70">
                        {language === 'EN' ? 'First Name' : 'Nombre'}
                      </label>
                      <input
                        type="text"
                        defaultValue="John"
                        className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 opacity-70">
                        {language === 'EN' ? 'Last Name' : 'Apellido'}
                      </label>
                      <input
                        type="text"
                        defaultValue="Doe"
                        className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-2 opacity-70">Email</label>
                    <input
                      type="email"
                      defaultValue="john@example.com"
                      className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2 opacity-70">
                      {language === 'EN' ? 'Phone' : 'Teléfono'}
                    </label>
                    <input
                      type="tel"
                      defaultValue="+1 (212) 555-0123"
                      className="w-full px-4 py-3 bg-gray-50 border border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                    />
                  </div>

                  <button className="px-8 py-3 bg-black text-white hover:bg-black/90 transition-colors tracking-wider text-sm">
                    {language === 'EN' ? 'Save Changes' : 'Guardar Cambios'}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
