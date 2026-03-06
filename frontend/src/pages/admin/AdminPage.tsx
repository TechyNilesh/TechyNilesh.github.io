import { useState, useEffect, useCallback } from 'react';
import { useTheme } from 'next-themes';
import { API } from '../../lib/api';
import { Save, Trash2, Plus, Upload, X, ChevronDown, ChevronRight, Image as ImageIcon, Sun, Moon } from 'lucide-react';

// ── Types ──
interface SocialLink { platform: string; url: string; }
interface ProfileData {
  id: number; name: string; title: string; bio: string; location: string;
  email: string | null; profile_image_url: string; resume_url: string;
  organization_name: string; organization_url: string;
  social_links: SocialLink[]; about_paragraphs: string[];
}
interface ExperienceData {
  id: number; role: string; company: string; period: string; location: string;
  description: string; sort_order: number;
}
interface EducationData {
  id: number; degree: string; institution: string; period: string;
  detail: string; sort_order: number;
}
interface SkillData {
  id: number; category: string; items: string[]; sort_order: number;
}
interface AchievementData {
  id: number; title: string; category: string; sort_order: number;
}
interface CertificationData {
  id: number; name: string; provider: string; year: number; link: string;
  sort_order: number;
}
interface PublicationData {
  id: number; title: string; authors: string[]; venue: string; year: number;
  date: string; abstract: string; keywords: string[]; doi: string;
  paper_link: string; type: string; slug: string; images: ImageData[];
}
interface ProjectData {
  id: number; title: string; type: string; subtitle: string; description: string;
  tags: string[]; link: string; github_url: string; slug: string; sort_order: number;
  images: ImageData[];
}
interface MediaData {
  id: number; title: string; type: string; date: string; description: string;
  source: string; tags: string[]; links: { label: string; url: string }[];
  slug: string; sort_order: number; images: ImageData[];
}
interface ImageData {
  id: number; entity_type: string; entity_slug: string; r2_key: string;
  alt: string; sort_order: number;
}

// ── Helpers ──
function StatusMsg({ msg }: { msg: string }) {
  if (!msg) return null;
  const isErr = msg.toLowerCase().includes('error') || msg.toLowerCase().includes('fail');
  return (
    <div className={`text-sm px-3 py-1.5 rounded ${isErr ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'}`}>
      {msg}
    </div>
  );
}

