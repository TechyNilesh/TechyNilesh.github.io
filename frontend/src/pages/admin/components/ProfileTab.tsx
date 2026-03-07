import { useState, useEffect, useRef } from 'react';
import { Save, Plus, X, Upload, GripVertical } from 'lucide-react';
import { API } from '../../../lib/api';
import type { ProfileData } from '../types';
import { useHeaderAction } from '../AdminPage';
import Field from './Field';
import StatusMsg from './StatusMsg';

export default function ProfileTab() {
  const [data, setData] = useState<ProfileData | null>(null);
  const [msg, setMsg] = useState('');
  const [imgFile, setImgFile] = useState<File | null>(null);
  const setHeaderAction = useHeaderAction();
  const dragSocialIdx = useRef<number | null>(null);

  useEffect(() => { API.get<ProfileData>('/api/profile').then(setData); }, []);

  const save = async () => {
    if (!data) return;
    try {
      let nextData = data;
      if (imgFile) {
        const ext = (imgFile.name.split('.').pop() || 'png').toLowerCase();
        const key = `portfolio/images/profile/profile-${Date.now()}.${ext}`;
        await API.upload(imgFile, key);
        nextData = { ...data, profile_image_url: key };
        setData(nextData);
        setImgFile(null);
      }
      await API.put('/api/profile', nextData);
      setMsg('Saved');
    } catch { setMsg('Error saving'); }
  };

  // Register header action
  useEffect(() => {
    setHeaderAction(
      <div className="flex items-center gap-2">
        <StatusMsg msg={msg} />
        <button onClick={save}
          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 text-xs font-medium whitespace-nowrap">
          <Save className="w-3.5 h-3.5" /> Save
        </button>
      </div>
    );
    return () => setHeaderAction(null);
  }, [msg, data, imgFile]);

  if (!data) return <div className="p-8 text-muted-foreground text-center">Loading...</div>;

  const addSocialLink = () => setData({ ...data, social_links: [...(data.social_links || []), { platform: '', url: '' }] });
  const removeSocialLink = (i: number) => setData({ ...data, social_links: data.social_links.filter((_, idx) => idx !== i) });
  const updateSocialLink = (i: number, field: 'platform' | 'url', value: string) => {
    const updated = data.social_links.map((l, idx) => idx === i ? { ...l, [field]: value } : l);
    setData({ ...data, social_links: updated });
  };
  const handleSocialDrop = (targetIdx: number) => {
    if (dragSocialIdx.current === null || dragSocialIdx.current === targetIdx) return;
    const reordered = [...data.social_links];
    const [moved] = reordered.splice(dragSocialIdx.current, 1);
    reordered.splice(targetIdx, 0, moved);
    setData({ ...data, social_links: reordered });
    dragSocialIdx.current = null;
  };

  const addParagraph = () => setData({ ...data, about_paragraphs: [...(data.about_paragraphs || []), ''] });
  const removeParagraph = (i: number) => setData({ ...data, about_paragraphs: data.about_paragraphs.filter((_, idx) => idx !== i) });
  const updateParagraph = (i: number, value: string) => {
    const updated = data.about_paragraphs.map((p, idx) => idx === i ? value : p);
    setData({ ...data, about_paragraphs: updated });
  };

  return (
    <div className="space-y-6">
      {/* Basic Info */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
        <div className="shrink-0 text-center">
          <img src={API.assetUrl(data.profile_image_url)} alt="Profile"
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-border" />
          <label className="block mt-2 text-xs text-primary cursor-pointer hover:underline">
            <Upload className="w-3 h-3 inline mr-1" />Change Photo
            <input type="file" accept="image/*" className="hidden"
              onChange={(e) => e.target.files?.[0] && setImgFile(e.target.files[0])} />
          </label>
          {imgFile && <p className="text-xs text-muted-foreground mt-1">{imgFile.name}</p>}
        </div>
        <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label="Name" value={data.name} onChange={(v) => setData({ ...data, name: v })} />
          <Field label="Title (use & to split)" value={data.title} onChange={(v) => setData({ ...data, title: v })} />
          <Field label="Location" value={data.location} onChange={(v) => setData({ ...data, location: v })} />
          <Field label="Organization Name" value={data.organization_name ?? ''} onChange={(v) => setData({ ...data, organization_name: v })} />
          <Field label="Organization URL" value={data.organization_url ?? ''} onChange={(v) => setData({ ...data, organization_url: v })} />
        </div>
      </div>

      {/* Social Links */}
      <div className="p-4 bg-muted/50 rounded-lg border border-border/50">
        <label className="block text-xs font-medium text-muted-foreground mb-2">Social Links</label>
        <p className="text-xs text-muted-foreground/60 mb-3">Platforms: linkedin, github, scholar, x, email</p>
        <div className="space-y-2">
          {(data.social_links || []).map((link, i) => (
            <div key={i} className="flex items-center gap-2"
              draggable
              onDragStart={() => { dragSocialIdx.current = i; }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleSocialDrop(i)}>
              <span className="text-muted-foreground/50 cursor-grab active:cursor-grabbing shrink-0">
                <GripVertical className="w-4 h-4" />
              </span>
              <input className="w-20 sm:w-28 px-2 sm:px-3 py-2 rounded border border-border bg-background text-foreground text-sm"
                placeholder="Platform" value={link.platform} onChange={(e) => updateSocialLink(i, 'platform', e.target.value)} />
              <input className="flex-1 min-w-0 px-2 sm:px-3 py-2 rounded border border-border bg-background text-foreground text-sm"
                placeholder="URL" value={link.url} onChange={(e) => updateSocialLink(i, 'url', e.target.value)} />
              <button onClick={() => removeSocialLink(i)} className="p-1.5 text-destructive/60 hover:text-destructive shrink-0">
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
      <div className="p-4 bg-muted/50 rounded-lg border border-border/50">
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

    </div>
  );
}
