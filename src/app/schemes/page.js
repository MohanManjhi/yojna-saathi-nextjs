'use client';

import { useMemo, useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search, Filter, Check, Tag, HelpCircle, ArrowUpRight,
  Languages, SlidersHorizontal, ChevronDown, ChevronRight, Loader2,
} from "lucide-react";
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

const mapCategoryToKey = (categoryName) => {
  const entry = CATEGORY_DEFS.find(c => c.name === categoryName);
  return entry ? entry.key : 'social';
};

const parseJsonField = (field) => {
  if (!field) return [];
  if (Array.isArray(field)) return field;
  if (typeof field === 'string') {
    try { return JSON.parse(field); } catch (e) {
      const matches = [];
      const pattern = /'([^']*(?:''[^']*)*)'/g;
      let match;
      while ((match = pattern.exec(field)) !== null) {
        matches.push(match[1].replace(/''/g, "'"));
      }
      return matches.length > 0 ? matches : [field];
    }
  }
  return [field];
};

export default function SchemesPage() {
  const router = useRouter();
  const [lang, setLang] = useState("en");

  const t = useMemo(() => {
    const copy = {
      en: {
        brand: "Yojna Saathi", searchPlaceholder: "Search schemes…",
        searchHint: 'For an exact match, put words in quotes — e.g. "Scholarship".',
        resultPrefix: "We found", resultAvailable: "available schemes",
        resultFiltered: "matching your filters", sort: "Sort",
        sortRelevance: "Relevance", sortNewest: "Newest", sortOldest: "Oldest",
        sidebarTitle: "Filter By", reset: "Reset Filters",
        schemeCategory: "Scheme Category", level: "Level",
        benefitType: "Benefit Type", state: "State", central: "Central",
        cash: "Cash", composite: "Composite", other: "Other",
        chatbot: "Chat with Saathi", source: "Ministry / Department",
        viewMore: "View details", search: "Search",
      },
      hi: {
        brand: "योजना साथी", searchPlaceholder: "योजनाएँ खोजें…",
        searchHint: 'सटीक परिणाम हेतु शब्दों को उद्धरण में लिखें — जैसे "स्कॉलरशिप".',
        resultPrefix: "हमें मिले", resultAvailable: "उपलब्ध योजनाएँ",
        resultFiltered: "आपके फ़िल्टर से मेल", sort: "क्रम",
        sortRelevance: "प्रासंगिक", sortNewest: "नवीनतम", sortOldest: "सबसे पुराने",
        sidebarTitle: "फ़िल्टर", reset: "रीसेट", schemeCategory: "योजना श्रेणी",
        level: "स्तर", benefitType: "लाभ का प्रकार", state: "राज्य",
        central: "केंद्र", cash: "नकद", composite: "समग्र", other: "अन्य",
        chatbot: "साथी से चैट करें", source: "मंत्रालय / विभाग",
        viewMore: "विस्तार देखें", search: "खोजें",
      },
    };
    return copy[lang];
  }, [lang]);

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categoryCounts, setCategoryCounts] = useState({});
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState({ category: false, level: false, benefit: false });
  const [showFilters, setShowFilters] = useState(false);
  const [selCategories, setSelCategories] = useState(new Set());
  const [selLevels, setSelLevels] = useState(new Set());
  const [selBenefitTypes, setSelBenefitTypes] = useState(new Set());
  const [sort, setSort] = useState("relevance");
  const [pagination, setPagination] = useState({ page: 1, total: 0, totalPages: 0, results: 0 });

  const transformSchemeData = (apiScheme) => {
    const tags = parseJsonField(apiScheme.Tags);
    const desc = apiScheme.Details ? (apiScheme.Details.length > 150 ? apiScheme.Details.substring(0, 150) + '...' : apiScheme.Details) : '';
    return {
      id: apiScheme.id,
      title: apiScheme["Scheme Title"] || 'Untitled Scheme',
      ministry: apiScheme["Department/State"] || 'Unknown Department',
      description: desc,
      category: mapCategoryToKey(apiScheme["Scheme Category"]),
      level: apiScheme.Level?.toLowerCase() || 'central',
      benefitType: apiScheme["Benefit Type"]?.toLowerCase() || 'other',
      tags: tags.slice(0, 3),
    };
  };

  const loadSchemes = async () => {
    try {
      setLoading(true); setError(null);
      const filters = {};
      if (query.trim()) filters.search = query.trim();
      if (selCategories.size > 0) {
        const catKey = Array.from(selCategories)[0];
        const catName = CATEGORY_DEFS.find(c => c.key === catKey)?.name;
        if (catName) filters.category = catName;
      }
      if (selLevels.size > 0) filters.level = Array.from(selLevels)[0];
      if (selBenefitTypes.size > 0) filters.benefitType = Array.from(selBenefitTypes)[0];

      const params = new URLSearchParams({ page: '1', limit: '20', ...filters });
      const url = filters.search ? `/api/schemes?${params}` : `/api/schemes?${params}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      setSchemes(data.data.map(transformSchemeData));
      setPagination({ page: data.page, total: data.total, totalPages: data.totalPages, results: data.results });
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  };

  const fetchCategoryCounts = async () => {
    try {
      const res = await fetch('/api/schemes/summary');
      if (res.ok) {
        const data = await res.json();
        if (data.categoryCounts) {
          const counts = {};
          data.categoryCounts.forEach(item => { counts[item.category] = parseInt(item.count); });
          setCategoryCounts(counts);
        }
      }
    } catch (err) {}
  };

  useEffect(() => { loadSchemes(); fetchCategoryCounts(); }, []);
  useEffect(() => { loadSchemes(); }, [selCategories, selLevels, selBenefitTypes, query]);

  const resetFilters = () => {
    setSelCategories(new Set()); setSelLevels(new Set());
    setSelBenefitTypes(new Set()); setQuery(""); setSort("relevance");
  };

  const toggleSet = (set, value) => {
    const next = new Set(set);
    if (next.has(value)) next.delete(value); else next.add(value);
    return next;
  };

  const anyFiltersApplied = query.trim().length > 0 || selCategories.size > 0 || selLevels.size > 0 || selBenefitTypes.size > 0;

  const Section = ({ title, isOpen, onToggle, children }) => (
    <div className="border border-gray-100 rounded-xl bg-white/80 overflow-hidden">
      <button className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors" onClick={onToggle}>
        <span className="font-medium text-sm">{title}</span>
        {isOpen ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
      </button>
      {isOpen && <div className="px-3 pb-3">{children}</div>}
    </div>
  );

  const CheckboxRow = ({ checked, onChange, label, count }) => (
    <label className="flex items-center justify-between gap-3 px-2 py-2 rounded-lg hover:bg-blue-50/50 cursor-pointer transition-colors">
      <div className="flex items-center gap-3">
        <span className={`w-5 h-5 inline-flex items-center justify-center rounded border-2 transition-all ${
          checked ? "bg-gradient-to-r from-[#0271BC] to-[#1E90FF] border-[#0271BC] text-white" : "bg-white border-gray-300"
        }`}>
          {checked ? <Check className="w-3.5 h-3.5" /> : null}
        </span>
        <span className="text-sm">{label}</span>
      </div>
      {typeof count === "number" && <span className="text-xs text-gray-400 font-medium">{count}</span>}
      <input type="checkbox" className="hidden" checked={checked} onChange={onChange} />
    </label>
  );

  const PrettyTag = ({ children }) => (
    <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-blue-50 text-[#0271BC] border border-blue-100 font-medium">
      <Tag className="w-3 h-3" />{children}
    </span>
  );

  const filterContent = (
    <div className="space-y-4">
      <button className="text-sm text-[#0271BC] hover:underline font-medium" onClick={() => { resetFilters(); setShowFilters(false); }}>
        {t.reset}
      </button>
      <Section title={t.schemeCategory} isOpen={open.category} onToggle={() => setOpen(o => ({ ...o, category: !o.category }))}>
        <div className="max-h-64 overflow-auto pr-1">
          {CATEGORY_DEFS.map(c => (
            <CheckboxRow key={c.key} label={c.name} count={categoryCounts[c.name] || 0}
              checked={selCategories.has(c.key)} onChange={() => setSelCategories(s => toggleSet(s, c.key))} />
          ))}
        </div>
      </Section>
      <Section title={t.level} isOpen={open.level} onToggle={() => setOpen(o => ({ ...o, level: !o.level }))}>
        {[{ key: "state", label: t.state }, { key: "central", label: t.central }].map(opt => (
          <CheckboxRow key={opt.key} label={opt.label} checked={selLevels.has(opt.key)}
            onChange={() => setSelLevels(s => toggleSet(s, opt.key))} />
        ))}
      </Section>
      <Section title={t.benefitType} isOpen={open.benefit} onToggle={() => setOpen(o => ({ ...o, benefit: !o.benefit }))}>
        {[{ key: "cash", label: t.cash }, { key: "composite", label: t.composite }, { key: "other", label: t.other }].map(opt => (
          <CheckboxRow key={opt.key} label={opt.label} checked={selBenefitTypes.has(opt.key)}
            onChange={() => setSelBenefitTypes(s => toggleSet(s, opt.key))} />
        ))}
      </Section>
      <div className="rounded-2xl p-4 bg-gradient-to-br from-[#0271BC] to-[#00BFFF] text-white space-y-2 shadow-lg">
        <div className="flex items-center gap-2">
          <Languages className="w-5 h-5" />
          <h3 className="font-semibold">Multilingual Assistant</h3>
        </div>
        <p className="text-sm opacity-90">Get guidance in your regional language.</p>
        <button onClick={() => { setShowFilters(false); router.push('/chat'); }}
          className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0271BC] px-4 py-2 font-medium btn-press">
          <HelpCircle className="w-4 h-4" />{t.chatbot}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen mesh-bg text-gray-900">
      <Navbar lang={lang} setLang={setLang} />

      {/* Mobile Filter Button */}
      <div className="lg:hidden sticky top-0 z-30 glass border-b px-4 py-2">
        <button onClick={() => setShowFilters(true)}
          className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white px-4 py-2 font-medium">
          <SlidersHorizontal className="w-4 h-4" /><span>{t.sidebarTitle}</span>
          {anyFiltersApplied && <span className="flex items-center justify-center w-5 h-5 text-xs bg-white text-[#0271BC] rounded-full font-bold">
            {selCategories.size + selLevels.size + selBenefitTypes.size}
          </span>}
        </button>
      </div>

      {/* Mobile Filter Panel */}
      <div className={`fixed inset-0 bg-black/50 z-50 transition-opacity lg:hidden ${showFilters ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className={`absolute inset-y-0 left-0 w-[85%] max-w-md bg-[#faf7f2] transform transition-transform ${showFilters ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="h-full overflow-auto">
            <div className="sticky top-0 bg-white/90 backdrop-blur-sm border-b p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#0271BC]" />
                <h2 className="font-semibold">{t.sidebarTitle}</h2>
              </div>
              <button onClick={() => setShowFilters(false)} className="p-2 hover:bg-gray-100 rounded-full">✕</button>
            </div>
            <div className="p-4">{filterContent}</div>
          </div>
        </div>
      </div>

      {/* PAGE CONTENT */}
      <main className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT SIDEBAR */}
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#0271BC]" />
              <h2 className="font-semibold">{t.sidebarTitle}</h2>
            </div>
            <button className="text-sm text-[#0271BC] hover:underline font-medium" onClick={resetFilters}>{t.reset}</button>
          </div>
          {filterContent}
        </aside>

        {/* RIGHT: RESULTS */}
        <section className="lg:col-span-8 xl:col-span-9 space-y-4">
          <p className="text-xs text-gray-500">{t.searchHint}</p>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div className="text-sm">
              <span className="font-semibold">{t.resultPrefix} {pagination.total || schemes.length}</span>{' '}
              {anyFiltersApplied ? t.resultFiltered : t.resultAvailable}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">{t.sort}:</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}
                className="text-sm border rounded-lg px-3 py-1.5 bg-white focus:ring-2 focus:ring-[#0271BC]/20 focus:border-[#0271BC] outline-none">
                <option value="relevance">{t.sortRelevance}</option>
                <option value="newest">{t.sortNewest}</option>
                <option value="oldest">{t.sortOldest}</option>
              </select>
            </div>
          </div>

          {/* Scheme Cards */}
          <div className="space-y-3" id="scheme-results">
            {loading && (
              <div className="rounded-2xl bg-white/80 p-8 border text-center text-gray-600">
                <div className="flex items-center justify-center gap-3">
                  <Loader2 className="w-6 h-6 animate-spin text-[#0271BC]" />
                  <span className="font-medium">Loading schemes...</span>
                </div>
              </div>
            )}
            {error && (
              <div className="rounded-2xl bg-red-50 p-6 border border-red-200 text-center text-red-600">
                <p className="font-medium">Error loading schemes</p>
                <p className="text-sm mt-1">{error}</p>
                <button onClick={loadSchemes} className="mt-3 text-sm text-red-700 hover:underline font-medium">Try again</button>
              </div>
            )}
            {!loading && !error && schemes.map((s, idx) => (
              <motion.article key={s.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                className="rounded-2xl bg-white/80 p-5 border border-gray-100 card-hover">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold break-words text-gray-900">{s.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      <span className="font-medium text-gray-600">{t.source}:</span> {s.ministry}
                    </p>
                  </div>
                  <button onClick={() => router.push(`/schemes/${s.id}`)}
                    className="flex-shrink-0 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white text-sm px-4 py-2 hover:shadow-md transition-all btn-press">
                    {t.viewMore}<ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
                <p className="mt-3 text-gray-600 text-sm leading-relaxed">{s.description}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {s.tags.map((tg) => <PrettyTag key={tg}>{tg}</PrettyTag>)}
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-50 border border-gray-100">
                    {CATEGORY_DEFS.find(c => c.key === s.category)?.name ?? "Category"}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-50 border border-gray-100 capitalize">{s.level}</span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-50 border border-gray-100 capitalize">{s.benefitType}</span>
                </div>
              </motion.article>
            ))}
            {!loading && !error && schemes.length === 0 && (
              <div className="rounded-2xl bg-white/80 p-8 border text-center text-gray-500">
                <p className="font-medium">No schemes match your current filters.</p>
                <button onClick={resetFilters} className="mt-2 text-[#0271BC] hover:underline text-sm font-medium">Clear all filters</button>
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
