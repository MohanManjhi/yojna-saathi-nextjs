'use client';

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft, ChevronDown, ArrowUpRight, Star, BookOpen, FileText, ClipboardList, MessageSquare, Share2, Loader2, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const parseJsonField = (f) => { if (!f) return []; if (Array.isArray(f)) return f; if (typeof f === 'string') { try { return JSON.parse(f); } catch { const m = []; const p = /'([^']*(?:''[^']*)*)'/g; let x; while ((x = p.exec(f)) !== null) m.push(x[1].replace(/''/g, "'")); return m.length > 0 ? m : [f]; } } return [f]; };

export default function SchemeDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedFaq, setExpandedFaq] = useState(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try { setLoading(true); const r = await fetch(`/api/schemes/${id}`); if (!r.ok) throw new Error(`${r.status}`); setScheme(await r.json()); }
      catch (e) { setError(e.message); } finally { setLoading(false); }
    })();
  }, [id]);

  const faqs = [
    { q: "What is the duration of this scheme?", a: "Typically 3–5 years, depending on implementation guidelines." },
    { q: "Can international students apply?", a: "No — only Indian nationals are eligible for this scheme." },
    { q: "Is there an age limit?", a: "Refer to the eligibility criteria above for specific age requirements." },
  ];

  if (loading) return (
    <div className="min-h-screen mesh-bg"><Navbar />
      <div className="flex items-center justify-center h-[60vh] gap-3 text-gray-500">
        <Loader2 className="w-5 h-5 animate-spin text-[#0271BC]" /><span className="text-sm font-medium">Loading…</span>
      </div>
    </div>
  );

  if (error || !scheme) return (
    <div className="min-h-screen mesh-bg"><Navbar />
      <div className="container-app py-20 text-center">
        <p className="text-lg font-bold text-gray-800 mb-2">{error ? 'Error' : 'Not Found'}</p>
        <p className="text-sm text-gray-500 mb-4">{error || 'Scheme not found.'}</p>
        <button onClick={() => router.push('/schemes')} className="btn-primary"><ChevronLeft className="w-4 h-4" />Back</button>
      </div>
    </div>
  );

  const tags = parseJsonField(scheme.Tags);
  const benefits = parseJsonField(scheme.Benefits);
  const eligibility = parseJsonField(scheme.Eligibility);
  const steps = parseJsonField(scheme["Application Process (Steps)"]);
  const docs = parseJsonField(scheme["Documents Required"]);
  const sources = parseJsonField(scheme["Sources & References"]);

  const Card = ({ id: sectionId, title, icon, children }) => (
    <section id={sectionId} className="rounded-2xl bg-white/80 border p-5 sm:p-6" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
      <h2 className="flex items-center gap-2 text-base font-bold text-gray-900 mb-4">
        <span className="w-8 h-8 rounded-lg flex items-center justify-center text-[#0271BC] shrink-0" style={{ background: "#EFF6FF" }}>{icon}</span>
        {title}
      </h2>
      {children}
    </section>
  );

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />

      {/* Back */}
      <div className="container-app pt-4 pb-2">
        <button onClick={() => router.push('/schemes')} className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#0271BC] font-medium transition-colors">
          <ChevronLeft className="w-4 h-4" />Back to schemes
        </button>
      </div>

      <main className="container-app pb-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* ── Main Content ── */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-5">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-white/80 border p-5 sm:p-6" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
            <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-tight">{scheme["Scheme Title"] || "Untitled"}</h1>
            <p className="text-sm text-gray-500 font-medium mt-1">{scheme["Department/State"] || ""}</p>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {tags.slice(0, 6).map((t, i) => <span key={i} className="pill">{t}</span>)}
            </div>
            <div className="flex flex-wrap gap-2 mt-3 text-xs">
              {[scheme.Level, scheme["Benefit Type"], scheme["Scheme Category"]].filter(Boolean).map((v, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-gray-50 border text-gray-500 font-medium" style={{ borderColor: "rgba(0,0,0,0.06)" }}>{v}</span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 mt-5">
              <button className="btn-primary !text-sm">Check Eligibility <ArrowUpRight className="w-4 h-4" /></button>
              {scheme.URL && <a href={scheme.URL} target="_blank" rel="noopener noreferrer" className="btn-secondary !text-sm"><ExternalLink className="w-4 h-4" />Official Site</a>}
            </div>
          </motion.div>

          {/* Details */}
          <Card sectionId="details" title="Details" icon={<BookOpen className="w-4 h-4" />}>
            <p className="text-sm text-gray-600 leading-relaxed">{scheme.Details || "No details available."}</p>
          </Card>

          {/* Benefits */}
          {benefits.length > 0 && (
            <Card sectionId="benefits" title="Benefits" icon={<Star className="w-4 h-4" />}>
              <ul className="space-y-2.5">
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold text-white mt-0.5" style={{ background: "linear-gradient(135deg,#0271BC,#1E90FF)" }}>{i + 1}</span>
                    {b}
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {/* Eligibility */}
          {eligibility.length > 0 && (
            <Card sectionId="eligibility" title="Eligibility" icon={<FileText className="w-4 h-4" />}>
              <ul className="space-y-2 text-sm text-gray-600">
                {eligibility.map((e, i) => <li key={i} className="flex items-start gap-2"><span className="text-[#0271BC] mt-0.5">•</span>{e}</li>)}
              </ul>
            </Card>
          )}

          {/* Steps */}
          {steps.length > 0 && (
            <Card sectionId="application" title="Application Process" icon={<ClipboardList className="w-4 h-4" />}>
              <div className="space-y-4">
                {steps.map((s, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold text-white" style={{ background: "linear-gradient(135deg,#0271BC,#1E90FF)" }}>{i + 1}</span>
                    <div className="pt-0.5"><p className="text-sm text-gray-600">{s}</p></div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Documents */}
          {docs.length > 0 && (
            <Card sectionId="documents" title="Documents Required" icon={<FileText className="w-4 h-4" />}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {docs.map((d, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-600 p-2.5 rounded-lg bg-gray-50 border" style={{ borderColor: "rgba(0,0,0,0.04)" }}>
                    <FileText className="w-3.5 h-3.5 text-[#0271BC] shrink-0" />{d}
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* FAQ */}
          <Card sectionId="faq" title="FAQ" icon={<MessageSquare className="w-4 h-4" />}>
            <div className="space-y-2">
              {faqs.map((f, i) => (
                <div key={i} className="rounded-xl border overflow-hidden" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
                  <button className="w-full text-left px-4 py-3 flex items-center justify-between text-sm font-medium hover:bg-gray-50/50 transition-colors"
                    onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}>
                    {f.q}<ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${expandedFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {expandedFaq === i && <div className="px-4 pb-3 text-sm text-gray-500 border-t" style={{ borderColor: "rgba(0,0,0,0.04)" }}>{f.a}</div>}
                </div>
              ))}
            </div>
          </Card>

          {/* Sources */}
          {sources.length > 0 && (
            <Card sectionId="sources" title="Sources & References" icon={<ExternalLink className="w-4 h-4" />}>
              <div className="space-y-2">
                {sources.map((s, i) => (
                  <a key={i} href={s} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[#0271BC] hover:underline font-medium">
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" /><span className="truncate">{s}</span>
                  </a>
                ))}
              </div>
            </Card>
          )}
        </div>

        {/* ── Sidebar ── */}
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3">
          <div className="sticky top-[calc(var(--nav-h)+16px)] space-y-5">
            {/* Quick Nav */}
            <div className="rounded-2xl bg-white/80 border p-4" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Sections</h3>
              <nav className="space-y-0.5">
                {[{ id: "details", label: "Details" }, { id: "benefits", label: "Benefits" }, { id: "eligibility", label: "Eligibility" }, { id: "application", label: "Application" }, { id: "documents", label: "Documents" }, { id: "faq", label: "FAQ" }, { id: "sources", label: "Sources" }].map(s => (
                  <a key={s.id} href={`#${s.id}`} className="block px-3 py-2 text-sm rounded-lg text-gray-500 hover:text-[#0271BC] hover:bg-blue-50/50 transition-colors">{s.label}</a>
                ))}
              </nav>
            </div>

            {/* Share */}
            <div className="rounded-2xl bg-white/80 border p-4" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Share</h3>
              <div className="flex gap-2">
                <button className="w-9 h-9 rounded-lg bg-gray-50 border flex items-center justify-center text-gray-500 hover:text-[#0271BC] hover:bg-blue-50 transition-colors" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Mobile action bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass border-t px-4 py-3" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600"><Share2 className="w-4 h-4" /></button>
          <button className="flex-1 btn-primary justify-center">Apply Now</button>
        </div>
      </div>

      <div className="lg:block hidden"><Footer /></div>
    </div>
  );
}
