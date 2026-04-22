'use client';

import { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, ChevronDown, ChevronRight, Loader2, ArrowRight, Check, Tag, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import YojnaSaathi from "@/components/YojnaSaathi";
import { motion } from "framer-motion";

const CATEGORY_DEFS = [
  { key: "agri", name: "Agriculture, Rural & Environment" },
  { key: "bfsi", name: "Banking, Financial Services & Insurance" },
  { key: "business", name: "Business & Entrepreneurship" },
  { key: "education", name: "Education & Learning" },
  { key: "health", name: "Health & Wellness" },
  { key: "housing", name: "Housing & Shelter" },
  { key: "safety", name: "Public Safety, Law & Justice" },
  { key: "science", name: "Science, IT & Communications" },
  { key: "skills", name: "Skills & Employment" },
  { key: "social", name: "Social Welfare & Empowerment" },
  { key: "culture", name: "Sports & Culture" },
  { key: "transport", name: "Transport & Infrastructure" },
  { key: "tourism", name: "Travel & Tourism" },
  { key: "utility", name: "Utility & Sanitation" },
  { key: "women", name: "Women & Child" },
];

const parseJsonField = (field) => {
  if (!field) return [];
  if (Array.isArray(field)) return field;
  if (typeof field === 'string') {
    try { return JSON.parse(field); } catch (e) {
      const m = []; const p = /'([^']*(?:''[^']*)*)'/g; let x;
      while ((x = p.exec(field)) !== null) m.push(x[1].replace(/''/g, "'"));
      return m.length > 0 ? m : [field];
    }
  }
  return [field];
};

export default function SchemesPage() {
  const router = useRouter();
  const [lang, setLang] = useState("en");

  const t = useMemo(() => ({
    en: { searchPlaceholder: "Search schemes by name, keyword…", found: "Found", schemesLabel: "schemes", matchingFilters: "matching your filters", reset: "Reset", filterBy: "Filter By", schemeCategory: "Category", level: "Level", benefitType: "Benefit Type", state: "State", central: "Central", cash: "Cash", composite: "Composite", other: "Other", source: "Ministry", view: "View details", sort: "Sort by", relevance: "Relevance", newest: "Newest", oldest: "Oldest" },
    hi: { searchPlaceholder: "योजनाएँ खोजें…", found: "मिले", schemesLabel: "योजनाएँ", matchingFilters: "आपके फ़िल्टर से", reset: "रीसेट", filterBy: "फ़िल्टर", schemeCategory: "श्रेणी", level: "स्तर", benefitType: "लाभ प्रकार", state: "राज्य", central: "केंद्र", cash: "नकद", composite: "समग्र", other: "अन्य", source: "मंत्रालय", view: "विस्तार", sort: "क्रम", relevance: "प्रासंगिक", newest: "नवीनतम", oldest: "पुराने" },
  })[lang], [lang]);

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selCategory, setSelCategory] = useState("");
  const [selLevel, setSelLevel] = useState("");
  const [selBenefit, setSelBenefit] = useState("");
  const [sort, setSort] = useState("relevance");
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 0 });
  const [openSection, setOpenSection] = useState({ category: true, level: false, benefit: false });

  // Debounce search
  useEffect(() => { const t = setTimeout(() => setDebouncedQuery(query), 400); return () => clearTimeout(t); }, [query]);

  const loadSchemes = async () => {
    try {
      setLoading(true); setError(null);
      const p = new URLSearchParams({ page: '1', limit: '20' });
      if (debouncedQuery.trim()) p.set('search', debouncedQuery.trim());
      if (selCategory) { const cat = CATEGORY_DEFS.find(c => c.key === selCategory); if (cat) p.set('category', cat.name); }
      if (selLevel) p.set('level', selLevel);
      if (selBenefit) p.set('benefitType', selBenefit);
      const r = await fetch(`/api/schemes?${p}`);
      if (!r.ok) throw new Error(`Error ${r.status}`);
      const d = await r.json();
      setSchemes(d.data.map(s => ({
        id: s.id,
        title: s["Scheme Title"] || 'Untitled',
        ministry: s["Department/State"] || '',
        desc: s.Details ? (s.Details.length > 160 ? s.Details.substring(0, 160) + '…' : s.Details) : '',
        category: s["Scheme Category"] || '',
        level: s.Level || '',
        benefitType: s["Benefit Type"] || '',
        tags: parseJsonField(s.Tags).slice(0, 3),
      })));
      setPagination({ total: d.total, page: d.page, totalPages: d.totalPages });
    } catch (e) { setError(e.message); } finally { setLoading(false); }
  };

  useEffect(() => { loadSchemes(); }, [debouncedQuery, selCategory, selLevel, selBenefit]);

  const resetFilters = () => { setSelCategory(""); setSelLevel(""); setSelBenefit(""); setQuery(""); };
  const anyFilters = debouncedQuery || selCategory || selLevel || selBenefit;

  const Section = ({ title, isOpen, onToggle, children }) => (
    <div className="rounded-xl border bg-white/60 overflow-hidden" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
      <button className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50/60 transition-colors" onClick={onToggle}>
        {title}
        {isOpen ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
      </button>
      {isOpen && <div className="px-3 pb-3 pt-1">{children}</div>}
    </div>
  );

  const Radio = ({ checked, label, onChange, count }) => (
    <label className="flex items-center justify-between px-2 py-2 rounded-lg hover:bg-blue-50/40 cursor-pointer transition-colors text-sm">
      <span className="flex items-center gap-2.5">
        <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${checked ? "border-[#0271BC] bg-[#0271BC]" : "border-gray-300"}`}>
          {checked && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
        </span>
        <span className={checked ? "text-[#0271BC] font-medium" : "text-gray-600"}>{label}</span>
      </span>
      {typeof count === 'number' && <span className="text-xs text-gray-400">{count}</span>}
      <input type="radio" className="hidden" checked={checked} onChange={onChange} />
    </label>
  );

  const filterPanel = (
    <div className="space-y-3">
      {anyFilters && (
        <button onClick={() => { resetFilters(); setShowFilters(false); }} className="text-sm text-[#0271BC] font-medium hover:underline">{t.reset}</button>
      )}
      <Section title={t.schemeCategory} isOpen={openSection.category} onToggle={() => setOpenSection(p => ({ ...p, category: !p.category }))}>
        <div className="max-h-56 overflow-y-auto space-y-0.5 pr-1">
          {CATEGORY_DEFS.map(c => (
            <Radio key={c.key} label={c.name} checked={selCategory === c.key}
              onChange={() => setSelCategory(selCategory === c.key ? "" : c.key)} />
          ))}
        </div>
      </Section>
      <Section title={t.level} isOpen={openSection.level} onToggle={() => setOpenSection(p => ({ ...p, level: !p.level }))}>
        {["State", "Central"].map(v => (
          <Radio key={v} label={v === "State" ? t.state : t.central} checked={selLevel === v.toLowerCase()}
            onChange={() => setSelLevel(selLevel === v.toLowerCase() ? "" : v.toLowerCase())} />
        ))}
      </Section>
      <Section title={t.benefitType} isOpen={openSection.benefit} onToggle={() => setOpenSection(p => ({ ...p, benefit: !p.benefit }))}>
        {[{ v: "cash", l: t.cash }, { v: "composite", l: t.composite }, { v: "other", l: t.other }].map(o => (
          <Radio key={o.v} label={o.l} checked={selBenefit === o.v}
            onChange={() => setSelBenefit(selBenefit === o.v ? "" : o.v)} />
        ))}
      </Section>
    </div>
  );

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar lang={lang} setLang={setLang} />

      {/* ── Search Bar ── */}
      <div className="border-b bg-white/60" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
        <div className="container-app py-4">
          <div className="flex items-center gap-3">
            <div className="flex-1 flex items-center gap-3 bg-white border rounded-xl px-4 py-2.5" style={{ borderColor: "rgba(0,0,0,0.1)" }}>
              <Search className="w-5 h-5 text-gray-400 shrink-0" />
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder={t.searchPlaceholder}
                className="w-full bg-transparent outline-none text-sm placeholder:text-gray-400" />
              {query && <button onClick={() => setQuery("")} className="p-1 hover:bg-gray-100 rounded-full"><X className="w-4 h-4 text-gray-400" /></button>}
            </div>
            <button onClick={() => setShowFilters(true)}
              className="lg:hidden shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium text-sm transition-colors hover:bg-gray-50"
              style={{ borderColor: "rgba(0,0,0,0.1)" }}>
              <SlidersHorizontal className="w-4 h-4" />Filters
              {anyFilters && <span className="w-5 h-5 flex items-center justify-center rounded-full bg-[#0271BC] text-white text-xs">!</span>}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Filter Overlay ── */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setShowFilters(false)} />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm bg-[hsl(var(--bg))] shadow-xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
              <h2 className="font-bold">{t.filterBy}</h2>
              <button onClick={() => setShowFilters(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4">{filterPanel}</div>
          </div>
        </div>
      )}

      {/* ── Layout ── */}
      <main className="container-app py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 space-y-3 sticky top-[calc(var(--nav-h)+16px)] self-start max-h-[calc(100vh-var(--nav-h)-32px)] overflow-y-auto">
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-bold text-sm">{t.filterBy}</h2>
            {anyFilters && <button onClick={resetFilters} className="text-xs text-[#0271BC] font-medium hover:underline">{t.reset}</button>}
          </div>
          {filterPanel}
        </aside>

        {/* Results */}
        <section className="lg:col-span-9 space-y-4">
          {/* Results header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-sm text-gray-500">
              <span className="font-bold text-gray-900">{t.found} {pagination.total}</span> {t.schemesLabel}
              {anyFilters && <span className="text-gray-400"> · {t.matchingFilters}</span>}
            </p>
            <select value={sort} onChange={e => setSort(e.target.value)}
              className="text-sm border rounded-lg px-3 py-2 bg-white outline-none w-full sm:w-auto" style={{ borderColor: "rgba(0,0,0,0.1)" }}>
              <option value="relevance">{t.sort}: {t.relevance}</option>
              <option value="newest">{t.sort}: {t.newest}</option>
              <option value="oldest">{t.sort}: {t.oldest}</option>
            </select>
          </div>

          {/* Cards */}
          <div className="space-y-3" id="scheme-results">
            {loading && (
              <div className="flex items-center justify-center py-16 text-gray-500 gap-3">
                <Loader2 className="w-5 h-5 animate-spin text-[#0271BC]" /><span className="text-sm font-medium">Loading schemes…</span>
              </div>
            )}
            {error && (
              <div className="rounded-2xl bg-red-50 border border-red-100 p-6 text-center">
                <p className="text-red-600 font-medium text-sm">{error}</p>
                <button onClick={loadSchemes} className="mt-2 text-sm text-red-700 hover:underline font-medium">Try again</button>
              </div>
            )}
            {!loading && !error && schemes.map((s, i) => (
              <motion.article key={s.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                className="rounded-2xl bg-white/80 border p-5 card-hover" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold text-gray-900 leading-snug">{s.title}</h3>
                    <p className="text-xs text-gray-400 mt-1 font-medium">{s.ministry}</p>
                  </div>
                  <button onClick={() => router.push(`/schemes/${s.id}`)}
                    className="btn-primary shrink-0 !py-2 !px-5 !text-sm">
                    {t.view}<ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                {s.desc && <p className="mt-3 text-sm text-gray-500 leading-relaxed">{s.desc}</p>}
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {s.tags.map(tag => <span key={tag} className="pill !text-[11px] !py-0.5"><Tag className="w-3 h-3" />{tag}</span>)}
                  <span className="pill !text-[11px] !py-0.5 !bg-gray-50 !text-gray-500 !border-gray-200">{s.level || "Central"}</span>
                  <span className="pill !text-[11px] !py-0.5 !bg-gray-50 !text-gray-500 !border-gray-200">{s.benefitType || "Other"}</span>
                </div>
              </motion.article>
            ))}
            {!loading && !error && schemes.length === 0 && (
              <div className="py-16 text-center text-gray-400">
                <p className="font-medium">No schemes found.</p>
                <button onClick={resetFilters} className="mt-2 text-sm text-[#0271BC] hover:underline font-medium">Clear filters</button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer lang={lang} />
      <YojnaSaathi />
    </div>
  );
}
