import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowLeft, Check, Download, Lock, Plus, RotateCcw, Save, Trash2, Upload } from 'lucide-react';
import { useSiteContent } from '../data/contentStore';
import type { ReflectionPost, SiteContent } from '../data/siteContent';

interface AdminEditorProps {
  onExitAdmin: () => void;
}

type EditorTab = 'impact' | 'reflections' | 'programmes' | 'founders' | 'general';

export function AdminEditor({ onExitAdmin }: AdminEditorProps) {
  const { content, updateContent, resetContent, hasCustomEdits } = useSiteContent();
  const [unlocked, setUnlocked] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<EditorTab>('impact');
  const [draft, setDraft] = useState<SiteContent>(content);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (passcodeInput.trim() === content.meta.adminPasscode) {
      setDraft(content);
      setUnlocked(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect passcode. Check adminPasscode in src/data/siteContent.ts.');
    }
  };

  const handleSave = () => {
    updateContent(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2600);
  };

  const handleReset = () => {
    resetContent();
    window.location.reload();
  };

  const handleExportFile = () => {
    const fileSource = `import type { SiteContent } from './siteContent';\n\n// Exported from Trees of Peace Africa Content Editor\nexport const EXPORTED_SITE_CONTENT: SiteContent = ${JSON.stringify(
      draft,
      null,
      2
    )};\n`;
    const blob = new Blob([fileSource], { type: 'text/typescript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'siteContent.export.ts';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImageUpload = (onLoaded: (dataUrl: string) => void) => (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoaded(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-[#E5DFD3] bg-white p-8 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-[#163A2E]">
              <Lock className="h-4 w-4 text-[#D26628]" strokeWidth={1.75} />
              <span className="kicker text-[10px]">Trees of Peace Africa — Content Editor</span>
            </div>
            <button
              type="button"
              onClick={onExitAdmin}
              className="text-xs font-medium text-[#525C57] hover:text-[#163A2E] cursor-pointer"
            >
              Back to Site
            </button>
          </div>

          <div>
            <h1 className="font-editorial text-3xl text-[#163A2E]">Sign in to edit content</h1>
            <p className="mt-2 text-sm text-[#525C57] leading-relaxed">
              Update annual impact metrics, reflections, photos, and founder profiles without editing code.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-passcode" className="kicker text-[10px] text-[#525C57] block mb-1.5">
                Editor Passcode
              </label>
              <input
                id="admin-passcode"
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="Enter passcode"
                className="w-full rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] px-4 py-3 text-sm text-[#1A1D1B] focus:border-[#163A2E] focus:outline-none"
              />
              {authError && <p className="mt-2 text-xs text-[#D26628]">{authError}</p>}
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#163A2E] py-3 text-sm font-semibold text-[#FAF8F4] hover:bg-[#102B22] cursor-pointer"
            >
              Unlock Visual Editor
            </button>
          </form>

          <p className="text-[11px] text-[#525C57] border-t border-[#E5DFD3] pt-4">
            Default V1 passcode configured in <code className="font-mono text-[#163A2E]">src/data/siteContent.ts</code>:{' '}
            <code className="font-mono text-[#D26628]">topafrica2012</code>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1A1D1B] pb-20">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E5DFD3] bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DFD3] bg-white px-4 py-2 text-xs font-semibold text-[#163A2E] hover:border-[#163A2E] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Live Site
            </button>
            <div>
              <p className="font-editorial text-xl text-[#163A2E]">Visual Content Editor</p>
              <p className="text-[11px] text-[#525C57]">
                Changes save immediately in this browser; export when ready to commit.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {hasCustomEdits && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DFD3] bg-white px-4 py-2 text-xs font-medium text-[#525C57] hover:text-[#D26628] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Defaults
              </button>
            )}
            <button
              type="button"
              onClick={handleExportFile}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#163A2E] bg-white px-4 py-2 text-xs font-semibold text-[#163A2E] hover:bg-[#F1EDE4] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON/TS
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D26628] px-5 py-2 text-xs font-semibold text-white hover:bg-[#BA561D] cursor-pointer"
            >
              {savedNotice ? <Check className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
              {savedNotice ? 'Saved Live' : 'Save Changes'}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 pt-8 space-y-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#E5DFD3] pb-4">
          {[
            { id: 'impact', label: 'Annual Impact (4 Metrics)' },
            { id: 'reflections', label: 'Reflections & Stories' },
            { id: 'programmes', label: 'Programmes & Centre Photos' },
            { id: 'founders', label: 'Founders & Philosophy' },
            { id: 'general', label: 'Hero & Contact' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as EditorTab)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#163A2E] text-[#FAF8F4]'
                  : 'bg-white border border-[#E5DFD3] text-[#525C57] hover:text-[#163A2E]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Impact */}
        {activeTab === 'impact' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {draft.impact.metrics.map((m, idx) => (
              <div key={m.id} className="rounded-2xl border border-[#E5DFD3] bg-white p-6 space-y-4">
                <p className="kicker text-[10px] text-[#D26628]">Annual Metric 0{idx + 1}</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-[#525C57] block mb-1">Count Number</label>
                    <input
                      type="number"
                      value={m.numericValue}
                      onChange={(e) => {
                        const metrics = [...draft.impact.metrics];
                        metrics[idx] = { ...m, numericValue: Number(e.target.value) || 0 };
                        setDraft({ ...draft, impact: { ...draft.impact, metrics } });
                      }}
                      className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#525C57] block mb-1">Range Label (optional)</label>
                    <input
                      type="text"
                      value={m.rangeDisplay ?? ''}
                      placeholder="e.g. 2–3"
                      onChange={(e) => {
                        const metrics = [...draft.impact.metrics];
                        metrics[idx] = { ...m, rangeDisplay: e.target.value || undefined };
                        setDraft({ ...draft, impact: { ...draft.impact, metrics } });
                      }}
                      className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#525C57] block mb-1">Headline Label</label>
                  <input
                    type="text"
                    value={m.label}
                    onChange={(e) => {
                      const metrics = [...draft.impact.metrics];
                      metrics[idx] = { ...m, label: e.target.value };
                      setDraft({ ...draft, impact: { ...draft.impact, metrics } });
                    }}
                    className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#525C57] block mb-1">Supporting Description</label>
                  <textarea
                    rows={2}
                    value={m.detail}
                    onChange={(e) => {
                      const metrics = [...draft.impact.metrics];
                      metrics[idx] = { ...m, detail: e.target.value };
                      setDraft({ ...draft, impact: { ...draft.impact, metrics } });
                    }}
                    className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Reflections */}
        {activeTab === 'reflections' && (
          <div className="space-y-6">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  const newPost: ReflectionPost = {
                    id: `reflection-${Date.now()}`,
                    tag: 'Reflection',
                    date: 'New Entry',
                    title: 'New Reflection Title',
                    excerpt: 'A short one-sentence summary of this reflection.',
                    author: 'Lance Muteyo',
                    body: ['Write the full reflection paragraphs here.'],
                  };
                  setDraft({
                    ...draft,
                    reflectionsSection: {
                      ...draft.reflectionsSection,
                      posts: [newPost, ...draft.reflectionsSection.posts],
                    },
                  });
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#163A2E] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add New Reflection
              </button>
            </div>

            {draft.reflectionsSection.posts.map((post, idx) => (
              <div key={post.id} className="rounded-2xl border border-[#E5DFD3] bg-white p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="kicker text-[10px] text-[#D26628]">Reflection {idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const posts = draft.reflectionsSection.posts.filter((p) => p.id !== post.id);
                      setDraft({ ...draft, reflectionsSection: { ...draft.reflectionsSection, posts } });
                    }}
                    className="inline-flex items-center gap-1 text-xs text-[#525C57] hover:text-[#D26628] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={post.tag}
                    onChange={(e) => {
                      const posts = [...draft.reflectionsSection.posts];
                      posts[idx] = { ...post, tag: e.target.value };
                      setDraft({ ...draft, reflectionsSection: { ...draft.reflectionsSection, posts } });
                    }}
                    placeholder="Tag"
                    className="rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={post.date}
                    onChange={(e) => {
                      const posts = [...draft.reflectionsSection.posts];
                      posts[idx] = { ...post, date: e.target.value };
                      setDraft({ ...draft, reflectionsSection: { ...draft.reflectionsSection, posts } });
                    }}
                    placeholder="Date / Label"
                    className="rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={post.author}
                    onChange={(e) => {
                      const posts = [...draft.reflectionsSection.posts];
                      posts[idx] = { ...post, author: e.target.value };
                      setDraft({ ...draft, reflectionsSection: { ...draft.reflectionsSection, posts } });
                    }}
                    placeholder="Author"
                    className="rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                  />
                </div>

                <input
                  type="text"
                  value={post.title}
                  onChange={(e) => {
                    const posts = [...draft.reflectionsSection.posts];
                    posts[idx] = { ...post, title: e.target.value };
                    setDraft({ ...draft, reflectionsSection: { ...draft.reflectionsSection, posts } });
                  }}
                  placeholder="Title"
                  className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm font-medium"
                />

                <input
                  type="text"
                  value={post.excerpt}
                  onChange={(e) => {
                    const posts = [...draft.reflectionsSection.posts];
                    posts[idx] = { ...post, excerpt: e.target.value };
                    setDraft({ ...draft, reflectionsSection: { ...draft.reflectionsSection, posts } });
                  }}
                  placeholder="Short preview excerpt"
                  className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                />

                <div>
                  <label className="text-xs text-[#525C57] block mb-1">Full Paragraphs (blank line separates paragraphs)</label>
                  <textarea
                    rows={4}
                    value={post.body.join('\n\n')}
                    onChange={(e) => {
                      const posts = [...draft.reflectionsSection.posts];
                      posts[idx] = {
                        ...post,
                        body: e.target.value
                          .split(/\n\s*\n/)
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      setDraft({ ...draft, reflectionsSection: { ...draft.reflectionsSection, posts } });
                    }}
                    className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Programmes & Photos */}
        {activeTab === 'programmes' && (
          <div className="space-y-6">
            {draft.programmesAndCentre.cards.map((card, idx) => (
              <div key={card.id} className="rounded-2xl border border-[#E5DFD3] bg-white p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-4 space-y-3">
                  <img src={card.imageSrc} alt={card.imageAlt} className="aspect-[16/10] w-full rounded-xl object-cover bg-[#F1EDE4]" />
                  <p className="text-[11px] text-[#525C57]">
                    Target client file: <code className="font-mono text-[#163A2E]">{card.clientPhotoSlot}</code>
                  </p>
                  <label className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DFD3] px-3.5 py-1.5 text-xs font-semibold text-[#163A2E] hover:border-[#163A2E] cursor-pointer">
                    <Upload className="h-3.5 w-3.5 text-[#D26628]" />
                    Upload Photo Preview
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload((dataUrl) => {
                        const cards = [...draft.programmesAndCentre.cards];
                        cards[idx] = { ...card, imageSrc: dataUrl };
                        setDraft({ ...draft, programmesAndCentre: { ...draft.programmesAndCentre, cards } });
                      })}
                    />
                  </label>
                </div>

                <div className="md:col-span-8 space-y-3">
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) => {
                      const cards = [...draft.programmesAndCentre.cards];
                      cards[idx] = { ...card, title: e.target.value };
                      setDraft({ ...draft, programmesAndCentre: { ...draft.programmesAndCentre, cards } });
                    }}
                    className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm font-medium"
                  />
                  <input
                    type="text"
                    value={card.hook}
                    onChange={(e) => {
                      const cards = [...draft.programmesAndCentre.cards];
                      cards[idx] = { ...card, hook: e.target.value };
                      setDraft({ ...draft, programmesAndCentre: { ...draft.programmesAndCentre, cards } });
                    }}
                    className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                  />
                  <textarea
                    rows={3}
                    value={card.description}
                    onChange={(e) => {
                      const cards = [...draft.programmesAndCentre.cards];
                      cards[idx] = { ...card, description: e.target.value };
                      setDraft({ ...draft, programmesAndCentre: { ...draft.programmesAndCentre, cards } });
                    }}
                    className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={card.imageSrc}
                    onChange={(e) => {
                      const cards = [...draft.programmesAndCentre.cards];
                      cards[idx] = { ...card, imageSrc: e.target.value };
                      setDraft({ ...draft, programmesAndCentre: { ...draft.programmesAndCentre, cards } });
                    }}
                    placeholder="/images/..."
                    className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-xs font-mono text-[#525C57]"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Founders & Philosophy */}
        {activeTab === 'founders' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#E5DFD3] bg-white p-6 space-y-3">
              <p className="kicker text-[10px] text-[#D26628]">Core Philosophy & John 10:10 Statement</p>
              <textarea
                rows={4}
                value={draft.philosophy.coreStatement}
                onChange={(e) =>
                  setDraft({ ...draft, philosophy: { ...draft.philosophy, coreStatement: e.target.value } })
                }
                className="w-full rounded-xl border border-[#E5DFD3] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {draft.foundersSection.founders.map((f, idx) => (
                <div key={f.id} className="rounded-2xl border border-[#E5DFD3] bg-white p-6 space-y-3">
                  <div className="flex items-center gap-4">
                    <img src={f.imageSrc} alt={f.imageAlt} className="h-16 w-16 rounded-xl object-cover object-top" />
                    <div>
                      <p className="font-editorial text-xl text-[#163A2E]">{f.name}</p>
                      <p className="text-xs text-[#D26628]">{f.title}</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-[#525C57]">
                    Target client file: <code className="font-mono text-[#163A2E]">{f.clientPhotoSlot}</code>
                  </p>
                  <label className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DFD3] px-3 py-1 text-xs font-semibold text-[#163A2E] cursor-pointer">
                    <Upload className="h-3.5 w-3.5 text-[#D26628]" />
                    Swap Portrait Photo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload((dataUrl) => {
                        const founders = [...draft.foundersSection.founders];
                        founders[idx] = { ...f, imageSrc: dataUrl };
                        setDraft({ ...draft, foundersSection: { ...draft.foundersSection, founders } });
                      })}
                    />
                  </label>
                  <textarea
                    rows={4}
                    value={f.bioThreeLines}
                    onChange={(e) => {
                      const founders = [...draft.foundersSection.founders];
                      founders[idx] = { ...f, bioThreeLines: e.target.value };
                      setDraft({ ...draft, foundersSection: { ...draft.foundersSection, founders } });
                    }}
                    className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Hero & Contact */}
        {activeTab === 'general' && (
          <div className="rounded-2xl border border-[#E5DFD3] bg-white p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-[#525C57] block mb-1">Hero Location Eyebrow</label>
                <input
                  type="text"
                  value={draft.hero.eyebrow}
                  onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, eyebrow: e.target.value } })}
                  className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#525C57] block mb-1">Established Year</label>
                <input
                  type="text"
                  value={draft.meta.establishedYear}
                  onChange={(e) => setDraft({ ...draft, meta: { ...draft.meta, establishedYear: e.target.value } })}
                  className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#525C57] block mb-1">Contact Email</label>
                <input
                  type="email"
                  value={draft.meta.email}
                  onChange={(e) => setDraft({ ...draft, meta: { ...draft.meta, email: e.target.value } })}
                  className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#525C57] block mb-1">WhatsApp URL</label>
                <input
                  type="url"
                  value={draft.meta.whatsappUrl}
                  onChange={(e) => setDraft({ ...draft, meta: { ...draft.meta, whatsappUrl: e.target.value } })}
                  className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-[#525C57] block mb-1">Hero Subheadline</label>
              <textarea
                rows={2}
                value={draft.hero.subheadline}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, subheadline: e.target.value } })}
                className="w-full rounded-xl border border-[#E5DFD3] px-3 py-2 text-sm"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
