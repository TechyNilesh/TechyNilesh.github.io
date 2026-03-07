import { useState, useRef, useEffect } from 'react';
import { Upload, X, FileImage, FileText, Presentation, File } from 'lucide-react';
import { API } from '../../../lib/api';
import type { ImageData } from '../types';
import StatusMsg from './StatusMsg';

function toPathSegment(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

interface UploadConfig {
  accept: string;
  supportedText: string;
  extensions: string[];
}

function getFileExtension(fileName: string): string {
  return (fileName.split('.').pop() || '').toLowerCase();
}

function isSupportedUpload(file: File, allowedExtensions: Set<string>): boolean {
  const ext = getFileExtension(file.name);
  if (allowedExtensions.has(ext)) return true;
  return file.type.startsWith('image/') || file.type === 'application/pdf';
}

export default function ImageManager({ entityType, entitySlug, images, onRefresh, onMissingSlug, uploadConfig }: {
  entityType: string; entitySlug: string; images: ImageData[]; onRefresh: () => void; onMissingSlug?: () => void; uploadConfig?: UploadConfig;
}) {
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState('');
  const [dragging, setDragging] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);
  const allowedExtensions = new Set(uploadConfig?.extensions ?? ['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg']);

  const uploadFiles = async (files: File[]) => {
    if (!files.length || uploading) return;
    const safeEntityType = toPathSegment(entityType);
    const safeEntitySlug = toPathSegment(entitySlug);
    if (!safeEntityType || !safeEntitySlug) {
      setMsg('Please enter a slug before uploading images');
      onMissingSlug?.();
      return;
    }
    setUploading(true);
    setMsg('');
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!isSupportedUpload(file, allowedExtensions)) continue;
        const ext = getFileExtension(file.name) || 'png';
        const isImage = ['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg'].includes(ext);
        const nextOrder = images.length + i + 1;
        const safeName = isImage
          ? `${nextOrder}.${ext}`
          : toPathSegment(file.name.replace(/\.[^.]+$/, '')) + `.${ext}`;
        const key = `portfolio/images/${safeEntityType}/${safeEntitySlug}/${safeName}`;
        await API.upload(file, key);
        await API.post('/api/images', {
          entity_type: entityType, entity_slug: entitySlug,
          r2_key: key, alt: isImage ? `${safeEntitySlug} image ${nextOrder}` : file.name, sort_order: nextOrder,
        });
      }
      setMsg('Uploaded successfully');
      onRefresh();
    } catch (err) {
      setMsg('Upload error: ' + (err instanceof Error ? err.message : 'unknown'));
    }
    setUploading(false);
  };

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    await uploadFiles(files);
    e.target.value = '';
  };

  // Drag & drop
  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setDragging(true); };
  const handleDragLeave = (e: React.DragEvent) => {
    if (dropRef.current && !dropRef.current.contains(e.relatedTarget as Node)) setDragging(false);
  };
  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const files = Array.from(e.dataTransfer.files).filter((file) => isSupportedUpload(file, allowedExtensions));
    await uploadFiles(files);
  };

  // Paste
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      const files: File[] = [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile();
          if (file) files.push(file);
        }
      }
      if (files.length) {
        e.preventDefault();
        uploadFiles(files);
      }
    };
    document.addEventListener('paste', handlePaste);
    return () => document.removeEventListener('paste', handlePaste);
  }, [entityType, entitySlug, images.length, uploading]);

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
          <FileImage className="w-3 h-3" /> Media ({images.length})
        </span>
        <label className={`text-xs px-2 py-1 rounded cursor-pointer ${uploading ? 'bg-muted' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}>
          <Upload className="w-3 h-3 inline mr-1" />
          {uploading ? 'Uploading...' : 'Upload'}
          <input type="file" multiple accept={uploadConfig?.accept ?? 'image/*'} className="hidden" onChange={handleFileInput} disabled={uploading} />
        </label>
      </div>

      {/* Drop zone */}
      <div ref={dropRef}
        onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-4 text-center transition-colors mb-2 ${
          dragging ? 'border-primary bg-primary/5' : 'border-border/50 hover:border-border'
        }`}>
        {images.length > 0 ? (
          <div className="flex flex-wrap gap-2 justify-center">
            {images.map((img) => {
              const ext = (img.r2_key.split('.').pop() || '').toLowerCase();
              const isImage = ['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg'].includes(ext);
              const isPdf = ext === 'pdf';
              const isPpt = ['ppt', 'pptx'].includes(ext);
              const isBib = ext === 'bib';
              const IconComponent = isPdf ? FileText : isPpt ? Presentation : isBib ? FileText : File;
              const label = ext.toUpperCase();

              return (
                <div key={img.id} className="relative group w-20 h-20">
                  {isImage ? (
                    <img src={API.assetUrl(img.r2_key)} alt={img.alt} className="w-full h-full object-cover rounded border border-border/50" />
                  ) : (
                    <div className="w-full h-full rounded border border-border/50 bg-muted/40 flex flex-col items-center justify-center gap-1">
                      <IconComponent className="w-6 h-6 text-muted-foreground/70" />
                      <span className="text-[9px] text-muted-foreground/60 font-medium uppercase">{label}</span>
                    </div>
                  )}
                  <button onClick={() => handleDelete(img)}
                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>
        ) : null}
        <p className="text-xs text-muted-foreground/60 mt-2">
          {uploading ? 'Uploading...' : 'Drop files here, paste images, or click Upload'}
        </p>
        {uploadConfig?.supportedText && (
          <p className="text-xs text-muted-foreground/50 mt-1">
            Supported formats: {uploadConfig.supportedText}
          </p>
        )}
      </div>

      <StatusMsg msg={msg} />
    </div>
  );
}
