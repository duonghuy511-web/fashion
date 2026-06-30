import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Save, 
  RotateCcw, 
  Upload, 
  Plus, 
  Trash2, 
  Edit2,
  GripVertical,
  ChevronRight,
  Globe,
  Store,
  Tag,
  Palette,
  Ruler,
  Truck,
  CreditCard,
  Home,
  Search,
  Shield,
  Settings as SettingsIcon
} from 'lucide-react';

type SettingsSection = 
  | 'general' 
  | 'store-info' 
  | 'categories' 
  | 'colors' 
  | 'sizes' 
  | 'shipping' 
  | 'payment' 
  | 'homepage' 
  | 'seo' 
  | 'security';

export function AdminSettings() {
  const [activeSection, setActiveSection] = useState<SettingsSection>('general');
  const [hasChanges, setHasChanges] = useState(false);

  const sections = [
    { id: 'general' as SettingsSection, label: 'General', icon: Globe },
    { id: 'store-info' as SettingsSection, label: 'Store Information', icon: Store },
    { id: 'categories' as SettingsSection, label: 'Categories', icon: Tag },
    { id: 'colors' as SettingsSection, label: 'Colors', icon: Palette },
    { id: 'sizes' as SettingsSection, label: 'Sizes', icon: Ruler },
    { id: 'shipping' as SettingsSection, label: 'Shipping', icon: Truck },
    { id: 'payment' as SettingsSection, label: 'Payment', icon: CreditCard },
    { id: 'homepage' as SettingsSection, label: 'Homepage', icon: Home },
    { id: 'seo' as SettingsSection, label: 'SEO', icon: Search },
    { id: 'security' as SettingsSection, label: 'Security & System', icon: Shield },
  ];

  const handleSave = () => {
    // Save logic here
    setHasChanges(false);
    alert('Settings saved successfully!');
  };

  const handleReset = () => {
    setHasChanges(false);
    alert('Changes reset!');
  };

  return (
    <div className="flex h-full bg-white">
      {/* Sidebar Navigation */}
      <div className="w-64 bg-neutral-50 border-r border-neutral-200 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-neutral-200">
          <div className="flex items-center gap-2 text-neutral-400 text-xs mb-2">
            <span>Admin</span>
            <ChevronRight size={12} />
            <span className="text-neutral-900">Settings</span>
          </div>
          <h2 className="text-2xl font-light tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
            Settings
          </h2>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto py-4">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-6 py-3 text-sm transition-colors ${
                  activeSection === section.id
                    ? 'bg-white text-black border-l-2 border-black'
                    : 'text-neutral-600 hover:bg-white hover:text-black'
                }`}
              >
                <Icon size={18} strokeWidth={1.5} />
                <span>{section.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {activeSection === 'general' && <GeneralSettings onChange={() => setHasChanges(true)} />}
          {activeSection === 'store-info' && <StoreInfoSettings onChange={() => setHasChanges(true)} />}
          {activeSection === 'categories' && <CategoriesSettings onChange={() => setHasChanges(true)} />}
          {activeSection === 'colors' && <ColorsSettings onChange={() => setHasChanges(true)} />}
          {activeSection === 'sizes' && <SizesSettings onChange={() => setHasChanges(true)} />}
          {activeSection === 'shipping' && <ShippingSettings onChange={() => setHasChanges(true)} />}
          {activeSection === 'payment' && <PaymentSettings onChange={() => setHasChanges(true)} />}
          {activeSection === 'homepage' && <HomepageSettings onChange={() => setHasChanges(true)} />}
          {activeSection === 'seo' && <SEOSettings onChange={() => setHasChanges(true)} />}
          {activeSection === 'security' && <SecuritySettings onChange={() => setHasChanges(true)} />}
        </div>

        {/* Sticky Footer with Actions */}
        <div className="border-t border-neutral-200 bg-white p-6 flex items-center justify-between">
          <div className="text-sm text-neutral-500">
            {hasChanges && <span className="text-amber-600">● Unsaved changes</span>}
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="px-6 py-2.5 border border-neutral-300 text-neutral-700 text-sm hover:bg-neutral-50 transition-colors flex items-center gap-2"
            >
              <RotateCcw size={16} />
              Reset
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2.5 bg-black text-white text-sm hover:bg-neutral-800 transition-colors flex items-center gap-2"
            >
              <Save size={16} />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// General Settings Section
function GeneralSettings({ onChange }: { onChange: () => void }) {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h3 className="text-xl mb-6 tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
          General Settings
        </h3>
      </div>

      {/* Brand Name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-2 text-neutral-700">Brand Name (English)</label>
          <input
            type="text"
            defaultValue="CRYSTAL"
            onChange={onChange}
            className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm"
          />
        </div>
        <div>
          <label className="block text-sm mb-2 text-neutral-700">Brand Name (Spanish)</label>
          <input
            type="text"
            defaultValue="CRYSTAL"
            onChange={onChange}
            className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm"
          />
        </div>
      </div>

      {/* Logo & Favicon */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm mb-2 text-neutral-700">Logo</label>
          <div className="border-2 border-dashed border-neutral-300 p-6 text-center hover:border-black transition-colors cursor-pointer">
            <Upload size={24} className="mx-auto mb-2 text-neutral-400" />
            <p className="text-xs text-neutral-500">Click to upload or drag and drop</p>
            <p className="text-xs text-neutral-400 mt-1">SVG, PNG, JPG (max 2MB)</p>
          </div>
        </div>
        <div>
          <label className="block text-sm mb-2 text-neutral-700">Favicon</label>
          <div className="border-2 border-dashed border-neutral-300 p-6 text-center hover:border-black transition-colors cursor-pointer">
            <Upload size={24} className="mx-auto mb-2 text-neutral-400" />
            <p className="text-xs text-neutral-500">Click to upload or drag and drop</p>
            <p className="text-xs text-neutral-400 mt-1">ICO, PNG (32x32px)</p>
          </div>
        </div>
      </div>

      {/* Language & Locale */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-2 text-neutral-700">Default Language</label>
          <select 
            onChange={onChange}
            className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm bg-white"
          >
            <option>English</option>
            <option>Spanish</option>
          </select>
        </div>
        <div>
          <label className="block text-sm mb-2 text-neutral-700">Supported Languages</label>
          <select 
            multiple 
            onChange={onChange}
            className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm bg-white h-24"
          >
            <option selected>English</option>
            <option selected>Spanish</option>
          </select>
        </div>
      </div>

      {/* Time & Currency */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm mb-2 text-neutral-700">Time Zone</label>
          <select 
            onChange={onChange}
            className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm bg-white"
          >
            <option>UTC-5 (EST)</option>
            <option>UTC+0 (GMT)</option>
            <option>UTC+1 (CET)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm mb-2 text-neutral-700">Currency</label>
          <select 
            onChange={onChange}
            className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm bg-white"
          >
            <option>USD ($)</option>
            <option>EUR (€)</option>
            <option>GBP (£)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm mb-2 text-neutral-700">Date Format</label>
          <select 
            onChange={onChange}
            className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm bg-white"
          >
            <option>MM/DD/YYYY</option>
            <option>DD/MM/YYYY</option>
            <option>YYYY-MM-DD</option>
          </select>
        </div>
      </div>
    </div>
  );
}

// Store Information Settings
function StoreInfoSettings({ onChange }: { onChange: () => void }) {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h3 className="text-xl mb-6 tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
          Store Information
        </h3>
      </div>

      <div>
        <label className="block text-sm mb-2 text-neutral-700">Company Name</label>
        <input
          type="text"
          defaultValue="CRYSTAL Fashion Inc."
          onChange={onChange}
          className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm"
        />
      </div>

      <div>
        <label className="block text-sm mb-2 text-neutral-700">Legal Address</label>
        <textarea
          defaultValue="123 Fashion Avenue, New York, NY 10001"
          onChange={onChange}
          rows={3}
          className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm resize-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-2 text-neutral-700">Support Email</label>
          <input
            type="email"
            defaultValue="support@crystal.com"
            onChange={onChange}
            className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm"
          />
        </div>
        <div>
          <label className="block text-sm mb-2 text-neutral-700">Support Phone</label>
          <input
            type="tel"
            defaultValue="+1 (555) 123-4567"
            onChange={onChange}
            className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm"
          />
        </div>
      </div>

      {/* Social Media */}
      <div>
        <label className="block text-sm mb-4 text-neutral-700">Social Media Links</label>
        <div className="space-y-3">
          {['Instagram', 'TikTok', 'Facebook', 'LinkedIn'].map((platform) => (
            <div key={platform} className="flex items-center gap-3">
              <span className="w-24 text-sm text-neutral-600">{platform}</span>
              <input
                type="url"
                placeholder={`https://${platform.toLowerCase()}.com/crystal`}
                onChange={onChange}
                className="flex-1 px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Categories Settings
function CategoriesSettings({ onChange }: { onChange: () => void }) {
  const [categories, setCategories] = useState([
    { id: 1, name: 'Women', nameES: 'Mujer', visible: true, order: 1 },
    { id: 2, name: 'Men', nameES: 'Hombre', visible: true, order: 2 },
    { id: 3, name: 'Accessories', nameES: 'Accesorios', visible: true, order: 3 },
    { id: 4, name: 'Kids', nameES: 'Niños', visible: true, order: 4 },
  ]);

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
          Categories
        </h3>
        <button 
          onClick={onChange}
          className="flex items-center gap-2 px-4 py-2 bg-black text-white text-sm hover:bg-neutral-800 transition-colors"
        >
          <Plus size={16} />
          Add Category
        </button>
      </div>

      <div className="border border-neutral-200 rounded-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-neutral-50 border-b border-neutral-200">
            <tr>
              <th className="text-left px-4 py-3 text-xs font-medium text-neutral-600 uppercase tracking-wider w-12"></th>
              <th className="text-left px-4 py-3 text-xs font-medium text-neutral-600 uppercase tracking-wider">Name (EN)</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-neutral-600 uppercase tracking-wider">Name (ES)</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-neutral-600 uppercase tracking-wider">Visible</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-neutral-600 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-neutral-200">
            {categories.map((category) => (
              <tr key={category.id} className="hover:bg-neutral-50">
                <td className="px-4 py-4">
                  <GripVertical size={16} className="text-neutral-400 cursor-move" />
                </td>
                <td className="px-4 py-4 text-sm">{category.name}</td>
                <td className="px-4 py-4 text-sm">{category.nameES}</td>
                <td className="px-4 py-4">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={category.visible} 
                      onChange={onChange}
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
                  </label>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={onChange}
                      className="p-1.5 hover:bg-neutral-100 rounded transition-colors"
                    >
                      <Edit2 size={16} className="text-neutral-600" />
                    </button>
                    <button 
                      onClick={onChange}
                      className="p-1.5 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 size={16} className="text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Colors Settings
function ColorsSettings({ onChange }: { onChange: () => void }) {
  const [colors, setColors] = useState([
    { id: 1, name: 'Black', nameES: 'Negro', hex: '#000000' },
    { id: 2, name: 'White', nameES: 'Blanco', hex: '#FFFFFF' },
    { id: 3, name: 'Navy', nameES: 'Azul Marino', hex: '#1E3A5F' },
    { id: 4, name: 'Grey', nameES: 'Gris', hex: '#9CA3AF' },
    { id: 5, name: 'Beige', nameES: 'Beige', hex: '#D4C5B9' },
  ]);

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
          Colors
        </h3>
        <button 
          onClick={onChange}
          className="flex items-center gap-2 px-4 py-2 bg-black text-white text-sm hover:bg-neutral-800 transition-colors"
        >
          <Plus size={16} />
          Add Color
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {colors.map((color) => (
          <div key={color.id} className="border border-neutral-200 p-4 rounded-sm hover:border-black transition-colors">
            <div className="flex items-center gap-4">
              <div 
                className="w-12 h-12 rounded-full border-2 border-neutral-300"
                style={{ backgroundColor: color.hex }}
              />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{color.name}</span>
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={onChange}
                      className="p-1.5 hover:bg-neutral-100 rounded transition-colors"
                    >
                      <Edit2 size={14} className="text-neutral-600" />
                    </button>
                    <button 
                      onClick={onChange}
                      className="p-1.5 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 size={14} className="text-red-600" />
                    </button>
                  </div>
                </div>
                <div className="text-xs text-neutral-500">{color.nameES}</div>
                <div className="text-xs text-neutral-400 mt-1">{color.hex}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Sizes Settings
function SizesSettings({ onChange }: { onChange: () => void }) {
  return (
    <div className="max-w-3xl space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-xl tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
          Sizes
        </h3>
        <button 
          onClick={onChange}
          className="flex items-center gap-2 px-4 py-2 bg-black text-white text-sm hover:bg-neutral-800 transition-colors"
        >
          <Plus size={16} />
          Add Size
        </button>
      </div>

      <div>
        <label className="block text-sm mb-2 text-neutral-700">Size System</label>
        <select 
          onChange={onChange}
          className="w-full md:w-64 px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm bg-white"
        >
          <option>US</option>
          <option>EU</option>
          <option>UK</option>
        </select>
      </div>

      <div className="border border-neutral-200 rounded-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-neutral-50 border-b border-neutral-200">
            <tr>
              <th className="text-left px-4 py-3 text-xs font-medium text-neutral-600 uppercase tracking-wider">Size</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-neutral-600 uppercase tracking-wider">Category</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-neutral-600 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-neutral-200">
            {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
              <tr key={size} className="hover:bg-neutral-50">
                <td className="px-4 py-4 text-sm font-medium">{size}</td>
                <td className="px-4 py-4 text-sm text-neutral-600">Clothing</td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={onChange}
                      className="p-1.5 hover:bg-neutral-100 rounded transition-colors"
                    >
                      <Edit2 size={16} className="text-neutral-600" />
                    </button>
                    <button 
                      onClick={onChange}
                      className="p-1.5 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 size={16} className="text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Shipping Settings
function ShippingSettings({ onChange }: { onChange: () => void }) {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h3 className="text-xl mb-6 tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
          Shipping Settings
        </h3>
      </div>

      <div className="flex items-center justify-between p-4 border border-neutral-200 rounded-sm">
        <div>
          <div className="text-sm font-medium mb-1">Enable Shipping</div>
          <div className="text-xs text-neutral-500">Allow customers to select shipping options</div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input 
            type="checkbox" 
            defaultChecked 
            onChange={onChange}
            className="sr-only peer" 
          />
          <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
        </label>
      </div>

      <div>
        <label className="block text-sm mb-2 text-neutral-700">Free Shipping Threshold</label>
        <div className="flex items-center gap-2">
          <span className="text-neutral-600">$</span>
          <input
            type="number"
            defaultValue="100"
            onChange={onChange}
            className="w-32 px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <label className="block text-sm text-neutral-700">Delivery Zones</label>
          <button 
            onClick={onChange}
            className="flex items-center gap-2 px-3 py-1.5 border border-neutral-300 text-sm hover:bg-neutral-50 transition-colors"
          >
            <Plus size={14} />
            Add Zone
          </button>
        </div>
        <div className="border border-neutral-200 rounded-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-neutral-50 border-b border-neutral-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-medium text-neutral-600 uppercase tracking-wider">Country/Region</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-neutral-600 uppercase tracking-wider">Cost</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-neutral-600 uppercase tracking-wider">Est. Time</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-neutral-600 uppercase tracking-wider">COD</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-neutral-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-neutral-200">
              {[
                { region: 'United States', cost: '$5.00', time: '3-5 days', cod: true },
                { region: 'Europe', cost: '$15.00', time: '7-10 days', cod: false },
                { region: 'Asia', cost: '$20.00', time: '10-14 days', cod: true },
              ].map((zone, index) => (
                <tr key={index} className="hover:bg-neutral-50">
                  <td className="px-4 py-4 text-sm">{zone.region}</td>
                  <td className="px-4 py-4 text-sm">{zone.cost}</td>
                  <td className="px-4 py-4 text-sm text-neutral-600">{zone.time}</td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                      zone.cod ? 'bg-green-100 text-green-800' : 'bg-neutral-100 text-neutral-600'
                    }`}>
                      {zone.cod ? 'Available' : 'Not Available'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={onChange}
                        className="p-1.5 hover:bg-neutral-100 rounded transition-colors"
                      >
                        <Edit2 size={16} className="text-neutral-600" />
                      </button>
                      <button 
                        onClick={onChange}
                        className="p-1.5 hover:bg-red-50 rounded transition-colors"
                      >
                        <Trash2 size={16} className="text-red-600" />
                      </button>
                    </div>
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

// Payment Settings
function PaymentSettings({ onChange }: { onChange: () => void }) {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h3 className="text-xl mb-6 tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
          Payment Settings
        </h3>
      </div>

      {/* Cash on Delivery */}
      <div className="border border-neutral-200 rounded-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-sm font-medium mb-1">Cash on Delivery (COD)</div>
            <div className="text-xs text-neutral-500">Accept payment on delivery</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              defaultChecked 
              onChange={onChange}
              className="sr-only peer" 
            />
            <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
          </label>
        </div>
        <div>
          <label className="block text-xs mb-2 text-neutral-600">COD Extra Fee</label>
          <div className="flex items-center gap-2">
            <span className="text-neutral-600">$</span>
            <input
              type="number"
              defaultValue="2.00"
              onChange={onChange}
              className="w-32 px-4 py-2 border border-neutral-300 focus:border-black focus:outline-none text-sm"
            />
          </div>
        </div>
      </div>

      {/* Default Payment Method */}
      <div>
        <label className="block text-sm mb-2 text-neutral-700">Default Payment Method</label>
        <select 
          onChange={onChange}
          className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm bg-white"
        >
          <option>Cash on Delivery</option>
          <option>Credit Card</option>
          <option>PayPal</option>
          <option>Stripe</option>
        </select>
      </div>
    </div>
  );
}

// Homepage Settings
function HomepageSettings({ onChange }: { onChange: () => void }) {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h3 className="text-xl mb-6 tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
          Homepage Settings
        </h3>
      </div>

      {/* Promotional Banner */}
      <div className="border border-neutral-200 rounded-sm p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium mb-1">Promotional Banner</div>
            <div className="text-xs text-neutral-500">Display announcement bar at the top</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              defaultChecked 
              onChange={onChange}
              className="sr-only peer" 
            />
            <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
          </label>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs mb-2 text-neutral-600">Text (English)</label>
            <input
              type="text"
              defaultValue="Limited Time: Extra 20% off sale items"
              onChange={onChange}
              className="w-full px-4 py-2 border border-neutral-300 focus:border-black focus:outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-xs mb-2 text-neutral-600">Text (Spanish)</label>
            <input
              type="text"
              defaultValue="Tiempo Limitado: 20% extra de descuento"
              onChange={onChange}
              className="w-full px-4 py-2 border border-neutral-300 focus:border-black focus:outline-none text-sm"
            />
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div>
        <label className="block text-sm mb-2 text-neutral-700">Hero Image</label>
        <div className="border-2 border-dashed border-neutral-300 p-8 text-center hover:border-black transition-colors cursor-pointer">
          <Upload size={32} className="mx-auto mb-3 text-neutral-400" />
          <p className="text-sm text-neutral-600 mb-1">Click to upload or drag and drop</p>
          <p className="text-xs text-neutral-400">JPG, PNG (min 1920x1080px, max 5MB)</p>
        </div>
      </div>

      {/* Featured Categories */}
      <div>
        <label className="block text-sm mb-3 text-neutral-700">Featured Categories</label>
        <div className="space-y-2">
          {['Women', 'Men', 'Accessories', 'Kids'].map((category) => (
            <label key={category} className="flex items-center gap-3 p-3 border border-neutral-200 rounded-sm hover:bg-neutral-50 cursor-pointer">
              <input type="checkbox" defaultChecked onChange={onChange} className="w-4 h-4" />
              <span className="text-sm">{category}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

// SEO Settings
function SEOSettings({ onChange }: { onChange: () => void }) {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h3 className="text-xl mb-6 tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
          SEO Settings
        </h3>
      </div>

      <div>
        <label className="block text-sm mb-2 text-neutral-700">Default Meta Title</label>
        <input
          type="text"
          defaultValue="CRYSTAL - Luxury Fashion Redefined"
          onChange={onChange}
          className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm"
        />
        <p className="text-xs text-neutral-500 mt-1">Recommended: 50-60 characters</p>
      </div>

      <div>
        <label className="block text-sm mb-2 text-neutral-700">Meta Description</label>
        <textarea
          defaultValue="Discover refined elegance with CRYSTAL. Shop luxury fashion pieces designed for the modern individual."
          onChange={onChange}
          rows={3}
          className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm resize-none"
        />
        <p className="text-xs text-neutral-500 mt-1">Recommended: 150-160 characters</p>
      </div>

      <div>
        <label className="block text-sm mb-2 text-neutral-700">Open Graph Image</label>
        <div className="border-2 border-dashed border-neutral-300 p-6 text-center hover:border-black transition-colors cursor-pointer">
          <Upload size={24} className="mx-auto mb-2 text-neutral-400" />
          <p className="text-xs text-neutral-500">Click to upload or drag and drop</p>
          <p className="text-xs text-neutral-400 mt-1">JPG, PNG (1200x630px recommended)</p>
        </div>
      </div>

      <div className="flex items-center justify-between p-4 border border-neutral-200 rounded-sm">
        <div>
          <div className="text-sm font-medium mb-1">Search Engine Indexing</div>
          <div className="text-xs text-neutral-500">Allow search engines to index your site</div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input 
            type="checkbox" 
            defaultChecked 
            onChange={onChange}
            className="sr-only peer" 
          />
          <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
        </label>
      </div>
    </div>
  );
}

// Security & System Settings
function SecuritySettings({ onChange }: { onChange: () => void }) {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h3 className="text-xl mb-6 tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
          Security & System
        </h3>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 border border-neutral-200 rounded-sm">
          <div>
            <div className="text-sm font-medium mb-1">Two-Factor Authentication</div>
            <div className="text-xs text-neutral-500">Require 2FA for admin login</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              onChange={onChange}
              className="sr-only peer" 
            />
            <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
          </label>
        </div>

        <div className="flex items-center justify-between p-4 border border-neutral-200 rounded-sm">
          <div>
            <div className="text-sm font-medium mb-1">Maintenance Mode</div>
            <div className="text-xs text-neutral-500">Temporarily disable the storefront</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              onChange={onChange}
              className="sr-only peer" 
            />
            <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm mb-2 text-neutral-700">Session Timeout (minutes)</label>
        <input
          type="number"
          defaultValue="30"
          onChange={onChange}
          className="w-32 px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm"
        />
      </div>

      <div>
        <label className="block text-sm mb-2 text-neutral-700">Password Policy</label>
        <select 
          onChange={onChange}
          className="w-full px-4 py-2.5 border border-neutral-300 focus:border-black focus:outline-none text-sm bg-white"
        >
          <option>Standard (8+ characters)</option>
          <option>Strong (12+ characters, mixed case, numbers, symbols)</option>
          <option>Maximum (16+ characters, all requirements)</option>
        </select>
      </div>

      <div className="border-t border-neutral-200 pt-8">
        <h4 className="text-sm font-medium mb-4">System Maintenance</h4>
        <div className="flex gap-3">
          <button 
            onClick={onChange}
            className="px-6 py-2.5 border border-neutral-300 text-neutral-700 text-sm hover:bg-neutral-50 transition-colors"
          >
            Create Backup
          </button>
          <button 
            onClick={onChange}
            className="px-6 py-2.5 border border-neutral-300 text-neutral-700 text-sm hover:bg-neutral-50 transition-colors"
          >
            Clear Cache
          </button>
        </div>
      </div>
    </div>
  );
}
