import { DollarSign, ShoppingCart, Package, Users, Mail } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data
const salesData = [
  { date: 'Jan 1', sales: 12400 },
  { date: 'Jan 2', sales: 15200 },
  { date: 'Jan 3', sales: 13800 },
  { date: 'Jan 4', sales: 18900 },
  { date: 'Jan 5', sales: 16700 },
  { date: 'Jan 6', sales: 21000 },
  { date: 'Jan 7', sales: 19500 },
];

const ordersData = [
  { day: 'Mon', orders: 45 },
  { day: 'Tue', orders: 52 },
  { day: 'Wed', orders: 48 },
  { day: 'Thu', orders: 65 },
  { day: 'Fri', orders: 72 },
  { day: 'Sat', orders: 58 },
  { day: 'Sun', orders: 41 },
];

interface KPICardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend?: string;
}

function KPICard({ title, value, icon, trend }: KPICardProps) {
  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-neutral-600 uppercase tracking-wider">{title}</span>
        <div className="w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center text-neutral-700">
          {icon}
        </div>
      </div>
      <div className="text-3xl mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
        {value}
      </div>
      {trend && <div className="text-xs text-green-600">{trend}</div>}
    </div>
  );
}

export function DashboardOverview() {
  return (
    <div className="p-8 space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <KPICard
          title="Total Sales"
          value="$127,430"
          icon={<DollarSign size={20} strokeWidth={1.5} />}
          trend="+12.5% from last month"
        />
        <KPICard
          title="Total Orders"
          value="1,284"
          icon={<ShoppingCart size={20} strokeWidth={1.5} />}
          trend="+8.2% from last month"
        />
        <KPICard
          title="Total Products"
          value="156"
          icon={<Package size={20} strokeWidth={1.5} />}
        />
        <KPICard
          title="Total Users"
          value="3,492"
          icon={<Users size={20} strokeWidth={1.5} />}
          trend="+15.3% from last month"
        />
        <KPICard
          title="Subscribers"
          value="2,847"
          icon={<Mail size={20} strokeWidth={1.5} />}
          trend="+9.7% from last month"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <div className="bg-white rounded-lg border border-neutral-200 p-6">
          <h3 className="text-lg mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Sales Over Time
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="date" stroke="#737373" style={{ fontSize: '12px' }} />
              <YAxis stroke="#737373" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e5e5',
                  borderRadius: '8px'
                }} 
              />
              <Line type="monotone" dataKey="sales" stroke="#171717" strokeWidth={2} dot={{ fill: '#171717' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Orders Chart */}
        <div className="bg-white rounded-lg border border-neutral-200 p-6">
          <h3 className="text-lg mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Orders Per Day
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ordersData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="day" stroke="#737373" style={{ fontSize: '12px' }} />
              <YAxis stroke="#737373" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e5e5',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="orders" fill="#171717" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg border border-neutral-200 p-6">
        <h3 className="text-lg mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
          Recent Activity
        </h3>
        <div className="space-y-4">
          {[
            { action: 'New order #1284', time: '2 minutes ago', type: 'order' },
            { action: 'Product "Crystal Earrings" updated', time: '15 minutes ago', type: 'product' },
            { action: 'New user registration', time: '1 hour ago', type: 'user' },
            { action: 'Order #1283 shipped', time: '2 hours ago', type: 'order' },
            { action: 'Newsletter sent to 2,847 subscribers', time: '3 hours ago', type: 'newsletter' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b border-neutral-100 last:border-0">
              <div>
                <p className="text-sm text-neutral-900">{activity.action}</p>
                <p className="text-xs text-neutral-500 mt-1">{activity.time}</p>
              </div>
              <span className="text-xs px-3 py-1 bg-neutral-100 rounded-full capitalize">
                {activity.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
