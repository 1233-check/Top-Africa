import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { DEFAULT_SITE_CONTENT, type SiteContent } from './siteContent';

const STORAGE_KEY = 'top_africa_v1_1_site_content';

interface ContentContextValue {
  content: SiteContent;
  updateContent: (next: SiteContent) => void;
  resetContent: () => void;
  hasCustomEdits: boolean;
}

const ContentContext = createContext<ContentContextValue | null>(null);

function loadStoredContent(): SiteContent {
  if (typeof window === 'undefined') return DEFAULT_SITE_CONTENT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONTENT;
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    return {
      ...DEFAULT_SITE_CONTENT,
      ...parsed,
      meta: { ...DEFAULT_SITE_CONTENT.meta, ...parsed.meta },
      hero: { ...DEFAULT_SITE_CONTENT.hero, ...parsed.hero },
      reflectionsSection: { ...DEFAULT_SITE_CONTENT.reflectionsSection, ...parsed.reflectionsSection },
      philosophy: { ...DEFAULT_SITE_CONTENT.philosophy, ...parsed.philosophy },
      impact: { ...DEFAULT_SITE_CONTENT.impact, ...parsed.impact },
      programmesAndCentre: { ...DEFAULT_SITE_CONTENT.programmesAndCentre, ...parsed.programmesAndCentre },
      foundersSection: { ...DEFAULT_SITE_CONTENT.foundersSection, ...parsed.foundersSection },
      donate: { ...DEFAULT_SITE_CONTENT.donate, ...parsed.donate },
      footer: { ...DEFAULT_SITE_CONTENT.footer, ...parsed.footer },
    };
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(loadStoredContent);
  const [hasCustomEdits, setHasCustomEdits] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return Boolean(window.localStorage.getItem(STORAGE_KEY));
  });

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setContent(loadStoredContent());
        setHasCustomEdits(Boolean(e.newValue));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const updateContent = (next: SiteContent) => {
    setContent(next);
    setHasCustomEdits(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const resetContent = () => {
    setContent(DEFAULT_SITE_CONTENT);
    setHasCustomEdits(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <ContentContext.Provider value={{ content, updateContent, resetContent, hasCustomEdits }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useSiteContent must be used inside ContentProvider');
  return ctx;
}
