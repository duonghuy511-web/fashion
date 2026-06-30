import { useState } from 'react';
import { Mail, Plus, Trash2, Download, Send } from 'lucide-react';

// Mock subscriber data
const mockSubscribers = [
  { id: 1, email: 'sophia.martinez@email.com', dateJoined: '2024-12-15' },
  { id: 2, email: 'james.wilson@email.com', dateJoined: '2024-12-18' },
  { id: 3, email: 'emma.thompson@email.com', dateJoined: '2024-12-20' },
  { id: 4, email: 'oliver.brown@email.com', dateJoined: '2024-12-22' },
  { id: 5, email: 'isabella.davis@email.com', dateJoined: '2024-12-25' },
  { id: 6, email: 'lucas.garcia@email.com', dateJoined: '2024-12-28' },
  { id: 7, email: 'ava.rodriguez@email.com', dateJoined: '2025-01-02' },
  { id: 8, email: 'noah.martinez@email.com', dateJoined: '2025-01-05' },
];

export function Newsletter() {
  const [subscribers, setSubscribers] = useState(mockSubscribers);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showComposer, setShowComposer] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleAddSubscriber = () => {
    if (newEmail) {
      const newSubscriber = {
        id: subscribers.length + 1,
        email: newEmail,
        dateJoined: new Date().toISOString().split('T')[0],
      };
      setSubscribers([...subscribers, newSubscriber]);
      setNewEmail('');
      setShowAddModal(false);
    }
  };

  const handleRemoveSubscriber = (id: number) => {
    setSubscribers(subscribers.filter((sub) => sub.id !== id));
  };

  const handleExportEmails = () => {
    const emails = subscribers.map((sub) => sub.email).join('\n');
    const blob = new Blob([emails], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'subscribers.txt';
    a.click();
  };

  const handleSendNewsletter = () => {
    if (subject && message) {
      alert(`Newsletter sent to ${subscribers.length} subscribers!`);
      setSubject('');
      setMessage('');
      setShowComposer(false);
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
            Newsletter Management
          </h2>
          <p className="text-neutral-600 text-sm">Manage subscribers and send newsletters</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowComposer(!showComposer)}
            className="flex items-center gap-2 px-4 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors"
          >
            <Send size={18} strokeWidth={1.5} />
            <span className="text-sm">Compose Newsletter</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-neutral-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <Mail size={20} className="text-neutral-700" strokeWidth={1.5} />
            <span className="text-sm text-neutral-600 uppercase tracking-wider">Total Subscribers</span>
          </div>
          <div className="text-3xl" style={{ fontFamily: 'var(--font-heading)' }}>
            {subscribers.length}
          </div>
        </div>
        <div className="bg-white rounded-lg border border-neutral-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <Send size={20} className="text-neutral-700" strokeWidth={1.5} />
            <span className="text-sm text-neutral-600 uppercase tracking-wider">Newsletters Sent</span>
          </div>
          <div className="text-3xl" style={{ fontFamily: 'var(--font-heading)' }}>
            24
          </div>
        </div>
        <div className="bg-white rounded-lg border border-neutral-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <Mail size={20} className="text-neutral-700" strokeWidth={1.5} />
            <span className="text-sm text-neutral-600 uppercase tracking-wider">Avg. Open Rate</span>
          </div>
          <div className="text-3xl" style={{ fontFamily: 'var(--font-heading)' }}>
            42.5%
          </div>
        </div>
      </div>

      {/* Newsletter Composer */}
      {showComposer && (
        <div className="bg-white rounded-lg border border-neutral-200 p-6">
          <h3 className="text-lg mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Compose Newsletter
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-neutral-700 mb-2">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Enter newsletter subject..."
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900"
              />
            </div>
            <div>
              <label className="block text-sm text-neutral-700 mb-2">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter newsletter content..."
                rows={10}
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900 resize-none"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowComposer(false)}
                className="px-4 py-2 border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleSendNewsletter}
                className="px-4 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors text-sm"
              >
                Send to {subscribers.length} Subscribers
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subscribers List */}
      <div className="bg-white rounded-lg border border-neutral-200">
        <div className="p-6 border-b border-neutral-200 flex items-center justify-between">
          <h3 className="text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
            Subscriber List
          </h3>
          <div className="flex gap-3">
            <button
              onClick={handleExportEmails}
              className="flex items-center gap-2 px-4 py-2 border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors"
            >
              <Download size={18} strokeWidth={1.5} />
              <span className="text-sm">Export</span>
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <Plus size={18} strokeWidth={1.5} />
              <span className="text-sm">Add Subscriber</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50">
                <th className="text-left py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Email</th>
                <th className="text-left py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Date Joined</th>
                <th className="text-right py-3 px-6 text-sm text-neutral-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.map((subscriber) => (
                <tr key={subscriber.id} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50">
                  <td className="py-4 px-6 text-sm">{subscriber.email}</td>
                  <td className="py-4 px-6 text-sm text-neutral-600">{subscriber.dateJoined}</td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => handleRemoveSubscriber(subscriber.id)}
                      className="text-red-600 hover:text-red-700 transition-colors"
                    >
                      <Trash2 size={18} strokeWidth={1.5} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Subscriber Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Add Subscriber
            </h3>
            <input
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="Enter email address..."
              className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900 mb-4"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleAddSubscriber}
                className="px-4 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors text-sm"
              >
                Add Subscriber
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
