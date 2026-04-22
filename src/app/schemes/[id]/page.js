'use client';

import { useState, useRef, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ChevronLeft, ChevronDown, ArrowUpRight, Mail, Star,
  HelpCircle, BookOpen, FileText, ClipboardList, MessageSquare,
  Link as LinkIcon, Share2, Loader2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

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

export default function SchemeDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;
  const [activeSection, setActiveSection] = useState("details");
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchScheme = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/schemes/${id}`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setScheme(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchScheme();
  }, [id]);

  const faqs = [
    { question: "What is the duration of this scheme?", answer: "The scheme duration is typically 3-5 years depending on the research area." },
    { question: "Can international students apply?", answer: "No, this scheme is only available for Indian nationals." },
    { question: "Is there any age limit?", answer: "Applicants should be below 32 years of age at the time of application." }
  ];

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) { section.scrollIntoView({ behavior: "smooth" }); setActiveSection(sectionId); }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["details", "benefits", "eligibility", "application", "documents", "faq", "sources", "feedback"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) { setActiveSection(section); break; }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen mesh-bg">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center h-64">
            <div className="flex items-center gap-3">
              <Loader2 className="w-6 h-6 animate-spin text-[#0271BC]" />
              <span className="font-medium text-gray-600">Loading scheme details...</span>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (error || !scheme) {
    return (
      <div className="min-h-screen mesh-bg">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-6">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
            <h2 className="text-xl font-semibold text-red-800 mb-2">{error ? 'Error Loading Scheme' : 'Scheme Not Found'}</h2>
            <p className="text-red-600 mb-4">{error || 'The requested scheme could not be found.'}</p>
            <button onClick={() => router.push('/schemes')}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white px-6 py-2 font-medium btn-press">
              <ChevronLeft className="w-4 h-4" />Back to Schemes
            </button>
          </div>
        </main>
      </div>
    );
  }

  const navItems = [
    { id: "details", label: "Details", icon: <BookOpen className="w-4 h-4" /> },
    { id: "benefits", label: "Benefits", icon: <Star className="w-4 h-4" /> },
    { id: "eligibility", label: "Eligibility", icon: <HelpCircle className="w-4 h-4" /> },
    { id: "application", label: "Application", icon: <ClipboardList className="w-4 h-4" /> },
    { id: "documents", label: "Documents", icon: <FileText className="w-4 h-4" /> },
    { id: "faq", label: "FAQ", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "sources", label: "Sources", icon: <LinkIcon className="w-4 h-4" /> },
    { id: "feedback", label: "Feedback", icon: <HelpCircle className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />

      {/* Mobile Back Button */}
      <div className="lg:hidden px-4 py-2 border-b glass sticky top-0 z-30">
        <button onClick={() => router.push('/schemes')} className="flex items-center gap-2 text-[#0271BC] hover:underline font-medium">
          <ChevronLeft className="w-5 h-5" />Back to schemes
        </button>
      </div>

      {/* Mobile Section Navigation */}
      <div className="lg:hidden px-4 overflow-x-auto sticky top-12 z-30 glass border-b">
        <div className="flex space-x-2 py-2">
          {navItems.slice(0, 6).map((item) => (
            <button key={item.id} onClick={() => scrollToSection(item.id)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeSection === item.id ? "bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}>{item.label}</button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Navigation */}
        <aside className="hidden lg:block lg:col-span-3 xl:col-span-2 space-y-4 sticky top-20 self-start h-[calc(100vh-5rem)] overflow-y-auto">
          <button onClick={() => router.push('/schemes')} className="flex items-center gap-2 text-[#0271BC] hover:underline font-medium">
            <ChevronLeft className="w-5 h-5" />Back to schemes
          </button>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => scrollToSection(item.id)}
                className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                  activeSection === item.id ? "bg-gradient-to-r from-blue-50 to-indigo-50 text-[#0271BC] font-medium" : "hover:bg-gray-50 text-gray-600"
                }`}>
                {item.icon}<span>{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <section className="lg:col-span-6 xl:col-span-8 space-y-6 pb-20 lg:pb-0">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 rounded-2xl p-6 shadow-sm border border-gray-100">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{scheme["Scheme Title"] || "Untitled Scheme"}</h1>
            <p className="text-gray-500 mt-1 font-medium">{scheme["Department/State"] || "Unknown Department"}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {parseJsonField(scheme.Tags).slice(0, 6).map((tag, i) => (
                <span key={i} className="text-xs px-3 py-1 rounded-full bg-blue-50 text-[#0271BC] border border-blue-100 font-medium">{tag}</span>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-sm text-gray-500">
              <span className="px-3 py-1 rounded-full bg-gray-50 border border-gray-100">Level: {scheme.Level || "Unknown"}</span>
              <span className="px-3 py-1 rounded-full bg-gray-50 border border-gray-100">Type: {scheme["Benefit Type"] || "Unknown"}</span>
              <span className="px-3 py-1 rounded-full bg-gray-50 border border-gray-100">Category: {scheme["Scheme Category"] || "Unknown"}</span>
            </div>
            <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white px-6 py-2.5 font-medium hover:shadow-lg transition-all btn-press">
              Check Eligibility<ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Details */}
          <div id="details" className="bg-white/80 rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Details</h2>
            <p className="text-gray-700 leading-relaxed">{scheme.Details || "No details available."}</p>
            {scheme.URL && (
              <a href={scheme.URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-[#0271BC] hover:underline font-medium">
                <ArrowUpRight className="w-4 h-4" />Visit Official Website
              </a>
            )}
          </div>

          {/* Benefits */}
          <div id="benefits" className="bg-white/80 rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Benefits</h2>
            {scheme.Benefits ? (
              <ul className="space-y-3">
                {parseJsonField(scheme.Benefits).map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="bg-gradient-to-r from-blue-100 to-indigo-100 p-1.5 rounded-full mt-0.5"><Star className="w-4 h-4 text-[#0271BC]" /></div>
                    <p className="text-gray-700">{benefit}</p>
                  </li>
                ))}
              </ul>
            ) : <p className="text-gray-500">No benefits information available.</p>}
          </div>

          {/* Eligibility */}
          <div id="eligibility" className="bg-white/80 rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Eligibility</h2>
            {scheme.Eligibility ? (
              <ol className="list-decimal pl-5 space-y-3 text-gray-700">
                {parseJsonField(scheme.Eligibility).map((req, i) => <li key={i}>{req}</li>)}
              </ol>
            ) : <p className="text-gray-500">No eligibility information available.</p>}
          </div>

          {/* Application Process */}
          <div id="application" className="bg-white/80 rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Application Process</h2>
            {scheme["Application Process (Steps)"] ? (
              <div className="space-y-4">
                {parseJsonField(scheme["Application Process (Steps)"]).map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#0271BC] to-[#1E90FF] flex items-center justify-center text-white text-sm font-bold flex-shrink-0">{i + 1}</div>
                    <div><h3 className="font-semibold text-gray-900">Step {i + 1}</h3><p className="text-gray-700">{step}</p></div>
                  </div>
                ))}
                <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white px-6 py-2.5 font-medium btn-press">
                  Apply Now<ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            ) : <p className="text-gray-500">No application process information available.</p>}
          </div>

          {/* Documents */}
          <div id="documents" className="bg-white/80 rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Documents Required</h2>
            {scheme["Documents Required"] ? (
              <ol className="list-decimal pl-5 space-y-3 text-gray-700">
                {parseJsonField(scheme["Documents Required"]).map((doc, i) => <li key={i}>{doc}</li>)}
              </ol>
            ) : <p className="text-gray-500">No document requirements available.</p>}
          </div>

          {/* FAQ */}
          <div id="faq" className="bg-white/80 rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
                  <button className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                    onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}>
                    <span className="font-medium">{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 transition-transform ${expandedFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedFaq === i && <div className="p-4 pt-0 text-gray-700 border-t">{faq.answer}</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Sources */}
          <div id="sources" className="bg-white/80 rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Sources & References</h2>
            {scheme["Sources & References"] ? (
              <div className="space-y-3">
                {parseJsonField(scheme["Sources & References"]).map((source, i) => (
                  <a key={i} href={source} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#0271BC] hover:underline font-medium">
                    <ArrowUpRight className="w-4 h-4" />{source}
                  </a>
                ))}
              </div>
            ) : <p className="text-gray-500">No sources available.</p>}
          </div>

          {/* Feedback */}
          <div id="feedback" className="bg-white/80 rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Was this helpful?</h2>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} className="text-gray-300 hover:text-amber-400 transition-colors">
                  <Star className="w-7 h-7" />
                </button>
              ))}
            </div>
            <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white px-6 py-2.5 font-medium btn-press">
              Submit Feedback
            </button>
          </div>
        </section>

        {/* Right Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 space-y-6">
          <div className="sticky top-20">
            <div className="bg-white/80 rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
              <h3 className="font-bold text-gray-900 mb-3">News & Updates</h3>
              <div className="space-y-3">
                {[
                  { title: "Application deadline extended", date: "New deadline: 30 November 2023" },
                  { title: "New institutions added", date: "5 more IITs included" },
                  { title: "Webinar announcement", date: "Join Q&A on 15 October" },
                ].map((news, i) => (
                  <div key={i} className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                    <p className="text-sm font-medium text-gray-800">{news.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{news.date}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/80 rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-3">Share</h3>
              <div className="flex items-center gap-2">
                {[Mail, Share2].map((Icon, i) => (
                  <button key={i} className="p-2.5 rounded-full bg-gray-50 text-gray-600 hover:bg-blue-50 hover:text-[#0271BC] transition-colors border border-gray-100">
                    <Icon className="w-5 h-5" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Mobile Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 glass border-t px-4 py-3 z-40">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="p-2.5 rounded-full bg-gray-100 text-gray-700"><Share2 className="w-5 h-5" /></button>
            <button className="p-2.5 rounded-full bg-gray-100 text-gray-700"><Star className="w-5 h-5" /></button>
          </div>
          <button className="px-6 py-2.5 bg-gradient-to-r from-[#0271BC] to-[#1E90FF] text-white rounded-full font-medium btn-press">Apply Now</button>
        </div>
      </div>
    </div>
  );
}
