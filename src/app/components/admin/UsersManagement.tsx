import { useState } from 'react';
import { Search, Edit2, Trash2, X, UserCheck, UserX } from 'lucide-react';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'User' | 'Admin';
  status: 'Active' | 'Disabled';
  registrationDate: string;
}

// Mock user data
const mockUsers: User[] = [
  { id: 1, name: 'Sophia Martinez', email: 'sophia.martinez@email.com', role: 'User', status: 'Active', registrationDate: '2024-11-15' },
  { id: 2, name: 'James Wilson', email: 'james.wilson@email.com', role: 'User', status: 'Active', registrationDate: '2024-11-20' },
  { id: 3, name: 'Emma Thompson', email: 'emma.thompson@email.com', role: 'Admin', status: 'Active', registrationDate: '2024-10-05' },
  { id: 4, name: 'Oliver Brown', email: 'oliver.brown@email.com', role: 'User', status: 'Active', registrationDate: '2024-12-01' },
  { id: 5, name: 'Isabella Davis', email: 'isabella.davis@email.com', role: 'User', status: 'Disabled', registrationDate: '2024-09-12' },
  { id: 6, name: 'Lucas Garcia', email: 'lucas.garcia@email.com', role: 'User', status: 'Active', registrationDate: '2024-12-18' },
  { id: 7, name: 'Ava Rodriguez', email: 'ava.rodriguez@email.com', role: 'User', status: 'Active', registrationDate: '2025-01-02' },
  { id: 8, name: 'Noah Martinez', email: 'noah.martinez@email.com', role: 'Admin', status: 'Active', registrationDate: '2024-08-22' },
];

export function UsersManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setSelectedUser(user);
  };

  const handleDeleteUser = (id: number) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  const handleToggleStatus = (id: number) => {
    setUsers(
      users.map((user) =>
        user.id === id
          ? { ...user, status: user.status === 'Active' ? 'Disabled' : 'Active' }
          : user
      )
    );
  };

  const handleSaveUser = () => {
    if (editingUser) {
      setUsers(
        users.map((u) => (u.id === editingUser.id ? editingUser : u))
      );
      setSelectedUser(null);
      setEditingUser(null);
    }
  };

  return (
    <div className="p-8 space-y-6">
      <div>
        <h2 className="text-2xl mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
          Users Management
        </h2>
        <p className="text-neutral-600 text-sm">Manage user accounts and permissions</p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" strokeWidth={1.5} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search users by name or email..."
          className="w-full pl-12 pr-4 py-3 bg-white border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-neutral-200 p-6">
          <div className="text-sm text-neutral-600 uppercase tracking-wider mb-2">Total Users</div>
          <div className="text-3xl" style={{ fontFamily: 'var(--font-heading)' }}>
            {users.length}
          </div>
        </div>
        <div className="bg-white rounded-lg border border-neutral-200 p-6">
          <div className="text-sm text-neutral-600 uppercase tracking-wider mb-2">Active Users</div>
          <div className="text-3xl" style={{ fontFamily: 'var(--font-heading)' }}>
            {users.filter((u) => u.status === 'Active').length}
          </div>
        </div>
        <div className="bg-white rounded-lg border border-neutral-200 p-6">
          <div className="text-sm text-neutral-600 uppercase tracking-wider mb-2">Administrators</div>
          <div className="text-3xl" style={{ fontFamily: 'var(--font-heading)' }}>
            {users.filter((u) => u.role === 'Admin').length}
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50">
                <th className="text-left py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Name</th>
                <th className="text-left py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Email</th>
                <th className="text-center py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Role</th>
                <th className="text-center py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Status</th>
                <th className="text-left py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Registration</th>
                <th className="text-right py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50">
                  <td className="py-4 px-6 text-sm font-medium">{user.name}</td>
                  <td className="py-4 px-6 text-sm text-neutral-600">{user.email}</td>
                  <td className="py-4 px-6 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs ${
                        user.role === 'Admin' ? 'bg-purple-100 text-purple-700' : 'bg-neutral-100 text-neutral-600'
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs ${
                        user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-neutral-600">{user.registrationDate}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleToggleStatus(user.id)}
                        className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                        title={user.status === 'Active' ? 'Disable user' : 'Enable user'}
                      >
                        {user.status === 'Active' ? (
                          <UserX size={18} strokeWidth={1.5} className="text-neutral-600" />
                        ) : (
                          <UserCheck size={18} strokeWidth={1.5} className="text-green-600" />
                        )}
                      </button>
                      <button
                        onClick={() => handleEditUser(user)}
                        className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                      >
                        <Edit2 size={18} strokeWidth={1.5} className="text-neutral-600" />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user.id)}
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

      {/* Edit User Modal */}
      {selectedUser && editingUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-lg w-full max-w-md">
            <div className="border-b border-neutral-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
                Edit User
              </h3>
              <button onClick={() => { setSelectedUser(null); setEditingUser(null); }}>
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm text-neutral-700 mb-2">Name</label>
                <input
                  type="text"
                  value={editingUser.name}
                  onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block text-sm text-neutral-700 mb-2">Email</label>
                <input
                  type="email"
                  value={editingUser.email}
                  onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block text-sm text-neutral-700 mb-2">Role</label>
                <select
                  value={editingUser.role}
                  onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value as 'User' | 'Admin' })}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900"
                >
                  <option value="User">User</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-neutral-700 mb-2">Status</label>
                <select
                  value={editingUser.status}
                  onChange={(e) => setEditingUser({ ...editingUser, status: e.target.value as 'Active' | 'Disabled' })}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900"
                >
                  <option value="Active">Active</option>
                  <option value="Disabled">Disabled</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  onClick={() => { setSelectedUser(null); setEditingUser(null); }}
                  className="px-4 py-2 border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveUser}
                  className="px-4 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors text-sm"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
