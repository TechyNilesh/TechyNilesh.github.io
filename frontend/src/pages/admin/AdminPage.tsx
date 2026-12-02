import { useState, useEffect, createContext, useContext, useCallback } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon, User, Briefcase, GraduationCap, Wrench, Trophy, Award, BookOpen, FolderOpen, Radio, FileText, LogOut, Lock, Menu, X, MapPin, ClipboardList } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { API } from '../../lib/api';
import type { ExperienceData, EducationData, SkillData, AchievementData, CertificationData, ResearchVisitData, AcademicServiceData, PublicationData, ProjectData, MediaData } from './types';
import ProfileTab from './components/ProfileTab';
import ResumeTab from './components/ResumeTab';
import CrudTab from './components/CrudTab';
import CrudWithImagesTab from './components/CrudWithImagesTab';
import Field from './components/Field';
import LinksEditor from './components/LinksEditor';
import FlexibleDateField from './components/FlexibleDateField';

// Context so child tabs can render action buttons into the header
type HeaderActionSetter = (node: React.ReactNode) => void;
export const HeaderActionContext = createContext<HeaderActionSetter>(() => {});
export const useHeaderAction = () => useContext(HeaderActionContext);

const tabs = [
  { id: 'profile', label: 'Profile', sub: 'Basic info, social links & about', icon: User },
  { id: 'experiences', label: 'Experiences', sub: 'Work history & roles', icon: Briefcase },
  { id: 'education', label: 'Education', sub: 'Degrees & institutions', icon: GraduationCap },
  { id: 'research-visits', label: 'Research Visits', sub: 'Visiting positions', icon: MapPin },
  { id: 'academic-service', label: 'Academic Service', sub: 'Reviewer & PC member roles', icon: ClipboardList },
  { id: 'skills', label: 'Skills', sub: 'Categories & skill items', icon: Wrench },
  { id: 'achievements', label: 'Achievements', sub: 'Awards & recognitions', icon: Trophy },
  { id: 'certifications', label: 'Certifications', sub: 'Certificates & credentials', icon: Award },
  { id: 'publications', label: 'Publications', sub: 'Papers & research work', icon: BookOpen },
  { id: 'projects', label: 'Projects', sub: 'Open source & other projects', icon: FolderOpen },
  { id: 'media', label: 'Media', sub: 'Talks, presentations & press', icon: Radio },
  { id: 'resume', label: 'Resume', sub: 'CV upload & management', icon: FileText },
] as const;

const projectTypeOptions = [
  { label: 'Product', value: 'product' },
  { label: 'Open Source', value: 'opensource' },
];

const publicationTypeOptions = [
  { label: 'Conference', value: 'conference' },
  { label: 'Journal', value: 'journal' },
  { label: 'Preprint', value: 'preprint' },
  { label: 'Book Chapter', value: 'book-chapter' },
  { label: 'Patent', value: 'patent' },
  { label: 'Book', value: 'book' },
];

const serviceCategoryOptions = [
  { label: 'Conference', value: 'conference' },
  { label: 'Journal', value: 'journal' },
  { label: 'Organising / Other', value: 'other' },
];

const mediaTypeOptions = [
  { label: 'News', value: 'news' },
  { label: 'Poster', value: 'poster' },
  { label: 'Presentation', value: 'presentation' },
];

