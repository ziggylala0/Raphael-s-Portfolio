import { useState, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, MessageCircle, Sparkles, Search, Layers } from 'lucide-react';
import { faqItems } from '../data';
import { FAQItem } from '../types';

type CategoryFilter = 'All' | 'General' | 'Process' | 'Deliverables' | 'Pricing';

export default function FAQ() {
  const [openIds, setOpenIds] = useState<string[]>(['services', 'workflow']);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleItem = (id: string) => {
    setOpenIds(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  const handleExpandAll = () => {
    setOpenIds(filteredItems.map(item => item.id));
  };

  const handleCollapseAll = () => {
    setOpenIds([]);
  };

  const categories: CategoryFilter[] = ['All', 'General', 'Process', 'Deliverables', 'Pricing'];

  const filteredItems = faqItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = searchQuery.trim() === '' || 
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="faq" className="py-24 md:py-32 bg-white dark:bg-[#050505] relative overflow-hidden transition-colors duration-300">
      {/* Subtle ambient background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#27CCE0]/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#27CCE0]/5 rounded-full blur-[140px] pointer-events-none translate-x-1/3" />

      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        {/* Section Header */}
        <div className="text-center md:text-left md:flex md:items-end md:justify-between mb-12 md:mb-16 gap-8">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-[#0E7490] dark:text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4 font-semibold"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Clarity Before We Start</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-6xl font-bold tracking-tighter text-black dark:text-white"
            >
              COMMON <span className="text-zinc-500 dark:text-zinc-600">QUESTIONS</span>
            </motion.h2>
          </div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 md:mt-0 text-sm md:text-base text-zinc-700 dark:text-zinc-300 max-w-md font-normal dark:font-light leading-relaxed"
          >
            Clear answers on turnaround, creative strategy, deliverables, and how we take your brand from brief to high-converting launch.
          </motion.p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-10 pb-8 border-b border-black/10 dark:border-white/5">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map(cat => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#27CCE0] text-black shadow-md font-bold'
                      : 'bg-zinc-100 dark:bg-zinc-900/60 text-zinc-700 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-black/10 dark:border-white/5'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Quick Actions & Search */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 md:w-56">
              <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search questions..."
                className="w-full bg-zinc-100 dark:bg-zinc-900/50 border border-black/10 dark:border-white/5 rounded-full pl-9 pr-4 py-2 text-xs text-black dark:text-white placeholder:text-zinc-500 dark:placeholder:text-zinc-600 focus:outline-none focus:border-[#0891B2] dark:focus:border-[#27CCE0]/60 transition-colors"
              />
            </div>
            
            <div className="hidden sm:flex items-center gap-2 text-[10px] uppercase tracking-wider font-medium">
              <button
                onClick={handleExpandAll}
                className="text-zinc-600 dark:text-zinc-400 hover:text-[#0E7490] dark:hover:text-[#27CCE0] transition-colors py-1 px-2 cursor-pointer"
                title="Expand all questions"
              >
                Expand All
              </button>
              <span className="text-zinc-300 dark:text-zinc-700">|</span>
              <button
                onClick={handleCollapseAll}
                className="text-zinc-600 dark:text-zinc-400 hover:text-[#0E7490] dark:hover:text-[#27CCE0] transition-colors py-1 px-2 cursor-pointer"
                title="Collapse all questions"
              >
                Collapse All
              </button>
            </div>
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredItems.length === 0 ? (
            <div className="text-center py-16 bg-zinc-50 dark:bg-zinc-900/20 rounded-3xl border border-dashed border-black/10 dark:border-white/10">
              <HelpCircle className="w-10 h-10 text-zinc-400 dark:text-zinc-600 mx-auto mb-3" />
              <p className="text-base text-zinc-600 dark:text-zinc-400 font-medium">No matching questions found</p>
              <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">Try searching with a different keyword or view all categories.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="mt-4 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-black dark:bg-white text-white dark:text-black hover:bg-[#27CCE0] dark:hover:bg-[#27CCE0] dark:hover:text-black transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredItems.map((item, index) => {
              const isOpen = openIds.includes(item.id);
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className={`rounded-2xl transition-all duration-300 border overflow-hidden ${
                    isOpen 
                      ? 'bg-zinc-50 dark:bg-zinc-900/50 border-[#0891B2]/40 dark:border-[#27CCE0]/40 shadow-sm' 
                      : 'bg-zinc-100/70 dark:bg-zinc-900/20 border-black/10 dark:border-white/5 hover:border-[#0891B2]/40 dark:hover:border-[#27CCE0]/30 hover:bg-zinc-100 dark:hover:bg-zinc-900/40'
                  }`}
                >
                  <button
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full text-left px-6 py-5 md:py-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#27CCE0] rounded-2xl"
                  >
                    <div className="flex items-center gap-4 md:gap-5 flex-1 min-w-0">
                      <span className={`text-xs font-mono font-bold transition-colors ${
                        isOpen ? 'text-[#0E7490] dark:text-[#27CCE0]' : 'text-zinc-500 dark:text-zinc-600'
                      }`}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      
                      <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3 flex-1 min-w-0">
                        <span className={`text-base md:text-lg font-semibold tracking-tight transition-colors ${
                          isOpen ? 'text-[#0E7490] dark:text-[#27CCE0]' : 'text-black dark:text-white'
                        }`}>
                          {item.question}
                        </span>
                        {item.category && (
                          <span className="hidden md:inline-block text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-black/5 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 font-semibold">
                            {item.category}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen 
                        ? 'bg-[#27CCE0] text-black rotate-180' 
                        : 'bg-black/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                    }`}>
                      <ChevronDown className="w-4 h-4 transition-transform" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ 
                          height: 'auto', 
                          opacity: 1,
                          transition: {
                            height: { duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] },
                            opacity: { duration: 0.25, delay: 0.05 }
                          }
                        }}
                        exit={{ 
                          height: 0, 
                          opacity: 0,
                          transition: {
                            height: { duration: 0.25, ease: [0.04, 0.62, 0.23, 0.98] },
                            opacity: { duration: 0.15 }
                          }
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pt-4 pb-6 text-sm md:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal dark:font-light border-t border-black/10 dark:border-white/5 md:pl-[4.25rem] md:pr-8">
                          <p className="whitespace-pre-line">{item.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Still have questions CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 p-8 md:p-10 rounded-3xl bg-zinc-100 dark:bg-zinc-900/30 border border-black/10 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0891B2]/10 dark:bg-[#27CCE0]/10 text-[#0E7490] dark:text-[#27CCE0] flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-black dark:text-white">Ready to turn attention into results?</h3>
              <p className="text-xs md:text-sm text-zinc-700 dark:text-zinc-300 font-normal dark:font-light mt-1">
                Message me directly on WhatsApp for fast quotes, availability, and tailored creative direction.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href="https://wa.link/d7zv3u"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest bg-[#27CCE0] text-black hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="#contact"
              className="flex-1 md:flex-initial inline-flex items-center justify-center px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-[#27CCE0] hover:text-[#27CCE0] transition-colors"
            >
              Send Message
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
