import { useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { API } from '../../../lib/api';
import type { ImageData } from '../types';
import StatusMsg from './StatusMsg';

export default function ImageManager({ entityType, entitySlug, images, onRefresh }: {
  entityType: string; entitySlug: string; images: ImageData[]; onRefresh: () => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState('');

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    setMsg('');
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const ext = file.name.split('.').pop();
        const nextOrder = images.length + i + 1;
        const key = `portfolio/images/${entityType}/${entitySlug}/${nextOrder}.${ext}`;
        await API.upload(file, key);
        await API.post('/api/images', {
          entity_type: entityType, entity_slug: entitySlug,
          r2_key: key, alt: `${entitySlug} image ${nextOrder}`, sort_order: nextOrder,
        });
      }
      setMsg('Uploaded successfully');
      onRefresh();
    } catch (err) {
      setMsg('Upload error: ' + (err instanceof Error ? err.message : 'unknown'));
    }
    setUploading(false);
    e.target.value = '';
  };

  const handleDelete = async (img: ImageData) => {
    try {
      await API.deleteFile(img.r2_key);
      await API.del(`/api/images/${img.id}`);
      setMsg('Deleted');
      onRefresh();
    } catch (err) {
      setMsg('Delete error: ' + (err instanceof Error ? err.message : 'unknown'));
    }
  };

  return (
    <div className="mt-3 p-3 bg-muted/30 rounded border border-border">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-muted-foreground flex items-center gap-1">
          <ImageIcon className="w-3 h-3" /> Images ({images.length})
        </span>
        <label className={`text-xs px-2 py-1 rounded cursor-pointer ${uploading ? 'bg-muted' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}>
          <Upload className="w-3 h-3 inline mr-1" />
          {uploading ? 'Uploading...' : 'Upload'}
          <input type="file" multiple accept="image/*" className="hidden" onChange={handleUpload} disabled={uploading} />
        </label>
      </div>
      {images.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-2">
          {images.map((img) => (
            <div key={img.id} className="relative group w-20 h-20">
              <img src={API.assetUrl(img.r2_key)} alt={img.alt} className="w-full h-full object-cover rounded" />
              <button onClick={() => handleDelete(img)}
                className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
      <StatusMsg msg={msg} />
    </div>
  );
}
