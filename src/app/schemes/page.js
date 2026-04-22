'use client';

import { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, ChevronDown, ChevronRight, Loader2, ArrowRight, Tag, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import YojnaSaathi from "@/components/YojnaSaathi";

const PRIMARY = '#0271BC';
const GRAD = 'linear-gradient(135deg, #0271BC, #1E90FF)';
const MAX_W = { maxWidth: 1140, margin: '0 auto', padding: '0 16px' };

const CATS = [
  { key: "agri", name: "Agriculture, Rural & Environment" },
  { key: "bfsi", name: "Banking, Financial Services & Insurance" },
  { key: "business", name: "Business & Entrepreneurship" },
  { key: "education", name: "Education & Learning" },
  { key: "health", name: "Health & Wellness" },
  { key: "housing", name: "Housing & Shelter" },
  { key: "science", name: "Science, IT & Communications" },
  { key: "skills", name: "Skills & Employment" },
  { key: "social", name: "Social Welfare & Empowerment" },
  { key: "women", name: "Women & Child" },
];

const parseJson = (f) => { if (!f) return []; if (Array.isArray(f)) return f; try { return JSON.parse(f); } catch { const m = []; const p = /'([^']*(?:''[^']*)*)'/g; let x; while ((x = p.exec(f)) !== null) m.push(x[1].replace(/''/g, "'")); return m.length > 0 ? m : [f]; } };

export default function SchemesPage() {
  const router = useRouter();
  const [lang, setLang] = useState("en");
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [dq, setDq] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selCat, setSelCat] = useState("");
  const [selLevel, setSelLevel] = useState("");
  const [selBenefit, setSelBenefit] = useState("");
  const [pagination, setPagination] = useState({ total: 0 });
  const [openSections, setOpenSections] = useState({ cat: true, level: false, benefit: false });

  useEffect(() => { const t = setTimeout(() => setDq(query), 400); return () => clearTimeout(t); }, [query]);

  const load = async () => {
    try { setLoading(true); setError(null);
      const p = new URLSearchParams({ page: '1', limit: '20' });
      if (dq.trim()) p.set('search', dq.trim());
      if (selCat) { const c = CATS.find(x => x.key === selCat); if (c) p.set('category', c.name); }
      if (selLevel) p.set('level', selLevel);
      if (selBenefit) p.set('benefitType', selBenefit);
      const r = await fetch(`/api/schemes?${p}`); if (!r.ok) throw new Error(`Error ${r.status}`);
      const d = await r.json();
      setSchemes(d.data.map(s => ({ id: s.id, title: s["Scheme Title"] || 'Untitled', ministry: s["Department/State"] || '', desc: s.Details ? (s.Details.length > 160 ? s.Details.substring(0, 160) + '…' : s.Details) : '', level: s.Level || '', benefitType: s["Benefit Type"] || '', tags: parseJson(s.Tags).slice(0, 3) })));
      setPagination({ total: d.total });
    } catch (e) { setError(e.message); } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [dq, selCat, selLevel, selBenefit]);

  const reset = () => { setSelCat(""); setSelLevel(""); setSelBenefit(""); setQuery(""); };
  const anyF = dq || selCat || selLevel || selBenefit;

  const radioStyle = (checked) => ({ width: 16, height: 16, borderRadius: '50%', border: `2px solid ${checked ? PRIMARY : '#d1d5db'}`, background: checked ? PRIMARY : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 });

  const Section = ({ title, open, onToggle, children }) => (
    <div style={{ borderRadius: 12, border: '1px solid rgba(0,0,0,0.06)', background: 'rgba(255,255,255,0.6)', overflow: 'hidden', marginBottom: 8 }}>
      <button onClick={onToggle} style={{ width: '100%', textAlign: 'left', padding: '10px 14px', border: 'none', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: '#374151' }}>
        {title}
        {open ? <ChevronDown style={{ width: 14, height: 14, color: '#9ca3af' }} /> : <ChevronRight style={{ width: 14, height: 14, color: '#9ca3af' }} />}
      </button>
      {open && <div style={{ padding: '4px 10px 10px' }}>{children}</div>}
    </div>
  );

  const Radio = ({ checked, label, onChange }) => (
    <label style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 6px', borderRadius: 8, cursor: 'pointer', fontSize: 13, color: checked ? PRIMARY : '#4b5563', fontWeight: checked ? 500 : 400 }} onClick={onChange}>
      <span style={radioStyle(checked)}>
        {checked && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }} />}
      </span>
      {label}
    </label>
  );

  const filterContent = (
    <div>
      {anyF && <button onClick={() => { reset(); setShowFilters(false); }} style={{ border: 'none', background: 'none', color: PRIMARY, fontSize: 13, fontWeight: 600, cursor: 'pointer', marginBottom: 12 }}>Reset filters</button>}
      <Section title={lang === 'en' ? 'Category' : 'श्रेणी'} open={openSections.cat} onToggle={() => setOpenSections(p => ({ ...p, cat: !p.cat }))}>
        <div style={{ maxHeight: 220, overflowY: 'auto' }}>
          {CATS.map(c => <Radio key={c.key} label={c.name} checked={selCat === c.key} onChange={() => setSelCat(selCat === c.key ? "" : c.key)} />)}
        </div>
      </Section>
      <Section title={lang === 'en' ? 'Level' : 'स्तर'} open={openSections.level} onToggle={() => setOpenSections(p => ({ ...p, level: !p.level }))}>
        <Radio label={lang === 'en' ? 'State' : 'राज्य'} checked={selLevel === 'state'} onChange={() => setSelLevel(selLevel === 'state' ? '' : 'state')} />
        <Radio label={lang === 'en' ? 'Central' : 'केंद्र'} checked={selLevel === 'central'} onChange={() => setSelLevel(selLevel === 'central' ? '' : 'central')} />
      </Section>
      <Section title={lang === 'en' ? 'Benefit Type' : 'लाभ'} open={openSections.benefit} onToggle={() => setOpenSections(p => ({ ...p, benefit: !p.benefit }))}>
        {['cash', 'composite', 'other'].map(v => <Radio key={v} label={v.charAt(0).toUpperCase() + v.slice(1)} checked={selBenefit === v} onChange={() => setSelBenefit(selBenefit === v ? '' : v)} />)}
      </Section>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#faf7f2' }}>
      <Navbar lang={lang} setLang={setLang} />

      {/* Search Bar */}
      <div style={{ borderBottom: '1px solid rgba(0,0,0,0.06)', background: 'rgba(255,255,255,0.6)' }}>
        <div style={{ ...MAX_W, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, background: '#fff', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 12, padding: '0 14px', height: 44 }}>
            <Search style={{ width: 18, height: 18, color: '#9ca3af', flexShrink: 0 }} />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder={lang === 'en' ? 'Search schemes…' : 'योजनाएँ खोजें…'}
              style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 14, fontFamily: 'inherit' }} />
            {query && <button onClick={() => setQuery("")} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 4 }}><X style={{ width: 16, height: 16, color: '#9ca3af' }} /></button>}
          </div>
          {/* Mobile filter btn */}
          <button onClick={() => setShowFilters(true)} className="lg:hidden" style={{
            flexShrink: 0, display: 'flex', alignItems: 'center', gap: 6, padding: '0 14px', height: 44, borderRadius: 12, border: '1px solid rgba(0,0,0,0.1)', background: '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 500,
          }}>
            <SlidersHorizontal style={{ width: 16, height: 16 }} />Filters
          </button>
        </div>
      </div>

      {/* Mobile Filter Overlay */}
      {showFilters && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 55 }} className="lg:hidden">
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }} onClick={() => setShowFilters(false)} />
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '85%', maxWidth: 360, background: '#faf7f2', overflowY: 'auto', boxShadow: '4px 0 20px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: '1px solid rgba(0,0,0,0.06)', background: '#fff' }}>
              <span style={{ fontWeight: 700, fontSize: 15 }}>Filters</span>
              <button onClick={() => setShowFilters(false)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><X style={{ width: 20, height: 20 }} /></button>
            </div>
            <div style={{ padding: 16 }}>{filterContent}</div>
          </div>
        </div>
      )}

      {/* Layout */}
      <div style={{ ...MAX_W, padding: '20px 16px', display: 'grid', gridTemplateColumns: '1fr', gap: 20 }} className="lg:!grid-cols-[280px_1fr]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block" style={{ position: 'sticky', top: 76, alignSelf: 'start', maxHeight: 'calc(100vh - 92px)', overflowY: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontWeight: 700, fontSize: 14 }}>Filters</span>
            {anyF && <button onClick={reset} style={{ border: 'none', background: 'none', color: PRIMARY, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Reset</button>}
          </div>
          {filterContent}
        </aside>

        {/* Results */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
            <p style={{ fontSize: 13, color: '#6b7280' }}><span style={{ fontWeight: 700, color: '#111' }}>Found {pagination.total}</span> schemes{anyF ? ' · filtered' : ''}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {loading && <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 60, gap: 10, color: '#6b7280' }}><Loader2 style={{ width: 18, height: 18, color: PRIMARY, animation: 'spin 1s linear infinite' }} /><span style={{ fontSize: 14 }}>Loading…</span></div>}
            {error && <div style={{ padding: 24, textAlign: 'center', background: '#fef2f2', borderRadius: 16, border: '1px solid #fecaca', color: '#dc2626', fontSize: 13 }}>{error}<br/><button onClick={load} style={{ marginTop: 8, border: 'none', background: 'none', color: '#dc2626', fontWeight: 600, cursor: 'pointer', fontSize: 13 }}>Retry</button></div>}
            {!loading && !error && schemes.map((s) => (
              <article key={s.id} style={{ padding: 18, borderRadius: 16, background: 'rgba(255,255,255,0.8)', border: '1px solid rgba(0,0,0,0.06)', transition: 'box-shadow 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.05)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111', lineHeight: 1.4 }}>{s.title}</h3>
                    <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 3, fontWeight: 500 }}>{s.ministry}</p>
                  </div>
                  {s.desc && <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.6 }}>{s.desc}</p>}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                    {s.tags.map(t => (
                      <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 11, padding: '3px 10px', borderRadius: 999, background: '#EFF6FF', color: PRIMARY, border: '1px solid #DBEAFE', fontWeight: 500 }}>
                        <Tag style={{ width: 10, height: 10 }} />{t}
                      </span>
                    ))}
                    {s.level && <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 999, background: '#f9fafb', border: '1px solid rgba(0,0,0,0.06)', color: '#6b7280' }}>{s.level}</span>}
                  </div>
                  <button onClick={() => router.push(`/schemes/${s.id}`)} style={{
                    alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 6,
                    background: GRAD, color: '#fff', border: 'none', borderRadius: 999, padding: '8px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  }}>
                    View details<ArrowRight style={{ width: 14, height: 14 }} />
                  </button>
                </div>
              </article>
            ))}
            {!loading && !error && schemes.length === 0 && (
              <div style={{ padding: 48, textAlign: 'center', color: '#9ca3af' }}>
                <p style={{ fontWeight: 500 }}>No schemes found.</p>
                <button onClick={reset} style={{ marginTop: 8, border: 'none', background: 'none', color: PRIMARY, fontWeight: 600, cursor: 'pointer', fontSize: 13 }}>Clear filters</button>
              </div>
            )}
          </div>
        </section>
      </div>

      <Footer lang={lang} />
      <YojnaSaathi />
    </div>
  );
}
