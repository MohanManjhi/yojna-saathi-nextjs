'use client';

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft, ChevronDown, ArrowUpRight, Star, BookOpen, FileText, ClipboardList, MessageSquare, Share2, Loader2, ExternalLink, Tag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PRIMARY = '#0271BC';
const GRAD = 'linear-gradient(135deg, #0271BC, #1E90FF)';
const MAX_W = { maxWidth: 1140, margin: '0 auto', padding: '0 16px' };
const parseJson = (f) => { if (!f) return []; if (Array.isArray(f)) return f; try { return JSON.parse(f); } catch { const m = []; const p = /'([^']*(?:''[^']*)*)'/g; let x; while ((x = p.exec(f)) !== null) m.push(x[1].replace(/''/g, "'")); return m.length > 0 ? m : [f]; } };

export default function SchemeDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    if (!id) return;
    (async () => { try { setLoading(true); const r = await fetch(`/api/schemes/${id}`); if (!r.ok) throw new Error(`${r.status}`); setScheme(await r.json()); } catch (e) { setError(e.message); } finally { setLoading(false); } })();
  }, [id]);

  const cardStyle = { borderRadius: 16, background: 'rgba(255,255,255,0.8)', border: '1px solid rgba(0,0,0,0.06)', padding: 20, marginBottom: 16 };
  const headingStyle = { display: 'flex', alignItems: 'center', gap: 8, fontSize: 16, fontWeight: 700, color: '#111', marginBottom: 14 };
  const iconBox = { width: 30, height: 30, borderRadius: 8, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: PRIMARY, flexShrink: 0 };
  const btnPrimary = { display: 'inline-flex', alignItems: 'center', gap: 6, background: GRAD, color: '#fff', border: 'none', borderRadius: 999, padding: '10px 22px', fontSize: 13, fontWeight: 600, cursor: 'pointer', textDecoration: 'none' };
  const pillStyle = { display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 11, padding: '3px 10px', borderRadius: 999, background: '#EFF6FF', color: PRIMARY, border: '1px solid #DBEAFE', fontWeight: 500 };

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#faf7f2' }}><Navbar />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh', gap: 10, color: '#6b7280' }}>
        <Loader2 style={{ width: 18, height: 18, color: PRIMARY, animation: 'spin 1s linear infinite' }} /><span style={{ fontSize: 14 }}>Loading…</span>
      </div>
    </div>
  );

  if (error || !scheme) return (
    <div style={{ minHeight: '100vh', background: '#faf7f2' }}><Navbar />
      <div style={{ ...MAX_W, paddingTop: 60, textAlign: 'center' }}>
        <p style={{ fontSize: 16, fontWeight: 700, color: '#111', marginBottom: 8 }}>{error ? 'Error' : 'Not Found'}</p>
        <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 16 }}>{error || 'Scheme not found.'}</p>
        <button onClick={() => router.push('/schemes')} style={btnPrimary}><ChevronLeft style={{ width: 14, height: 14 }} />Back</button>
      </div>
    </div>
  );

  const tags = parseJson(scheme.Tags);
  const benefits = parseJson(scheme.Benefits);
  const eligibility = parseJson(scheme.Eligibility);
  const steps = parseJson(scheme["Application Process (Steps)"]);
  const docs = parseJson(scheme["Documents Required"]);
  const sources = parseJson(scheme["Sources & References"]);

  const faqs = [
    { q: "What is the duration of this scheme?", a: "Typically 3–5 years." },
    { q: "Can international students apply?", a: "Only Indian nationals are eligible." },
    { q: "Is there an age limit?", a: "Refer to eligibility criteria above." },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#faf7f2' }}>
      <Navbar />

      {/* Back */}
      <div style={{ ...MAX_W, paddingTop: 12, paddingBottom: 8 }}>
        <button onClick={() => router.push('/schemes')} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, border: 'none', background: 'none', fontSize: 13, color: '#6b7280', cursor: 'pointer', fontWeight: 500 }}>
          <ChevronLeft style={{ width: 16, height: 16 }} />Back to schemes
        </button>
      </div>

      <div style={{ ...MAX_W, paddingBottom: 32, display: 'grid', gridTemplateColumns: '1fr', gap: 20 }} className="lg:!grid-cols-[1fr_260px]">
        {/* Main */}
        <div>
          {/* Header */}
          <div style={cardStyle}>
            <h1 style={{ fontSize: 'clamp(18px, 3vw, 24px)', fontWeight: 800, color: '#111', lineHeight: 1.3 }}>{scheme["Scheme Title"] || "Untitled"}</h1>
            <p style={{ fontSize: 13, color: '#6b7280', marginTop: 4, fontWeight: 500 }}>{scheme["Department/State"] || ""}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 12 }}>
              {tags.slice(0, 6).map((t, i) => <span key={i} style={pillStyle}>{t}</span>)}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
              {[scheme.Level, scheme["Benefit Type"], scheme["Scheme Category"]].filter(Boolean).map((v, i) => (
                <span key={i} style={{ fontSize: 11, padding: '3px 10px', borderRadius: 999, background: '#f9fafb', border: '1px solid rgba(0,0,0,0.06)', color: '#6b7280' }}>{v}</span>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
              <button style={btnPrimary}>Check Eligibility <ArrowUpRight style={{ width: 14, height: 14 }} /></button>
              {scheme.URL && <a href={scheme.URL} target="_blank" rel="noopener noreferrer" style={{ ...btnPrimary, background: '#fff', color: PRIMARY, border: '1.5px solid #e5e7eb' }}><ExternalLink style={{ width: 14, height: 14 }} />Official Site</a>}
            </div>
          </div>

          {/* Details */}
          <div style={cardStyle} id="details">
            <div style={headingStyle}><div style={iconBox}><BookOpen style={{ width: 14, height: 14 }} /></div>Details</div>
            <p style={{ fontSize: 14, color: '#4b5563', lineHeight: 1.7 }}>{scheme.Details || "No details available."}</p>
          </div>

          {/* Benefits */}
          {benefits.length > 0 && <div style={cardStyle} id="benefits">
            <div style={headingStyle}><div style={iconBox}><Star style={{ width: 14, height: 14 }} /></div>Benefits</div>
            {benefits.map((b, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
                <span style={{ width: 22, height: 22, borderRadius: '50%', background: GRAD, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, flexShrink: 0, marginTop: 2 }}>{i + 1}</span>
                <span style={{ fontSize: 13, color: '#4b5563', lineHeight: 1.6 }}>{b}</span>
              </div>
            ))}
          </div>}

          {/* Eligibility */}
          {eligibility.length > 0 && <div style={cardStyle} id="eligibility">
            <div style={headingStyle}><div style={iconBox}><FileText style={{ width: 14, height: 14 }} /></div>Eligibility</div>
            {eligibility.map((e, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8, fontSize: 13, color: '#4b5563', lineHeight: 1.6 }}>
                <span style={{ color: PRIMARY, marginTop: 2, fontWeight: 700 }}>•</span>{e}
              </div>
            ))}
          </div>}

          {/* Application */}
          {steps.length > 0 && <div style={cardStyle} id="application">
            <div style={headingStyle}><div style={iconBox}><ClipboardList style={{ width: 14, height: 14 }} /></div>Application Process</div>
            {steps.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12 }}>
                <span style={{ width: 24, height: 24, borderRadius: '50%', background: GRAD, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 2 }}>{i + 1}</span>
                <span style={{ fontSize: 13, color: '#4b5563', lineHeight: 1.6 }}>{s}</span>
              </div>
            ))}
          </div>}

          {/* Documents */}
          {docs.length > 0 && <div style={cardStyle} id="documents">
            <div style={headingStyle}><div style={iconBox}><FileText style={{ width: 14, height: 14 }} /></div>Documents Required</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 8 }}>
              {docs.map((d, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#4b5563', padding: '10px 12px', borderRadius: 10, background: '#f9fafb', border: '1px solid rgba(0,0,0,0.04)' }}>
                  <FileText style={{ width: 13, height: 13, color: PRIMARY, flexShrink: 0 }} />{d}
                </div>
              ))}
            </div>
          </div>}

          {/* FAQ */}
          <div style={cardStyle} id="faq">
            <div style={headingStyle}><div style={iconBox}><MessageSquare style={{ width: 14, height: 14 }} /></div>FAQ</div>
            {faqs.map((f, i) => (
              <div key={i} style={{ borderRadius: 10, border: '1px solid rgba(0,0,0,0.06)', overflow: 'hidden', marginBottom: 6 }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', textAlign: 'left', padding: '12px 14px', border: 'none', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: '#374151' }}>
                  {f.q}<ChevronDown style={{ width: 14, height: 14, color: '#9ca3af', transition: 'transform 0.2s', transform: openFaq === i ? 'rotate(180deg)' : 'none' }} />
                </button>
                {openFaq === i && <div style={{ padding: '0 14px 12px', fontSize: 13, color: '#6b7280', borderTop: '1px solid rgba(0,0,0,0.04)' }}>{f.a}</div>}
              </div>
            ))}
          </div>

          {/* Sources */}
          {sources.length > 0 && <div style={cardStyle} id="sources">
            <div style={headingStyle}><div style={iconBox}><ExternalLink style={{ width: 14, height: 14 }} /></div>Sources</div>
            {sources.map((s, i) => (
              <a key={i} href={s} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: PRIMARY, fontWeight: 500, marginBottom: 6, textDecoration: 'none', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                <ExternalLink style={{ width: 13, height: 13, flexShrink: 0 }} />{s}
              </a>
            ))}
          </div>}
        </div>

        {/* Sidebar — desktop only */}
        <aside className="hidden lg:block" style={{ position: 'sticky', top: 76, alignSelf: 'start' }}>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>Sections</h3>
            {['details', 'benefits', 'eligibility', 'application', 'documents', 'faq', 'sources'].map(s => (
              <a key={s} href={`#${s}`} style={{ display: 'block', padding: '8px 10px', borderRadius: 8, fontSize: 13, color: '#6b7280', textDecoration: 'none', marginBottom: 2, textTransform: 'capitalize' }}>{s}</a>
            ))}
          </div>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>Share</h3>
            <button style={{ width: 36, height: 36, borderRadius: 8, background: '#f9fafb', border: '1px solid rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#6b7280' }}>
              <Share2 style={{ width: 16, height: 16 }} />
            </button>
          </div>
        </aside>
      </div>

      {/* Mobile bottom bar */}
      <div className="lg:hidden" style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 40, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(12px)', borderTop: '1px solid rgba(0,0,0,0.06)', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <button style={{ width: 40, height: 40, borderRadius: '50%', background: '#f3f4f6', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#6b7280' }}><Share2 style={{ width: 16, height: 16 }} /></button>
        <button style={{ ...btnPrimary, flex: 1, justifyContent: 'center' }}>Apply Now</button>
      </div>

      <div className="hidden lg:block"><Footer /></div>
    </div>
  );
}
