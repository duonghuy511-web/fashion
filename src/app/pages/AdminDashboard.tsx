import { useState } from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  Mail, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings,
  LogOut,
  Menu,
  X,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DashboardOverview } from '../components/admin/DashboardOverview';
import { Analytics } from '../components/admin/Analytics';
import { Newsletter } from '../components/admin/Newsletter';
import { ProductsManagement } from '../components/admin/ProductsManagement';
import { LookbookManagement } from '../components/admin/LookbookManagement';
import { OrdersManagement } from '../components/admin/OrdersManagement';
import { UsersManagement } from '../components/admin/UsersManagement';
import { AdminSettings } from '../components/admin/AdminSettings';

type AdminSection = 'dashboard' | 'analytics' | 'newsletter' | 'products' | 'lookbook' | 'orders' | 'users' | 'settings';

export function AdminDashboard() {
  const [currentSection, setCurrentSection] = useState<AdminSection>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard' as AdminSection, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'analytics' as AdminSection, label: 'Analytics', icon: BarChart3 },
    { id: 'newsletter' as AdminSection, label: 'Newsletter', icon: Mail },
    { id: 'products' as AdminSection, label: 'Products', icon: Package },
    { id: 'lookbook' as AdminSection, label: 'Lookbook', icon: BookOpen },
    { id: 'orders' as AdminSection, label: 'Orders', icon: ShoppingCart },
    { id: 'users' as AdminSection, label: 'Users', icon: Users },
    { id: 'settings' as AdminSection, label: 'Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (currentSection) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'analytics':
        return <Analytics />;
      case 'newsletter':
        return <Newsletter />;
      case 'products':
        return <ProductsManagement />;
      case 'lookbook':
        return <LookbookManagement />;
      case 'orders':
        return <OrdersManagement />;
      case 'users':
        return <UsersManagement />;
      case 'settings':
        return <AdminSettings />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex h-screen bg-neutral-50">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-neutral-900 text-white transition-all duration-300 flex flex-col`}
      >
        {/* Logo & Toggle */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-neutral-800">
          {sidebarOpen && (
            <h1 className="text-lg tracking-wider" style={{ fontFamily: 'var(--font-heading)' }}>
              CRYSTAL
            </h1>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hover:bg-neutral-800 p-2 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 py-6 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentSection(item.id)}
                className={`w-full flex items-center gap-4 px-6 py-3 transition-colors ${
                  currentSection === item.id
                    ? 'bg-neutral-800 text-white border-l-2 border-white'
                    : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
                }`}
              >
                <Icon size={20} strokeWidth={1.5} />
                {sidebarOpen && <span className="text-sm">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-6 border-t border-neutral-800">
          <button className="w-full flex items-center gap-4 text-neutral-400 hover:text-white transition-colors">
            <LogOut size={20} strokeWidth={1.5} />
            {sidebarOpen && <span className="text-sm">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-neutral-200 flex items-center justify-between px-8">
          <div>
            <h2 className="text-xl capitalize" style={{ fontFamily: 'var(--font-heading)' }}>
              {currentSection}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-neutral-600">Admin User</span>
            <div className="w-10 h-10 bg-neutral-900 rounded-full flex items-center justify-center text-white text-sm">
              A
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}