function Field({ label, value, onChange, type = 'text', textarea = false }: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; textarea?: boolean;
}) {
  const cls = "w-full px-3 py-2 rounded border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-transparent";
  return (
    <div>
      <label className="block text-xs font-medium text-muted-foreground mb-1">{label}</label>
      {textarea ? (
        <textarea className={cls + " min-h-[80px]"} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className={cls} type={type} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

// ── Links Editor (key-value pairs) ──
function LinksEditor({ links, onChange }: {
  links: { label: string; url: string }[];
  onChange: (links: { label: string; url: string }[]) => void;
}) {
  const update = (index: number, field: 'label' | 'url', value: string) => {
    const updated = links.map((l, i) => i === index ? { ...l, [field]: value } : l);
    onChange(updated);
  };
  const add = () => onChange([...links, { label: '', url: '' }]);
  const remove = (index: number) => onChange(links.filter((_, i) => i !== index));

  return (
    <div>
      <label className="block text-xs font-medium text-muted-foreground mb-1">Links</label>
      <div className="space-y-2">
        {links.map((link, i) => (
          <div key={i} className="flex items-center gap-2">
            <input className="flex-1 px-3 py-2 rounded border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Label" value={link.label} onChange={(e) => update(i, 'label', e.target.value)} />
            <input className="flex-[2] px-3 py-2 rounded border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="URL" value={link.url} onChange={(e) => update(i, 'url', e.target.value)} />
            <button onClick={() => remove(i)} className="p-1.5 text-destructive/60 hover:text-destructive">
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
        <button onClick={add} className="text-xs text-primary hover:text-primary/80 flex items-center gap-1">
          <Plus className="w-3 h-3" /> Add Link
        </button>
      </div>
    </div>
  );
}

// ── Image Manager Component ──
function ImageManager({ entityType, entitySlug, images, onRefresh }: {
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
    if (!confirm(`Delete image ${img.r2_key}?`)) return;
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

// ── Section Wrapper ──
function AdminSection({ title, children, defaultOpen = false }: {
  title: string; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-border/50 rounded-lg bg-card overflow-hidden">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-accent/50 transition-colors">
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        {open ? <ChevronDown className="w-5 h-5 text-muted-foreground" /> : <ChevronRight className="w-5 h-5 text-muted-foreground" />}
      </button>
      {open && <div className="px-5 pb-5 border-t border-border/30">{children}</div>}
    </div>
  );
}

// ── Profile Section ──
function ProfileSection() {
  const [data, setData] = useState<ProfileData | null>(null);
  const [msg, setMsg] = useState('');
  const [imgFile, setImgFile] = useState<File | null>(null);

  useEffect(() => { API.get<ProfileData>('/api/profile').then(setData); }, []);

  const save = async () => {
    if (!data) return;
    try {
      if (imgFile) {
        const ext = imgFile.name.split('.').pop();
        const key = `portfolio/images/profile.${ext}`;
        await API.upload(imgFile, key);
        data.profile_image_url = key;
        setImgFile(null);
      }
      await API.put('/api/profile', data);
      setMsg('Saved');
    } catch { setMsg('Error saving'); }
  };

  if (!data) return <div className="p-4 text-muted-foreground">Loading...</div>;

  const addSocialLink = () => setData({ ...data, social_links: [...(data.social_links || []), { platform: '', url: '' }] });
  const removeSocialLink = (i: number) => setData({ ...data, social_links: data.social_links.filter((_, idx) => idx !== i) });
  const updateSocialLink = (i: number, field: 'platform' | 'url', value: string) => {
    const updated = data.social_links.map((l, idx) => idx === i ? { ...l, [field]: value } : l);
    setData({ ...data, social_links: updated });
  };

  const addParagraph = () => setData({ ...data, about_paragraphs: [...(data.about_paragraphs || []), ''] });
  const removeParagraph = (i: number) => setData({ ...data, about_paragraphs: data.about_paragraphs.filter((_, idx) => idx !== i) });
  const updateParagraph = (i: number, value: string) => {
    const updated = data.about_paragraphs.map((p, idx) => idx === i ? value : p);
    setData({ ...data, about_paragraphs: updated });
  };

  return (
    <div className="space-y-6 pt-4">
      {/* Basic Info */}
      <div className="flex items-start gap-4">
        <div className="shrink-0">
          <img src={API.assetUrl(data.profile_image_url)} alt="Profile"
            className="w-24 h-24 rounded-full object-cover border-2 border-border" />
          <label className="block mt-2 text-xs text-center text-primary cursor-pointer hover:underline">
            Change Photo
            <input type="file" accept="image/*" className="hidden"
              onChange={(e) => e.target.files?.[0] && setImgFile(e.target.files[0])} />
          </label>
          {imgFile && <p className="text-xs text-muted-foreground text-center mt-1">{imgFile.name}</p>}
        </div>
        <div className="flex-1 grid grid-cols-2 gap-3">
          <Field label="Name" value={data.name} onChange={(v) => setData({ ...data, name: v })} />
          <Field label="Title (use & to split)" value={data.title} onChange={(v) => setData({ ...data, title: v })} />
          <Field label="Location" value={data.location} onChange={(v) => setData({ ...data, location: v })} />
          <Field label="Organization Name" value={data.organization_name ?? ''} onChange={(v) => setData({ ...data, organization_name: v })} />
          <Field label="Organization URL" value={data.organization_url ?? ''} onChange={(v) => setData({ ...data, organization_url: v })} />
        </div>
      </div>

      {/* Social Links */}
      <div className="p-4 bg-muted/50 rounded border border-border/50">
        <label className="block text-xs font-medium text-muted-foreground mb-2">Social Links</label>
        <p className="text-xs text-muted-foreground/60 mb-3">Platforms: linkedin, github, scholar, x, email</p>
        <div className="space-y-2">
          {(data.social_links || []).map((link, i) => (
            <div key={i} className="flex items-center gap-2">
              <input className="w-28 px-3 py-2 rounded border border-border bg-background text-foreground text-sm"
                placeholder="Platform" value={link.platform} onChange={(e) => updateSocialLink(i, 'platform', e.target.value)} />
              <input className="flex-1 px-3 py-2 rounded border border-border bg-background text-foreground text-sm"
                placeholder="URL" value={link.url} onChange={(e) => updateSocialLink(i, 'url', e.target.value)} />
              <button onClick={() => removeSocialLink(i)} className="p-1.5 text-destructive/60 hover:text-destructive">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
          <button onClick={addSocialLink} className="text-xs text-primary hover:text-primary/80 flex items-center gap-1">
            <Plus className="w-3 h-3" /> Add Social Link
          </button>
        </div>
      </div>

      {/* About Paragraphs */}
      <div className="p-4 bg-muted/50 rounded border border-border/50">
        <label className="block text-xs font-medium text-muted-foreground mb-2">About Section Paragraphs</label>
        <p className="text-xs text-muted-foreground/60 mb-3">Supports: **bold**, ==highlight==, [link text](url)</p>
        <div className="space-y-3">
          {(data.about_paragraphs || []).map((para, i) => (
            <div key={i} className="flex gap-2">
              <span className="text-xs text-muted-foreground/60 mt-2 shrink-0">P{i + 1}</span>
              <textarea className="flex-1 px-3 py-2 rounded border border-border bg-background text-foreground text-sm min-h-[60px]"
                value={para} onChange={(e) => updateParagraph(i, e.target.value)} />
              <button onClick={() => removeParagraph(i)} className="p-1.5 text-destructive/60 hover:text-destructive shrink-0">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
          <button onClick={addParagraph} className="text-xs text-primary hover:text-primary/80 flex items-center gap-1">
            <Plus className="w-3 h-3" /> Add Paragraph
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={save} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 text-sm font-medium">
          <Save className="w-4 h-4" /> Save Profile
        </button>
        <StatusMsg msg={msg} />
      </div>
    </div>
  );
}

// ── Generic CRUD Section ──
function CrudSection<T extends { id: number }>({ apiPath, renderForm, emptyItem, title, getLabel }: {
  apiPath: string;
  renderForm: (item: T, update: (partial: Partial<T>) => void) => React.ReactNode;
  emptyItem: Omit<T, 'id'>;
  title: string;
  getLabel?: (item: T) => string;
}) {
  const [items, setItems] = useState<T[]>([]);
  const [msg, setMsg] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  const load = useCallback(() => {
    API.get<T[]>(apiPath).then(setItems);
  }, [apiPath]);

  useEffect(() => { load(); }, [load]);

  const save = async (item: T) => {
    try {
      await API.put(`${apiPath}/${item.id}`, item);
      setMsg('Saved');
      load();
    } catch { setMsg('Error saving'); }
  };

  const add = async () => {
    try {
      const res = await API.post<{ id: number }>(apiPath, emptyItem);
      setMsg('Added');
      load();
      setEditingId(res.id);
    } catch { setMsg('Error adding'); }
  };

  const addAndScroll = async () => {
    await add();
    setTimeout(() => {
      const els = document.querySelectorAll('[data-crud-item]');
      els[els.length - 1]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 200);
  };

  const remove = async (id: number) => {
    if (!confirm('Delete this item?')) return;
    try {
      await API.del(`${apiPath}/${id}`);
      setMsg('Deleted');
      load();
    } catch { setMsg('Error deleting'); }
  };

  const updateItem = (id: number, partial: Partial<T>) => {
    setItems(items.map((i) => i.id === id ? { ...i, ...partial } : i));
  };

  return (
    <AdminSection title={title}>
      <div className="space-y-3 pt-4">
        {items.map((item) => (
          <div key={item.id} data-crud-item className="border border-border/50 rounded p-3">
            <div className="flex items-center justify-between mb-2">
              <button onClick={() => setEditingId(editingId === item.id ? null : item.id)}
                className="text-sm font-medium text-foreground hover:text-primary flex items-center gap-1 min-w-0">
                {editingId === item.id ? <ChevronDown className="w-4 h-4 shrink-0" /> : <ChevronRight className="w-4 h-4 shrink-0" />}
                <span className="truncate">{getLabel ? getLabel(item) : `#${item.id}`}</span>
              </button>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => save(item)} className="text-xs px-2 py-1 bg-primary text-primary-foreground rounded hover:bg-primary/90 flex items-center gap-1">
                  <Save className="w-3 h-3" /> Save
                </button>
                <button onClick={() => remove(item.id)} className="text-xs px-2 py-1 bg-destructive text-destructive-foreground rounded hover:bg-destructive/90 flex items-center gap-1">
                  <Trash2 className="w-3 h-3" /> Delete
                </button>
              </div>
            </div>
            {editingId === item.id && renderForm(item, (partial) => updateItem(item.id, partial))}
          </div>
        ))}
        <div className="flex items-center gap-3 pt-2">
          <button onClick={addAndScroll} className="flex items-center gap-2 px-3 py-2 border-2 border-dashed border-border rounded text-sm text-muted-foreground hover:border-primary hover:text-primary">
            <Plus className="w-4 h-4" /> Add New
          </button>
          <StatusMsg msg={msg} />
        </div>
      </div>
    </AdminSection>
  );
}

// ── Entity with images CRUD ──
function CrudWithImagesSection<T extends { id: number; slug: string; images: ImageData[] }>({ apiPath, entityType, renderForm, emptyItem, title, getLabel }: {
  apiPath: string;
  entityType: string;
  renderForm: (item: T, update: (partial: Partial<T>) => void) => React.ReactNode;
  emptyItem: Omit<T, 'id' | 'images'>;
  title: string;
  getLabel?: (item: T) => string;
}) {
  const [items, setItems] = useState<T[]>([]);
  const [msg, setMsg] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  const load = useCallback(() => {
    API.get<T[]>(apiPath).then(setItems);
  }, [apiPath]);

  useEffect(() => { load(); }, [load]);

  const save = async (item: T) => {
    try {
      const { images, ...rest } = item;
      await API.put(`${apiPath}/${item.id}`, rest);
      setMsg('Saved');
      load();
    } catch { setMsg('Error saving'); }
  };

  const add = async () => {
    try {
      const res = await API.post<{ id: number }>(apiPath, emptyItem);
      setMsg('Added');
      load();
      setEditingId(res.id);
    } catch { setMsg('Error adding'); }
  };

  const addAndScroll = async () => {
    await add();
    setTimeout(() => {
      const els = document.querySelectorAll('[data-crud-item]');
      els[els.length - 1]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 200);
  };

  const remove = async (id: number) => {
    if (!confirm('Delete this item?')) return;
    try {
      await API.del(`${apiPath}/${id}`);
      setMsg('Deleted');
      load();
    } catch { setMsg('Error deleting'); }
  };

  const updateItem = (id: number, partial: Partial<T>) => {
    setItems(items.map((i) => i.id === id ? { ...i, ...partial } : i));
  };

  return (
    <AdminSection title={title}>
      <div className="space-y-3 pt-4">
        {items.map((item) => (
          <div key={item.id} data-crud-item className="border border-border/50 rounded p-3">
            <div className="flex items-center justify-between mb-2">
              <button onClick={() => setEditingId(editingId === item.id ? null : item.id)}
                className="text-sm font-medium text-foreground hover:text-primary flex items-center gap-1 min-w-0">
                {editingId === item.id ? <ChevronDown className="w-4 h-4 shrink-0" /> : <ChevronRight className="w-4 h-4 shrink-0" />}
                <span className="truncate">{getLabel ? getLabel(item) : (item.slug || `#${item.id}`)}</span>
              </button>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => save(item)} className="text-xs px-2 py-1 bg-primary text-primary-foreground rounded hover:bg-primary/90 flex items-center gap-1">
                  <Save className="w-3 h-3" /> Save
                </button>
                <button onClick={() => remove(item.id)} className="text-xs px-2 py-1 bg-destructive text-destructive-foreground rounded hover:bg-destructive/90 flex items-center gap-1">
                  <Trash2 className="w-3 h-3" /> Delete
                </button>
              </div>
            </div>
            {editingId === item.id && (
              <>
                {renderForm(item, (partial) => updateItem(item.id, partial))}
                <ImageManager entityType={entityType} entitySlug={item.slug} images={item.images || []} onRefresh={load} />
              </>
            )}
          </div>
        ))}
        <div className="flex items-center gap-3 pt-2">
          <button onClick={addAndScroll} className="flex items-center gap-2 px-3 py-2 border-2 border-dashed border-border rounded text-sm text-muted-foreground hover:border-primary hover:text-primary">
            <Plus className="w-4 h-4" /> Add New
          </button>
          <StatusMsg msg={msg} />
        </div>
      </div>
    </AdminSection>
  );
}

// ── Resume Upload Section ──
function ResumeSection() {
  const [files, setFiles] = useState<{ key: string; size: number; uploaded: string }[]>([]);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState('');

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

  const handleDelete = async (key: string) => {
    if (!confirm(`Delete ${key}?`)) return;
    try {
      await API.deleteFile(key);
      setMsg('Deleted');
      load();
    } catch { setMsg('Delete error'); }
  };

  return (
    <AdminSection title="Resume / CV">
      <div className="space-y-3 pt-4">
        <p className="text-xs text-muted-foreground">The latest uploaded CV (by upload date) is automatically shown on the website.</p>
        {files.map((f) => (
          <div key={f.key} className="flex items-center justify-between p-2 bg-muted/30 rounded border text-sm">
            <div>
              <span className="font-medium text-foreground/80">{f.key.split('/').pop()}</span>
              <span className="text-muted-foreground/60 ml-2">({(f.size / 1024).toFixed(0)} KB)</span>
              <span className="text-muted-foreground/60 ml-2">{new Date(f.uploaded).toLocaleDateString()}</span>
            </div>
            <button onClick={() => handleDelete(f.key)} className="text-destructive hover:text-destructive/80">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        <div className="flex items-center gap-3">
          <label className={`flex items-center gap-2 px-3 py-2 rounded cursor-pointer text-sm font-medium ${uploading ? 'bg-muted' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}>
            <Upload className="w-4 h-4" /> {uploading ? 'Uploading...' : 'Upload New CV'}
            <input type="file" accept=".pdf" className="hidden" onChange={handleUpload} disabled={uploading} />
          </label>
          <StatusMsg msg={msg} />
        </div>
      </div>
    </AdminSection>
  );
}

// ── Main Admin Page ──
export default function AdminPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-background/90 backdrop-blur-md border-b border-border/50 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="font-serif text-lg text-foreground hover:text-primary transition-colors">NV</a>
            <span className="text-muted-foreground/30">|</span>
            <h1 className="text-sm font-medium text-muted-foreground tracking-wide">Admin</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-accent/10"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a href="/" className="text-sm text-primary hover:underline">View Site</a>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
        {/* Profile */}
        <AdminSection title="Profile" defaultOpen>
          <ProfileSection />
        </AdminSection>

        {/* Resume */}
        <ResumeSection />

        {/* Experiences */}
        <CrudSection<ExperienceData>
          title="Experiences"
          apiPath="/api/experiences"
          emptyItem={{ role: '', company: '', period: '', location: '', description: '', sort_order: 0 }}
          getLabel={(item) => `#${item.id} — ${item.role || 'Untitled'}${item.period ? ` (${item.period})` : ''}`}
          renderForm={(item, update) => (
            <div className="grid grid-cols-2 gap-3">
              <Field label="Role" value={item.role} onChange={(v) => update({ role: v })} />
              <Field label="Company" value={item.company} onChange={(v) => update({ company: v })} />
              <Field label="Period" value={item.period} onChange={(v) => update({ period: v })} />
              <Field label="Location" value={item.location} onChange={(v) => update({ location: v })} />
              <div className="col-span-2">
                <Field label="Description" value={item.description} onChange={(v) => update({ description: v })} textarea />
              </div>
              <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
            </div>
          )}
        />

        {/* Education */}
        <CrudSection<EducationData>
          title="Education"
          apiPath="/api/education"
          emptyItem={{ degree: '', institution: '', period: '', detail: '', sort_order: 0 }}
          getLabel={(item) => `#${item.id} — ${item.degree || 'Untitled'}${item.period ? ` (${item.period})` : ''}`}
          renderForm={(item, update) => (
            <div className="grid grid-cols-2 gap-3">
              <Field label="Degree" value={item.degree} onChange={(v) => update({ degree: v })} />
              <Field label="Institution" value={item.institution} onChange={(v) => update({ institution: v })} />
              <Field label="Period" value={item.period} onChange={(v) => update({ period: v })} />
              <Field label="Detail" value={item.detail ?? ''} onChange={(v) => update({ detail: v })} />
              <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
            </div>
          )}
        />

        {/* Skills */}
        <CrudSection<SkillData>
          title="Skills"
          apiPath="/api/skills"
          emptyItem={{ category: '', items: [], sort_order: 0 }}
          getLabel={(item) => `#${item.id} — ${item.category || 'Untitled'}`}
          renderForm={(item, update) => (
            <div className="grid grid-cols-2 gap-3">
              <Field label="Category" value={item.category} onChange={(v) => update({ category: v })} />
              <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
              <div className="col-span-2">
                <Field label="Items (comma separated)" value={(item.items || []).join(', ')}
                  onChange={(v) => update({ items: v.split(',').map((s) => s.trim()).filter(Boolean) })} />
              </div>
            </div>
          )}
        />

        {/* Achievements */}
        <CrudSection<AchievementData>
          title="Achievements"
          apiPath="/api/achievements"
          emptyItem={{ title: '', category: '', sort_order: 0 }}
          getLabel={(item) => `#${item.id} — ${item.title || 'Untitled'}`}
          renderForm={(item, update) => (
            <div className="grid grid-cols-2 gap-3">
              <Field label="Title" value={item.title} onChange={(v) => update({ title: v })} />
              <Field label="Category" value={item.category} onChange={(v) => update({ category: v })} />
              <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
            </div>
          )}
        />

        {/* Certifications */}
        <CrudSection<CertificationData>
          title="Certifications"
          apiPath="/api/certifications"
          emptyItem={{ name: '', provider: '', year: 2024, link: '', sort_order: 0 }}
          getLabel={(item) => `#${item.id} — ${item.name || 'Untitled'} (${item.year})`}
          renderForm={(item, update) => (
            <div className="grid grid-cols-2 gap-3">
              <Field label="Name" value={item.name} onChange={(v) => update({ name: v })} />
              <Field label="Provider" value={item.provider} onChange={(v) => update({ provider: v })} />
              <Field label="Year" value={String(item.year)} onChange={(v) => update({ year: Number(v) })} type="number" />
              <Field label="Link" value={item.link ?? ''} onChange={(v) => update({ link: v })} />
              <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
            </div>
          )}
        />

        {/* Publications (with images) */}
        <CrudWithImagesSection<PublicationData>
          title="Publications"
          apiPath="/api/publications"
          entityType="publication"
          getLabel={(item) => `#${item.id} — ${item.title || 'Untitled'} (${item.year})`}
          emptyItem={{ title: '', authors: [], venue: '', year: 2024, date: '', abstract: '', keywords: [], doi: '', paper_link: '', type: '', slug: '' }}
          renderForm={(item, update) => (
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <Field label="Title" value={item.title} onChange={(v) => update({ title: v })} />
              </div>
              <div className="col-span-2">
                <Field label="Authors (comma separated)" value={(item.authors || []).join(', ')}
                  onChange={(v) => update({ authors: v.split(',').map((s) => s.trim()).filter(Boolean) })} />
              </div>
              <Field label="Venue" value={item.venue} onChange={(v) => update({ venue: v })} />
              <Field label="Year" value={String(item.year)} onChange={(v) => update({ year: Number(v) })} type="number" />
              <Field label="Date" value={item.date ?? ''} onChange={(v) => update({ date: v })} />
              <Field label="Type" value={item.type ?? ''} onChange={(v) => update({ type: v })} />
              <Field label="DOI" value={item.doi ?? ''} onChange={(v) => update({ doi: v })} />
              <Field label="Paper Link" value={item.paper_link ?? ''} onChange={(v) => update({ paper_link: v })} />
              <Field label="Slug" value={item.slug} onChange={(v) => update({ slug: v })} />
              <div className="col-span-2">
                <Field label="Keywords (comma separated)" value={(item.keywords || []).join(', ')}
                  onChange={(v) => update({ keywords: v.split(',').map((s) => s.trim()).filter(Boolean) })} />
              </div>
              <div className="col-span-2">
                <Field label="Abstract" value={item.abstract ?? ''} onChange={(v) => update({ abstract: v })} textarea />
              </div>
            </div>
          )}
        />

        {/* Projects (with images) */}
        <CrudWithImagesSection<ProjectData>
          title="Projects"
          apiPath="/api/projects"
          entityType="project"
          getLabel={(item) => `#${item.id} — ${item.title || 'Untitled'}`}
          emptyItem={{ title: '', type: '', subtitle: '', description: '', tags: [], link: '', github_url: '', slug: '', sort_order: 0 }}
          renderForm={(item, update) => (
            <div className="grid grid-cols-2 gap-3">
              <Field label="Title" value={item.title} onChange={(v) => update({ title: v })} />
              <Field label="Type" value={item.type ?? ''} onChange={(v) => update({ type: v })} />
              <Field label="Subtitle" value={item.subtitle ?? ''} onChange={(v) => update({ subtitle: v })} />
              <Field label="Slug" value={item.slug} onChange={(v) => update({ slug: v })} />
              <Field label="Link" value={item.link ?? ''} onChange={(v) => update({ link: v })} />
              <Field label="GitHub URL" value={item.github_url ?? ''} onChange={(v) => update({ github_url: v })} />
              <div className="col-span-2">
                <Field label="Tags (comma separated)" value={(item.tags || []).join(', ')}
                  onChange={(v) => update({ tags: v.split(',').map((s) => s.trim()).filter(Boolean) })} />
              </div>
              <div className="col-span-2">
                <Field label="Description" value={item.description ?? ''} onChange={(v) => update({ description: v })} textarea />
              </div>
              <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
            </div>
          )}
        />

        {/* Media (with images) */}
        <CrudWithImagesSection<MediaData>
          title="Media"
          apiPath="/api/media"
          entityType="media"
          getLabel={(item) => `#${item.id} — ${item.title || 'Untitled'}${item.date ? ` (${item.date})` : ''}`}
          emptyItem={{ title: '', type: '', date: '', description: '', source: '', tags: [], links: [], slug: '', sort_order: 0 }}
          renderForm={(item, update) => (
            <div className="grid grid-cols-2 gap-3">
              <Field label="Title" value={item.title} onChange={(v) => update({ title: v })} />
              <Field label="Type" value={item.type ?? ''} onChange={(v) => update({ type: v })} />
              <Field label="Date" value={item.date ?? ''} onChange={(v) => update({ date: v })} />
              <Field label="Source" value={item.source ?? ''} onChange={(v) => update({ source: v })} />
              <Field label="Slug" value={item.slug} onChange={(v) => update({ slug: v })} />
              <div className="col-span-2">
                <Field label="Tags (comma separated)" value={(item.tags || []).join(', ')}
                  onChange={(v) => update({ tags: v.split(',').map((s) => s.trim()).filter(Boolean) })} />
              </div>
              <div className="col-span-2">
                <LinksEditor links={item.links || []} onChange={(v) => update({ links: v })} />
              </div>
              <div className="col-span-2">
                <Field label="Description" value={item.description ?? ''} onChange={(v) => update({ description: v })} textarea />
              </div>
              <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
            </div>
          )}
        />
      </div>
    </div>
  );
}
