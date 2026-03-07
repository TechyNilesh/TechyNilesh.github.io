import { useState, useEffect, useCallback } from 'react';
import { Save, Trash2, Plus, Pencil } from 'lucide-react';
import { API } from '../../../lib/api';
import { useHeaderAction } from '../AdminPage';
import Modal from './Modal';
import StatusMsg from './StatusMsg';

function normalizeValue(value: unknown): unknown {
  if (typeof value === 'string') return value.trim();
  if (Array.isArray(value)) return value.map(normalizeValue);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, nested]) => [key, normalizeValue(nested)])
    );
  }
  return value;
}

export default function CrudTab<T extends { id: number }>({ apiPath, renderForm, emptyItem, getLabel }: {
  apiPath: string;
  renderForm: (item: T, update: (partial: Partial<T>) => void) => React.ReactNode;
  emptyItem: Omit<T, 'id'>;
  getLabel?: (item: T) => string;
}) {
  const [items, setItems] = useState<T[]>([]);
  const [msg, setMsg] = useState('');
  const [editItem, setEditItem] = useState<T | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [isNew, setIsNew] = useState(false);
  const setHeaderAction = useHeaderAction();

  const load = useCallback(() => {
    API.get<T[]>(apiPath).then(setItems);
  }, [apiPath]);

  useEffect(() => { load(); }, [load]);

  const openAdd = () => {
    const newItem = { ...emptyItem, id: 0 } as T;
    setEditItem(newItem);
    setIsNew(true);
    setModalOpen(true);
    setMsg('');
  };

  // Register header action
  useEffect(() => {
    setHeaderAction(
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">{items.length} item{items.length !== 1 ? 's' : ''}</span>
        <StatusMsg msg={msg} />
        <button onClick={openAdd}
          className="flex items-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 text-sm font-medium">
          <Plus className="w-4 h-4" /> Add New
        </button>
      </div>
    );
    return () => setHeaderAction(null);
  }, [msg, items.length]);

  const openEdit = (item: T) => {
    setEditItem({ ...item });
    setIsNew(false);
    setModalOpen(true);
    setMsg('');
  };

  const saveItem = async () => {
    if (!editItem) return;
    try {
      if (isNew) {
        const current = normalizeValue(editItem);
        const initial = normalizeValue({ ...emptyItem, id: 0 });
        if (JSON.stringify(current) === JSON.stringify(initial)) {
          setMsg('Add some values before saving');
          return;
        }
      }

      if (isNew) {
        await API.post(apiPath, editItem);
      } else {
        await API.put(`${apiPath}/${editItem.id}`, editItem);
      }
      setMsg('Saved');
      setModalOpen(false);
      setIsNew(false);
      load();
    } catch { setMsg('Error saving'); }
  };

  const remove = async (id: number) => {
    try {
      await API.del(`${apiPath}/${id}`);
      setMsg('Deleted');
      if (editItem?.id === id) setModalOpen(false);
      load();
    } catch { setMsg('Error deleting'); }
  };

  const updateEdit = (partial: Partial<T>) => {
    if (editItem) setEditItem({ ...editItem, ...partial });
  };

  return (
    <div>
      <div className="space-y-1">
        {items.map((item) => (
          <div key={item.id}
            className="flex items-center justify-between px-4 py-3 rounded-lg border border-border/50 hover:border-border hover:bg-accent/30 transition-colors group">
            <span className="text-sm text-foreground truncate min-w-0 flex-1 mr-4">
              {getLabel ? getLabel(item) : `#${item.id}`}
            </span>
            <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => openEdit(item)}
                className="p-1.5 text-muted-foreground hover:text-primary rounded hover:bg-accent/50" title="Edit">
                <Pencil className="w-4 h-4" />
              </button>
              <button onClick={() => remove(item.id)}
                className="p-1.5 text-muted-foreground hover:text-destructive rounded hover:bg-destructive/10" title="Delete">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="text-center py-12 text-muted-foreground/60 text-sm">
            No items yet. Click "Add New" to create one.
          </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}
        title={isNew ? 'New Item' : 'Edit Item'}>
        {editItem && (
          <div className="space-y-4">
            {renderForm(editItem, updateEdit)}
            <div className="flex items-center justify-between pt-4 border-t border-border/50">
              {isNew ? <div /> : (
                <button onClick={() => { remove(editItem.id); }}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 rounded-lg">
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              )}
              <div className="flex gap-2">
                <button onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-lg hover:bg-accent/50">
                  Cancel
                </button>
                <button onClick={saveItem}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 text-sm font-medium">
                  <Save className="w-4 h-4" /> Save
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
