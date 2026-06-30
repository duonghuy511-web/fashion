import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Mock data
const monthlyRevenue = [
  { month: 'Jul', revenue: 45000 },
  { month: 'Aug', revenue: 52000 },
  { month: 'Sep', revenue: 48000 },
  { month: 'Oct', revenue: 61000 },
  { month: 'Nov', revenue: 72000 },
  { month: 'Dec', revenue: 85000 },
  { month: 'Jan', revenue: 78000 },
];

const categoryData = [
  { name: 'Jewelry', value: 45 },
  { name: 'Accessories', value: 25 },
  { name: 'Clothing', value: 20 },
  { name: 'Other', value: 10 },
];

const trafficSources = [
  { source: 'Direct', visits: 4200 },
  { source: 'Social Media', visits: 3800 },
  { source: 'Search Engine', visits: 2900 },
  { source: 'Email', visits: 1500 },
  { source: 'Referral', visits: 900 },
];

const COLORS = ['#171717', '#525252', '#a3a3a3', '#d4d4d4'];

export function Analytics() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-2xl mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
          Analytics
        </h2>
        <p className="text-neutral-600 text-sm">Detailed insights and performance metrics</p>
      </div>

      {/* Revenue Trend */}
      <div className="bg-white rounded-lg border border-neutral-200 p-6">
        <h3 className="text-lg mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
          Monthly Revenue Trend
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={monthlyRevenue}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
            <XAxis dataKey="month" stroke="#737373" style={{ fontSize: '12px' }} />
            <YAxis stroke="#737373" style={{ fontSize: '12px' }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #e5e5e5',
                borderRadius: '8px'
              }} 
            />
            <Line type="monotone" dataKey="revenue" stroke="#171717" strokeWidth={2} dot={{ fill: '#171717', r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <div className="bg-white rounded-lg border border-neutral-200 p-6">
          <h3 className="text-lg mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Sales by Category
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Traffic Sources */}
        <div className="bg-white rounded-lg border border-neutral-200 p-6">
          <h3 className="text-lg mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Traffic Sources
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={trafficSources} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis type="number" stroke="#737373" style={{ fontSize: '12px' }} />
              <YAxis dataKey="source" type="category" stroke="#737373" style={{ fontSize: '12px' }} width={100} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e5e5',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="visits" fill="#171717" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Key Metrics Table */}
      <div className="bg-white rounded-lg border border-neutral-200 p-6">
        <h3 className="text-lg mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
          Key Performance Indicators
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="text-left py-3 px-4 text-sm text-neutral-600 uppercase tracking-wider">Metric</th>
                <th className="text-right py-3 px-4 text-sm text-neutral-600 uppercase tracking-wider">Current</th>
                <th className="text-right py-3 px-4 text-sm text-neutral-600 uppercase tracking-wider">Previous</th>
                <th className="text-right py-3 px-4 text-sm text-neutral-600 uppercase tracking-wider">Change</th>
              </tr>
            </thead>
            <tbody>
              {[
                { metric: 'Conversion Rate', current: '3.24%', previous: '2.87%', change: '+12.9%', positive: true },
                { metric: 'Average Order Value', current: '$142.50', previous: '$138.20', change: '+3.1%', positive: true },
                { metric: 'Customer Lifetime Value', current: '$487.00', previous: '$456.00', change: '+6.8%', positive: true },
                { metric: 'Cart Abandonment Rate', current: '68.5%', previous: '71.2%', change: '-3.8%', positive: true },
                { metric: 'Return Rate', current: '4.2%', previous: '5.1%', change: '-17.6%', positive: true },
              ].map((row, index) => (
                <tr key={index} className="border-b border-neutral-100 last:border-0">
                  <td className="py-4 px-4 text-sm">{row.metric}</td>
                  <td className="py-4 px-4 text-sm text-right font-medium">{row.current}</td>
                  <td className="py-4 px-4 text-sm text-right text-neutral-500">{row.previous}</td>
                  <td className={`py-4 px-4 text-sm text-right ${row.positive ? 'text-green-600' : 'text-red-600'}`}>
                    {row.change}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
