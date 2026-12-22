import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Plus, X } from 'lucide-react';
import { useSiteContent } from '../data/contentStore';
import type { ReflectionPost } from '../data/siteContent';

export function ReflectionsSection() {
  const { content } = useSiteContent();
  const [selectedPost, setSelectedPost] = useState<ReflectionPost | null>(null);

  useEffect(() => {
    if (!selectedPost) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedPost]);

  return (
    <section id="reflections" className="py-18 sm:py-24 bg-[#F1EDE4]/70 border-y border-[#E5DFD3]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 space-y-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="kicker text-[#D26628]">{content.reflectionsSection.kicker}</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#163A2E] leading-[1.1]">
              {content.reflectionsSection.heading}
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-[15px] text-[#525C57] leading-[1.68] max-w-[46ch]">
            {content.reflectionsSection.subtitle}
          </p>
        </div>

        {/* 3-Card Glassmorphic Expandable Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.reflectionsSection.posts.map((post) => (
            <motion.article
              key={post.id}
              layoutId={`reflection-card-${post.id}`}
              onClick={() => setSelectedPost(post)}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="group cursor-pointer rounded-2xl border border-white/60 bg-[#FAF8F4]/80 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_12px_32px_-20px_rgba(22,58,46,0.16)] hover:bg-white/95 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="kicker text-[10px] text-[#D26628]">{post.tag}</span>
                  <span className="text-[11px] text-[#525C57]">{post.date}</span>
                </div>
                <h3 className="font-editorial text-2xl text-[#163A2E] leading-snug group-hover:text-[#D26628] transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-[#525C57] leading-[1.65]">{post.excerpt}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#E5DFD3]/80">
                <span className="text-xs font-medium text-[#163A2E]/80">By {post.author}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DFD3] bg-white/75 px-3 py-1.5 text-[11px] font-semibold text-[#163A2E] backdrop-blur-xs group-hover:border-[#D26628] group-hover:text-[#D26628] transition-colors">
                  Read More <Plus className="h-3 w-3" strokeWidth={2} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Expanded Glassmorphic Reflection Overlay */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSelectedPost(null)}
              className="fixed inset-0 bg-black/35 backdrop-blur-sm"
            />

            <motion.div
              layoutId={`reflection-card-${selectedPost.id}`}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-2xl max-h-[86vh] overflow-y-auto rounded-3xl border border-white/40 bg-[#FAF8F4]/90 backdrop-blur-xl p-7 sm:p-10 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E5DFD3] pb-5">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-[#D26628]">
                    <BookOpen className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span className="kicker text-[10px]">
                      {selectedPost.tag} • {selectedPost.date}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#163A2E] leading-tight">
                    {selectedPost.title}
                  </h3>
                  <p className="text-xs text-[#525C57]">Written by {selectedPost.author}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  aria-label="Close reflection"
                  className="shrink-0 rounded-full border border-[#E5DFD3] bg-white/80 p-2 text-[#163A2E] hover:border-[#163A2E] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>

              <div className="pt-6 space-y-4 text-base text-[#1A1D1B] leading-[1.78]">
                {selectedPost.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
