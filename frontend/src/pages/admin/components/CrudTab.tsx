import { useState, useEffect, useCallback } from 'react';
import { Save, Trash2, Plus, Pencil, GripVertical } from 'lucide-react';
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

export default function CrudTab<T extends { id: number; sort_order?: number }>({ apiPath, renderForm, emptyItem, getLabel, sortable = false }: {
  apiPath: string;
  renderForm: (item: T, update: (partial: Partial<T>) => void) => React.ReactNode;
  emptyItem: Omit<T, 'id'>;
  getLabel?: (item: T) => string;
  sortable?: boolean;
}) {
  const [items, setItems] = useState<T[]>([]);
  const [msg, setMsg] = useState('');
  const [editItem, setEditItem] = useState<T | null>(null);
  const [initialSnapshot, setInitialSnapshot] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [isNew, setIsNew] = useState(false);
  const [draggedId, setDraggedId] = useState<number | null>(null);
  const setHeaderAction = useHeaderAction();

  const load = useCallback(() => {
    API.get<T[]>(apiPath).then(setItems);
  }, [apiPath]);

  useEffect(() => { load(); }, [load]);

  const openAdd = () => {
    const newItem = { ...emptyItem, id: 0 } as T;
    setEditItem(newItem);
    setInitialSnapshot(JSON.stringify(normalizeValue(newItem)));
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
    setInitialSnapshot(JSON.stringify(normalizeValue(item)));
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
      setInitialSnapshot('');
      setIsNew(false);
      load();
    } catch { setMsg('Error saving'); }
  };

  const remove = async (id: number) => {
    try {
      await API.del(`${apiPath}/${id}`);
      setMsg('Deleted');
      if (editItem?.id === id) {
        setModalOpen(false);
        setInitialSnapshot('');
      }
      load();
    } catch { setMsg('Error deleting'); }
  };

  const updateEdit = (partial: Partial<T>) => {
    if (editItem) setEditItem({ ...editItem, ...partial });
  };

  const handleDrop = async (targetId: number) => {
    if (!sortable || draggedId === null || draggedId === targetId) {
      setDraggedId(null);
      return;
    }

    const sourceIndex = items.findIndex((item) => item.id === draggedId);
    const targetIndex = items.findIndex((item) => item.id === targetId);
    if (sourceIndex === -1 || targetIndex === -1) {
      setDraggedId(null);
      return;
    }

    const reordered = [...items];
    const [moved] = reordered.splice(sourceIndex, 1);
    reordered.splice(targetIndex, 0, moved);
    const nextItems = reordered.map((item, index) => ({ ...item, sort_order: index })) as T[];

    setItems(nextItems);
    setDraggedId(null);

    try {
      await Promise.all(nextItems.map((item) => API.put(`${apiPath}/${item.id}`, item)));
      setMsg('Order updated');
    } catch {
      setMsg('Error updating order');
      load();
    }
  };

  const isDirty = editItem ? JSON.stringify(normalizeValue(editItem)) !== initialSnapshot : false;

  const handleClose = () => {
    if (isDirty && !window.confirm('Discard unsaved changes?')) return;
    setModalOpen(false);
    setInitialSnapshot('');
  };

  return (
    <div>
      <div className="space-y-1">
        {items.map((item) => (
          <div key={item.id}
            draggable={sortable}
            onDragStart={() => setDraggedId(item.id)}
            onDragEnd={() => setDraggedId(null)}
            onDragOver={(e) => sortable && e.preventDefault()}
            onDrop={() => void handleDrop(item.id)}
            className="flex items-center justify-between px-4 py-3 rounded-lg border border-border/50 hover:border-border hover:bg-accent/30 transition-colors group">
            <div className="flex items-center min-w-0 flex-1 mr-4 gap-2">
              {sortable && (
                <span className="text-muted-foreground/50 cursor-grab active:cursor-grabbing">
                  <GripVertical className="w-4 h-4" />
                </span>
              )}
              <span className="text-sm text-foreground truncate min-w-0 flex-1">
                {getLabel ? getLabel(item) : `#${item.id}`}
              </span>
            </div>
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

      <Modal open={modalOpen} onClose={handleClose}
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
                <button onClick={handleClose}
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