const projectUploadConfig = {
  accept: 'image/*,.pdf,.ppt,.pptx',
  supportedText: 'PNG, JPG, JPEG, WEBP, GIF, SVG, PDF, PPT, PPTX',
  extensions: ['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'pdf', 'ppt', 'pptx'],
};

const publicationUploadConfig = {
  accept: 'image/*,.pdf,.ppt,.pptx,.bib',
  supportedText: 'PNG, JPG, JPEG, WEBP, GIF, SVG, PDF, PPT, PPTX, BIB',
  extensions: ['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'pdf', 'ppt', 'pptx', 'bib'],
};

const mediaUploadConfig = {
  accept: 'image/*,.pdf,.ppt,.pptx,.mp4,.webm',
  supportedText: 'PNG, JPG, JPEG, WEBP, GIF, SVG, PDF, PPT, PPTX, MP4, WEBM',
  extensions: ['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'pdf', 'ppt', 'pptx', 'mp4', 'webm'],
};

type TabId = typeof tabs[number]['id'];

function isTabId(value: string): value is TabId {
  return tabs.some((tab) => tab.id === value);
}

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

// ── Login Screen ──
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const ok = await API.login(username, password);
    setLoading(false);
    if (ok) onLogin();
    else setError('Invalid username or password');
  };

  return (
    <div className="h-screen bg-background text-foreground flex items-center justify-center">
      <div className="w-full max-w-sm mx-4">
        <div className="text-center mb-8">
          <a href="/" className="inline-block font-serif text-4xl text-foreground hover:text-primary transition-colors">NV</a>
          <p className="text-sm text-muted-foreground mt-3">Admin Login</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-card border border-border/50 rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1">Username</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 rounded border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
              autoFocus required />
          </div>
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 rounded border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
              required />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 text-sm font-medium disabled:opacity-50">
            <Lock className="w-4 h-4" />
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const initialHash = location.hash.replace(/^#/, '');
  const [activeTab, setActiveTab] = useState<TabId>(isTabId(initialHash) ? initialHash : 'profile');
  const [headerAction, setHeaderAction] = useState<React.ReactNode>(null);
  const [authed, setAuthed] = useState<boolean | null>(null); // null = checking
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const hashTab = location.hash.replace(/^#/, '');
    if (isTabId(hashTab)) {
      setActiveTab(hashTab);
      return;
    }
    if (!location.hash) {
      setActiveTab('profile');
    }
  }, [location.hash]);

  useEffect(() => {
    API.verifyAuth().then(setAuthed);
  }, []);

  const setAction = useCallback((node: React.ReactNode) => {
    setHeaderAction(node);
  }, []);

  const handleLogout = () => {
    API.logout();
    setAuthed(false);
  };

  const handleTabChange = (tabId: TabId) => {
    setActiveTab(tabId);
    navigate(`/admin#${tabId}`, { replace: true });
  };

  // Checking auth state
  if (authed === null) {
    return (
      <div className="h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-muted-foreground text-sm">Checking authentication...</div>
      </div>
    );
  }

  // Not logged in
  if (!authed) {
    return <LoginScreen onLogin={() => setAuthed(true)} />;
  }

  const handleTabChangeMobile = (tabId: TabId) => {
    handleTabChange(tabId);
    setSidebarOpen(false);
  };

  return (
    <HeaderActionContext.Provider value={setAction}>
      <div className="h-screen bg-background text-foreground flex overflow-hidden">
        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Sidebar — hidden on mobile, slide-in drawer */}
        <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border/50 flex flex-col transform transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 lg:w-56 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="px-4 h-14 shrink-0 border-b border-border/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a href="/" className="font-serif text-xl text-foreground hover:text-primary transition-colors">NV</a>
              <span className="text-muted-foreground/30">|</span>
              <span className="text-sm font-medium text-muted-foreground tracking-wide">Admin</span>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="p-1.5 text-muted-foreground hover:text-foreground lg:hidden">
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 py-2 overflow-y-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button key={tab.id} onClick={() => handleTabChangeMobile(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary border-r-2 border-primary font-medium'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent/30'
                  }`}>
                  <Icon className="w-4 h-4 shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="px-4 py-3 border-t border-border/50 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-accent/10"
                aria-label="Toggle theme">
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button onClick={handleLogout}
                className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded-full hover:bg-destructive/10"
                aria-label="Logout" title="Logout">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
            <a href="/" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">View Site</a>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 flex flex-col">
          {/* Header bar */}
          <div className="shrink-0 px-4 sm:px-6 border-b border-border/50 flex items-center justify-between h-14 gap-2">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button onClick={() => setSidebarOpen(true)} className="p-1.5 -ml-1 text-muted-foreground hover:text-foreground lg:hidden shrink-0">
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-lg font-semibold text-foreground truncate leading-tight">
                  {tabs.find((t) => t.id === activeTab)?.label}
                </h1>
                <p className="text-xs text-muted-foreground truncate leading-tight hidden sm:block">
                  {tabs.find((t) => t.id === activeTab)?.sub}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {headerAction}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6">

            {activeTab === 'profile' && <ProfileTab />}
            {activeTab === 'resume' && <ResumeTab />}

            {activeTab === 'experiences' && (
              <CrudTab<ExperienceData>
                apiPath="/api/experiences"
                sortable
                emptyItem={{ role: '', company: '', period: '', location: '', description: '', sort_order: 0 }}
                getLabel={(item) => `${item.role || 'Untitled'}${item.period ? ` — ${item.period}` : ''}`}
                renderForm={(item, update) => (
                  <div className="grid grid-cols-1 sm:grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field label="Role" value={item.role} onChange={(v) => update({ role: v })} />
                    <Field label="Company" value={item.company} onChange={(v) => update({ company: v })} />
                    <Field label="Period" value={item.period} onChange={(v) => update({ period: v })} />
                    <Field label="Location" value={item.location} onChange={(v) => update({ location: v })} />
                    <div className="sm:sm:col-span-2">
                      <Field label="Description" value={item.description} onChange={(v) => update({ description: v })} textarea />
                    </div>
                    <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
                  </div>
                )}
              />
            )}

            {activeTab === 'education' && (
              <CrudTab<EducationData>
                apiPath="/api/education"
                sortable
                emptyItem={{ degree: '', institution: '', period: '', detail: '', sort_order: 0 }}
                getLabel={(item) => `${item.degree || 'Untitled'}${item.period ? ` — ${item.period}` : ''}`}
                renderForm={(item, update) => (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field label="Degree" value={item.degree} onChange={(v) => update({ degree: v })} />
                    <Field label="Institution" value={item.institution} onChange={(v) => update({ institution: v })} />
                    <Field label="Period" value={item.period} onChange={(v) => update({ period: v })} />
                    <Field label="Detail" value={item.detail ?? ''} onChange={(v) => update({ detail: v })} />
                    <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
                  </div>
                )}
              />
            )}

            {activeTab === 'research-visits' && (
              <CrudTab<ResearchVisitData>
                apiPath="/api/research-visits"
                sortable
                emptyItem={{ institution: '', location: '', period: '', supervisor: '', supervisor_url: '', sort_order: 0 }}
                getLabel={(item) => `${item.institution || 'Untitled'}${item.period ? ` — ${item.period}` : ''}`}
                renderForm={(item, update) => (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="sm:col-span-2">
                      <Field label="Institution" value={item.institution} onChange={(v) => update({ institution: v })} />
                    </div>
                    <Field label="Location" value={item.location ?? ''} onChange={(v) => update({ location: v })} />
                    <Field label="Period" value={item.period ?? ''} onChange={(v) => update({ period: v })} />
                    <Field label="Supervisor" value={item.supervisor ?? ''} onChange={(v) => update({ supervisor: v })} />
                    <Field label="Supervisor URL" value={item.supervisor_url ?? ''} onChange={(v) => update({ supervisor_url: v })} />
                    <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
                  </div>
                )}
              />
            )}

            {activeTab === 'academic-service' && (
              <CrudTab<AcademicServiceData>
                apiPath="/api/academic-service"
                sortable
                emptyItem={{ name: '', category: 'conference', years: '', sort_order: 0 }}
                getLabel={(item) => `${item.name || 'Untitled'}${item.years ? ` — ${item.years}` : ''}`}
                renderForm={(item, update) => (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="sm:col-span-2">
                      <Field label="Name (venue / journal)" value={item.name} onChange={(v) => update({ name: v })} />
                    </div>
                    <Field label="Category" value={item.category} onChange={(v) => update({ category: v })} options={serviceCategoryOptions} />
                    <Field label="Years (comma separated)" value={item.years ?? ''} onChange={(v) => update({ years: v })} />
                    <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
                  </div>
                )}
              />
            )}

            {activeTab === 'skills' && (
              <CrudTab<SkillData>
                apiPath="/api/skills"
                sortable
                emptyItem={{ category: '', items: [], sort_order: 0 }}
                getLabel={(item) => item.category || 'Untitled'}
                renderForm={(item, update) => (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field label="Category" value={item.category} onChange={(v) => update({ category: v })} />
                    <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
                    <div className="sm:col-span-2">
                      <Field label="Items (comma separated)" value={(item.items || []).join(', ')}
                        onChange={(v) => update({ items: v.split(',').map((s) => s.trim()).filter(Boolean) })} />
                    </div>
                  </div>
                )}
              />
            )}

            {activeTab === 'achievements' && (
              <CrudTab<AchievementData>
                apiPath="/api/achievements"
                sortable
                emptyItem={{ title: '', category: '', sort_order: 0 }}
                getLabel={(item) => item.title || 'Untitled'}
                renderForm={(item, update) => (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field label="Title" value={item.title} onChange={(v) => update({ title: v })} />
                    <Field label="Category" value={item.category} onChange={(v) => update({ category: v })} />
                    <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
                  </div>
                )}
              />
            )}

            {activeTab === 'certifications' && (
              <CrudTab<CertificationData>
                apiPath="/api/certifications"
                sortable
                emptyItem={{ name: '', provider: '', year: 2024, link: '', sort_order: 0 }}
                getLabel={(item) => `${item.name || 'Untitled'} (${item.year})`}
                renderForm={(item, update) => (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field label="Name" value={item.name} onChange={(v) => update({ name: v })} />
                    <Field label="Provider" value={item.provider} onChange={(v) => update({ provider: v })} />
                    <Field label="Year" value={String(item.year)} onChange={(v) => update({ year: Number(v) })} type="number" />
                    <Field label="Link" value={item.link ?? ''} onChange={(v) => update({ link: v })} />
                    <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
                  </div>
                )}
              />
            )}

            {activeTab === 'publications' && (
              <CrudWithImagesTab<PublicationData>
                apiPath="/api/publications"
                entityType="publication"
                sortable
                uploadConfig={publicationUploadConfig}
                getLabel={(item) => `${item.title || 'Untitled'} (${item.year})`}
                emptyItem={{ title: '', authors: [], venue: '', year: 2024, date: '', abstract: '', keywords: [], doi: '', paper_link: '', type: '', slug: '', sort_order: 0 }}
                renderForm={(item, update, fieldErrors) => (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="sm:col-span-2">
                      <Field label="Title" value={item.title} onChange={(v) => update(item.slug ? { title: v } : { title: v, slug: slugify(v) })} />
                    </div>
                    <div className="sm:col-span-2">
                      <Field label="Authors (comma separated)" value={(item.authors || []).join(', ')}
                        onChange={(v) => update({ authors: v.split(',').map((s) => s.trim()).filter(Boolean) })} />
                    </div>
                    <Field label="Venue" value={item.venue} onChange={(v) => update({ venue: v })} />
                    <Field label="Year" value={String(item.year)} onChange={(v) => update({ year: Number(v) })} type="number" />
                    <FlexibleDateField label="Date" value={item.date ?? ''} onChange={(v) => update({ date: v })} />
                    <Field label="Type" value={item.type ?? ''} onChange={(v) => update({ type: v })} options={publicationTypeOptions} />
                    <Field label="DOI" value={item.doi ?? ''} onChange={(v) => update({ doi: v })} />
                    <Field label="Paper Link" value={item.paper_link ?? ''} onChange={(v) => update({ paper_link: v })} />
                    <Field label="Slug" value={item.slug} onChange={(v) => update({ slug: slugify(v) })} error={fieldErrors.slug} />
                    <div className="sm:col-span-2">
                      <Field label="Keywords (comma separated)" value={(item.keywords || []).join(', ')}
                        onChange={(v) => update({ keywords: v.split(',').map((s) => s.trim()).filter(Boolean) })} />
                    </div>
                    <div className="sm:col-span-2">
                      <Field label="Abstract" value={item.abstract ?? ''} onChange={(v) => update({ abstract: v })} textarea />
                    </div>
                  </div>
                )}
              />
            )}

            {activeTab === 'projects' && (
              <CrudWithImagesTab<ProjectData>
                apiPath="/api/projects"
                entityType="project"
                sortable
                uploadConfig={projectUploadConfig}
                getLabel={(item) => item.title || 'Untitled'}
                emptyItem={{ title: '', type: '', subtitle: '', description: '', tags: [], link: '', github_url: '', slug: '', sort_order: 0 }}
                renderForm={(item, update, fieldErrors) => (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field label="Title" value={item.title} onChange={(v) => update(item.slug ? { title: v } : { title: v, slug: slugify(v) })} />
                    <Field label="Type" value={item.type ?? ''} onChange={(v) => update({ type: v })} options={projectTypeOptions} />
                    <Field label="Subtitle" value={item.subtitle ?? ''} onChange={(v) => update({ subtitle: v })} />
                    <Field label="Slug" value={item.slug} onChange={(v) => update({ slug: slugify(v) })} error={fieldErrors.slug} />
                    <Field label="Link" value={item.link ?? ''} onChange={(v) => update({ link: v })} />
                    <Field label="GitHub URL" value={item.github_url ?? ''} onChange={(v) => update({ github_url: v })} />
                    <div className="sm:col-span-2">
                      <Field label="Tags (comma separated)" value={(item.tags || []).join(', ')}
                        onChange={(v) => update({ tags: v.split(',').map((s) => s.trim()).filter(Boolean) })} />
                    </div>
                    <div className="sm:col-span-2">
                      <Field label="Description" value={item.description ?? ''} onChange={(v) => update({ description: v })} textarea />
                    </div>
                    <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
                  </div>
                )}
              />
            )}

            {activeTab === 'media' && (
              <CrudWithImagesTab<MediaData>
                apiPath="/api/media"
                entityType="media"
                sortable
                uploadConfig={mediaUploadConfig}
                getLabel={(item) => `${item.title || 'Untitled'}${item.date ? ` — ${item.date}` : ''}`}
                emptyItem={{ title: '', type: '', date: '', description: '', source: '', tags: [], links: [], slug: '', sort_order: 0 }}
                renderForm={(item, update, fieldErrors) => (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field label="Title" value={item.title} onChange={(v) => update(item.slug ? { title: v } : { title: v, slug: slugify(v) })} />
                    <Field label="Type" value={item.type ?? ''} onChange={(v) => update({ type: v })} options={mediaTypeOptions} />
                    <FlexibleDateField label="Date" value={item.date ?? ''} onChange={(v) => update({ date: v })} />
                    <Field label="Source" value={item.source ?? ''} onChange={(v) => update({ source: v })} />
                    <Field label="Slug" value={item.slug} onChange={(v) => update({ slug: slugify(v) })} error={fieldErrors.slug} />
                    <div className="sm:col-span-2">
                      <Field label="Tags (comma separated)" value={(item.tags || []).join(', ')}
                        onChange={(v) => update({ tags: v.split(',').map((s) => s.trim()).filter(Boolean) })} />
                    </div>
                    <div className="sm:col-span-2">
                      <LinksEditor links={item.links || []} onChange={(v) => update({ links: v })} />
                    </div>
                    <div className="sm:col-span-2">
                      <Field label="Description" value={item.description ?? ''} onChange={(v) => update({ description: v })} textarea />
                    </div>
                    <Field label="Sort Order" value={String(item.sort_order)} onChange={(v) => update({ sort_order: Number(v) })} type="number" />
                  </div>
                )}
              />
            )}
            </div>
          </div>
        </main>
      </div>
    </HeaderActionContext.Provider>
  );
}
