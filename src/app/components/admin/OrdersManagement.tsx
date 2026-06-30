import { useState } from 'react';
import { Eye, Search, X } from 'lucide-react';

interface Order {
  id: number;
  customerName: string;
  date: string;
  total: number;
  paymentStatus: 'Paid' | 'Pending' | 'Failed';
  orderStatus: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: { name: string; quantity: number; price: number }[];
  shippingAddress: string;
  paymentMethod: string;
}

// Mock order data
const mockOrders: Order[] = [
  {
    id: 1284,
    customerName: 'Sophia Martinez',
    date: '2026-01-10',
    total: 428,
    paymentStatus: 'Paid',
    orderStatus: 'Processing',
    items: [
      { name: 'Crystal Earrings', quantity: 2, price: 129 },
      { name: 'Silk Scarf', quantity: 1, price: 79 },
    ],
    shippingAddress: '123 Main St, New York, NY 10001',
    paymentMethod: 'Credit Card',
  },
  {
    id: 1283,
    customerName: 'James Wilson',
    date: '2026-01-09',
    total: 599,
    paymentStatus: 'Paid',
    orderStatus: 'Shipped',
    items: [{ name: 'Evening Dress', quantity: 1, price: 599 }],
    shippingAddress: '456 Oak Ave, Los Angeles, CA 90001',
    paymentMethod: 'PayPal',
  },
  {
    id: 1282,
    customerName: 'Emma Thompson',
    date: '2026-01-09',
    total: 299,
    paymentStatus: 'Paid',
    orderStatus: 'Delivered',
    items: [{ name: 'Diamond Necklace', quantity: 1, price: 299 }],
    shippingAddress: '789 Elm St, Chicago, IL 60601',
    paymentMethod: 'Credit Card',
  },
  {
    id: 1281,
    customerName: 'Oliver Brown',
    date: '2026-01-08',
    total: 449,
    paymentStatus: 'Pending',
    orderStatus: 'Processing',
    items: [{ name: 'Leather Handbag', quantity: 1, price: 449 }],
    shippingAddress: '321 Pine Rd, Houston, TX 77001',
    paymentMethod: 'Bank Transfer',
  },
];

export function OrdersManagement() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter(
    (order) =>
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toString().includes(searchTerm)
  );

  const handleUpdateOrderStatus = (orderId: number, newStatus: Order['orderStatus']) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, orderStatus: newStatus } : order
      )
    );
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, orderStatus: newStatus });
    }
  };

  const getStatusColor = (status: Order['orderStatus']) => {
    switch (status) {
      case 'Processing':
        return 'bg-blue-100 text-blue-700';
      case 'Shipped':
        return 'bg-purple-100 text-purple-700';
      case 'Delivered':
        return 'bg-green-100 text-green-700';
      case 'Cancelled':
        return 'bg-red-100 text-red-700';
    }
  };

  const getPaymentStatusColor = (status: Order['paymentStatus']) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-100 text-green-700';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'Failed':
        return 'bg-red-100 text-red-700';
    }
  };

  return (
    <div className="p-8 space-y-6">
      <div>
        <h2 className="text-2xl mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
          Orders Management
        </h2>
        <p className="text-neutral-600 text-sm">Manage customer orders and fulfillment</p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" strokeWidth={1.5} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search orders by ID or customer name..."
          className="w-full pl-12 pr-4 py-3 bg-white border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900"
        />
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50">
                <th className="text-left py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Order ID</th>
                <th className="text-left py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Customer</th>
                <th className="text-left py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Date</th>
                <th className="text-right py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Total</th>
                <th className="text-center py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Payment</th>
                <th className="text-center py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Status</th>
                <th className="text-right py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50">
                  <td className="py-4 px-6 text-sm font-medium">#{order.id}</td>
                  <td className="py-4 px-6 text-sm">{order.customerName}</td>
                  <td className="py-4 px-6 text-sm text-neutral-600">{order.date}</td>
                  <td className="py-4 px-6 text-sm text-right font-medium">${order.total}</td>
                  <td className="py-4 px-6 text-center">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs ${getPaymentStatusColor(order.paymentStatus)}`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs ${getStatusColor(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                    >
                      <Eye size={18} strokeWidth={1.5} className="text-neutral-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
                Order #{selectedOrder.id}
              </h3>
              <button onClick={() => setSelectedOrder(null)}>
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Customer Information */}
              <div>
                <h4 className="text-sm uppercase tracking-wider text-neutral-600 mb-3">Customer Information</h4>
                <div className="bg-neutral-50 rounded-lg p-4 space-y-2">
                  <p className="text-sm">
                    <span className="text-neutral-600">Name:</span> {selectedOrder.customerName}
                  </p>
                  <p className="text-sm">
                    <span className="text-neutral-600">Order Date:</span> {selectedOrder.date}
                  </p>
                  <p className="text-sm">
                    <span className="text-neutral-600">Payment Method:</span> {selectedOrder.paymentMethod}
                  </p>
                </div>
              </div>

              {/* Shipping Address */}
              <div>
                <h4 className="text-sm uppercase tracking-wider text-neutral-600 mb-3">Shipping Address</h4>
                <div className="bg-neutral-50 rounded-lg p-4">
                  <p className="text-sm">{selectedOrder.shippingAddress}</p>
                </div>
              </div>

              {/* Order Items */}
              <div>
                <h4 className="text-sm uppercase tracking-wider text-neutral-600 mb-3">Order Items</h4>
                <div className="bg-neutral-50 rounded-lg p-4 space-y-3">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <div>
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="text-xs text-neutral-600">Quantity: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium">${item.price * item.quantity}</p>
                    </div>
                  ))}
                  <div className="border-t border-neutral-200 pt-3 mt-3 flex justify-between items-center">
                    <p className="text-sm font-medium">Total</p>
                    <p className="text-lg font-medium" style={{ fontFamily: 'var(--font-heading)' }}>
                      ${selectedOrder.total}
                    </p>
                  </div>
                </div>
              </div>

              {/* Status Update */}
              <div>
                <h4 className="text-sm uppercase tracking-wider text-neutral-600 mb-3">Update Order Status</h4>
                <select
                  value={selectedOrder.orderStatus}
                  onChange={(e) => handleUpdateOrderStatus(selectedOrder.id, e.target.value as Order['orderStatus'])}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900"
                >
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="px-4 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
