import { useState } from 'react';
import { Plus, Edit2, Trash2, Search, X, Upload } from 'lucide-react';

interface Lookbook {
  id: number;
  title: string;
  description: string;
  season: string;
  status: 'Published' | 'Draft';
  coverImage: string;
  galleryImages: string[];
  createdDate: string;
}

// Mock lookbook data
const mockLookbooks: Lookbook[] = [
  {
    id: 1,
    title: 'Spring Elegance 2025',
    description: 'Discover our spring collection featuring light fabrics and pastel tones',
    season: 'Spring 2025',
    status: 'Published',
    coverImage: '🌸',
    galleryImages: ['🌸', '🌷', '🌺'],
    createdDate: '2025-01-15',
  },
  {
    id: 2,
    title: 'Winter Luxe',
    description: 'Embrace the season with our luxurious winter pieces',
    season: 'Winter 2024',
    status: 'Published',
    coverImage: '❄️',
    galleryImages: ['❄️', '🧥', '🧣'],
    createdDate: '2024-11-20',
  },
  {
    id: 3,
    title: 'Summer Essentials',
    description: 'Light, airy, and effortlessly chic summer pieces',
    season: 'Summer 2025',
    status: 'Draft',
    coverImage: '☀️',
    galleryImages: ['☀️', '👗', '👒'],
    createdDate: '2025-01-28',
  },
];

export function LookbookManagement() {
  const [lookbooks, setLookbooks] = useState<Lookbook[]>(mockLookbooks);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingLookbook, setEditingLookbook] = useState<Lookbook | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    season: '',
    status: 'Draft' as 'Published' | 'Draft',
    coverImage: '',
    galleryImages: [] as string[],
  });

  const filteredLookbooks = lookbooks.filter(
    (lookbook) =>
      lookbook.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lookbook.season.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddLookbook = () => {
    setEditingLookbook(null);
    setFormData({
      title: '',
      description: '',
      season: '',
      status: 'Draft',
      coverImage: '',
      galleryImages: [],
    });
    setShowModal(true);
  };

  const handleEditLookbook = (lookbook: Lookbook) => {
    setEditingLookbook(lookbook);
    setFormData({
      title: lookbook.title,
      description: lookbook.description,
      season: lookbook.season,
      status: lookbook.status,
      coverImage: lookbook.coverImage,
      galleryImages: lookbook.galleryImages,
    });
    setShowModal(true);
  };

  const handleDeleteLookbook = (id: number) => {
    if (confirm('Are you sure you want to delete this lookbook?')) {
      setLookbooks(lookbooks.filter((l) => l.id !== id));
    }
  };

  const handleSaveLookbook = () => {
    if (editingLookbook) {
      setLookbooks(
        lookbooks.map((l) =>
          l.id === editingLookbook.id
            ? { ...l, ...formData }
            : l
        )
      );
    } else {
      const newLookbook: Lookbook = {
        id: lookbooks.length + 1,
        ...formData,
        coverImage: formData.coverImage || '📸',
        createdDate: new Date().toISOString().split('T')[0],
      };
      setLookbooks([...lookbooks, newLookbook]);
    }
    setShowModal(false);
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
            Lookbook Management
          </h2>
          <p className="text-neutral-600 text-sm">Manage lookbook content for the public website</p>
        </div>
        <button
          onClick={handleAddLookbook}
          className="flex items-center gap-2 px-4 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors"
        >
          <Plus size={18} strokeWidth={1.5} />
          <span className="text-sm">Add Lookbook</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" strokeWidth={1.5} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search lookbooks..."
          className="w-full pl-12 pr-4 py-3 bg-white border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900"
        />
      </div>

      {/* Lookbooks Table */}
      <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50">
                <th className="text-left py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Cover</th>
                <th className="text-left py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Title</th>
                <th className="text-left py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Season</th>
                <th className="text-center py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Status</th>
                <th className="text-left py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Created</th>
                <th className="text-right py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLookbooks.map((lookbook) => (
                <tr key={lookbook.id} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50">
                  <td className="py-4 px-6">
                    <div className="w-16 h-16 bg-neutral-100 rounded-lg flex items-center justify-center text-3xl">
                      {lookbook.coverImage}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <div className="text-sm font-medium">{lookbook.title}</div>
                      <div className="text-xs text-neutral-500 mt-1 line-clamp-1">{lookbook.description}</div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-neutral-600">{lookbook.season}</td>
                  <td className="py-4 px-6 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs ${
                        lookbook.status === 'Published'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-neutral-100 text-neutral-600'
                      }`}
                    >
                      {lookbook.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-neutral-600">{lookbook.createdDate}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEditLookbook(lookbook)}
                        className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                      >
                        <Edit2 size={18} strokeWidth={1.5} className="text-neutral-600" />
                      </button>
                      <button
                        onClick={() => handleDeleteLookbook(lookbook.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} strokeWidth={1.5} className="text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Lookbook Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
                {editingLookbook ? 'Edit Lookbook' : 'Create Lookbook'}
              </h3>
              <button onClick={() => setShowModal(false)}>
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm text-neutral-700 mb-2">Lookbook Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter lookbook title..."
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block text-sm text-neutral-700 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter description..."
                  rows={4}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm text-neutral-700 mb-2">Season / Collection</label>
                <input
                  type="text"
                  value={formData.season}
                  onChange={(e) => setFormData({ ...formData, season: e.target.value })}
                  placeholder="e.g., Spring 2025, Winter Collection..."
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block text-sm text-neutral-700 mb-2">Cover Image</label>
                <div className="border-2 border-dashed border-neutral-300 rounded-lg p-6 text-center hover:border-neutral-400 transition-colors cursor-pointer">
                  <Upload size={32} className="mx-auto text-neutral-400 mb-2" strokeWidth={1.5} />
                  <p className="text-sm text-neutral-600">Click to upload cover image</p>
                  <p className="text-xs text-neutral-400 mt-1">PNG, JPG up to 10MB</p>
                </div>
              </div>

              <div>
                <label className="block text-sm text-neutral-700 mb-2">Gallery Images</label>
                <div className="border-2 border-dashed border-neutral-300 rounded-lg p-6 text-center hover:border-neutral-400 transition-colors cursor-pointer">
                  <Upload size={32} className="mx-auto text-neutral-400 mb-2" strokeWidth={1.5} />
                  <p className="text-sm text-neutral-600">Click to upload gallery images</p>
                  <p className="text-xs text-neutral-400 mt-1">Multiple images accepted</p>
                </div>
              </div>

              <div>
                <label className="block text-sm text-neutral-700 mb-2">Status</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      checked={formData.status === 'Published'}
                      onChange={() => setFormData({ ...formData, status: 'Published' })}
                    />
                    <span className="text-sm">Published</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      checked={formData.status === 'Draft'}
                      onChange={() => setFormData({ ...formData, status: 'Draft' })}
                    />
                    <span className="text-sm">Draft</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveLookbook}
                  className="px-4 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors text-sm"
                >
                  {editingLookbook ? 'Update Lookbook' : 'Create Lookbook'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
