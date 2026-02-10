import { useState, useEffect } from 'react';
import { itemsApi } from './api/client';
import type { Item } from './api/client';
import './index.css';

function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await itemsApi.getAll();
      setItems(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch items. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.description.trim()) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setError(null);
      if (editingId) {
        await itemsApi.update(editingId, formData);
      } else {
        await itemsApi.create(formData);
      }
      setFormData({ name: '', description: '' });
      setEditingId(null);
      fetchItems();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save item');
    }
  };

  const handleEdit = (item: Item) => {
    setFormData({ name: item.name, description: item.description });
    setEditingId(item.id!);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      setError(null);
      await itemsApi.delete(id);
      fetchItems();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete item');
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', description: '' });
    setEditingId(null);
    setError(null);
  };

  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      {/* Header */}
      <div className="text-center mb-lg fade-in">
        <h1 style={{
          fontSize: 'var(--font-size-3xl)',
          fontWeight: 700,
          background: 'var(--gradient-primary)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: 'var(--spacing-sm)'
        }}>
          Full Stack Application
        </h1>
        <p className="text-muted" style={{ fontSize: 'var(--font-size-lg)' }}>
          React + Vite • Spring Boot + Kotlin • PostgreSQL
        </p>
      </div>

      {/* Form Card */}
      <div className="card mb-lg slide-in" style={{ maxWidth: '600px', margin: '0 auto var(--spacing-lg)' }}>
        <h2 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--spacing-md)' }}>
          {editingId ? '✏️ Edit Item' : '➕ Add New Item'}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="input"
              placeholder="Enter item name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="input"
              placeholder="Enter item description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          {error && (
            <div style={{
              padding: 'var(--spacing-sm)',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid var(--color-error)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--color-error)',
              marginBottom: 'var(--spacing-md)',
              fontSize: 'var(--font-size-sm)'
            }}>
              {error}
            </div>
          )}

          <div className="flex gap-sm">
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              {editingId ? 'Update Item' : 'Create Item'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Items List */}
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{
          fontSize: 'var(--font-size-xl)',
          marginBottom: 'var(--spacing-md)',
          textAlign: 'center'
        }}>
          📋 Items List
        </h2>

        {loading ? (
          <div className="spinner"></div>
        ) : items.length === 0 ? (
          <div className="empty-state card">
            <div className="empty-state-icon">📦</div>
            <p style={{ fontSize: 'var(--font-size-lg)' }}>No items yet</p>
            <p className="text-muted">Create your first item using the form above</p>
          </div>
        ) : (
          <div className="flex flex-col gap-md">
            {items.map((item, index) => (
              <div
                key={item.id}
                className="card slide-in"
                style={{
                  animationDelay: `${index * 50}ms`,
                  borderLeft: '4px solid var(--color-primary)'
                }}
              >
                <div className="flex justify-between items-center">
                  <div style={{ flex: 1 }}>
                    <h3 style={{
                      fontSize: 'var(--font-size-lg)',
                      fontWeight: 600,
                      marginBottom: 'var(--spacing-xs)'
                    }}>
                      {item.name}
                    </h3>
                    <p className="text-muted">{item.description}</p>
                  </div>
                  <div className="flex gap-sm">
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(item.id!)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="text-center mt-lg" style={{ paddingTop: 'var(--spacing-xl)' }}>
        <p className="text-muted" style={{ fontSize: 'var(--font-size-sm)' }}>
          Built with ❤️ using modern web technologies
        </p>
      </div>
    </div>
  );
}

export default App;
