import { useState, useEffect } from 'react';
import { Upload, Trash2 } from 'lucide-react';
import { API } from '../../../lib/api';
import { useHeaderAction } from '../AdminPage';
import StatusMsg from './StatusMsg';

export default function ResumeTab() {
  const [files, setFiles] = useState<{ key: string; size: number; uploaded: string }[]>([]);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState('');
  const setHeaderAction = useHeaderAction();

  const load = () => {
    API.get<{ key: string; size: number; uploaded: string }[]>('/api/upload/list?prefix=portfolio/documents/Nilesh-Verma-CV-')
      .then(setFiles);
  };
  useEffect(() => { load(); }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      await API.upload(file, `portfolio/documents/${file.name}`);
      setMsg('Uploaded - latest CV will auto-update');
      load();
    } catch { setMsg('Upload error'); }
    setUploading(false);
    e.target.value = '';
  };

  // Register header action
  useEffect(() => {
    setHeaderAction(
      <div className="flex items-center gap-3">
        <StatusMsg msg={msg} />
        <label className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer text-sm font-medium ${uploading ? 'bg-muted' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}>
          <Upload className="w-4 h-4" /> {uploading ? 'Uploading...' : 'Upload New CV'}
          <input type="file" accept=".pdf" className="hidden" onChange={handleUpload} disabled={uploading} />
        </label>
      </div>
    );
    return () => setHeaderAction(null);
  }, [msg, uploading]);

  const handleDelete = async (key: string) => {
    try {
      await API.deleteFile(key);
      setMsg('Deleted');
      load();
    } catch { setMsg('Delete error'); }
  };

  return (
    <div>
      <p className="text-sm text-muted-foreground mb-4">The latest uploaded CV (by upload date) is automatically shown on the website.</p>
      <div className="space-y-1">
        {files.map((f) => (
          <div key={f.key} className="flex items-center justify-between px-4 py-3 rounded-lg border border-border/50 hover:border-border hover:bg-accent/30 transition-colors group">
            <div className="text-sm">
              <span className="font-medium text-foreground">{f.key.split('/').pop()}</span>
              <span className="text-muted-foreground ml-3">({(f.size / 1024).toFixed(0)} KB)</span>
              <span className="text-muted-foreground ml-3">{new Date(f.uploaded).toLocaleDateString()}</span>
            </div>
            <button onClick={() => handleDelete(f.key)}
              className="p-1.5 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {files.length === 0 && (
          <div className="text-center py-12 text-muted-foreground/60 text-sm">
            No CVs uploaded yet.
          </div>
        )}
      </div>
    </div>
  );
}
