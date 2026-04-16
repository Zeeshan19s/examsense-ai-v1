import Link from "next/link";
import { ArrowRight, Sparkles, BarChart2, TrendingUp, PieChart, FolderOpen, Shield } from "lucide-react";

const features = [
  {
    icon: <Sparkles size={20} className="text-primary-light" />,
    title: "AI Question Answering",
    description: "Ask anything from your syllabus. Get precise answers grounded in your uploaded materials via RAG technology.",
  },
  {
    icon: <BarChart2 size={20} className="text-primary-light" />,
    title: "Past Paper Analytics",
    description: "Understand which topics appear most frequently. Visualize unit distributions and difficulty levels over time.",
  },
  {
    icon: <TrendingUp size={20} className="text-primary-light" />,
    title: "Trend Prediction",
    description: "ML models forecast which topics are likely to appear next, based on historical patterns from past papers.",
  },
  {
    icon: <PieChart size={20} className="text-primary-light" />,
    title: "Topic Distribution",
    description: "Interactive charts break down every subject by unit, making preparation gaps immediately visible.",
  },
  {
    icon: <FolderOpen size={20} className="text-primary-light" />,
    title: "Material Management",
    description: "Upload PDFs, organize by subject and year, and access everything in a clean, searchable library.",
  },
  {
    icon: <Shield size={20} className="text-primary-light" />,
    title: "Role-Based Access",
    description: "Admins manage content and users. Students get a personalized study experience with their own analytics.",
  },
];

const steps = [
  { num: "01", title: "Upload", desc: "Add past question papers and study materials as PDFs to your subject library." },
  { num: "02", title: "Analyze", desc: "ExamSense processes and indexes content, extracting topic, unit, and difficulty metadata." },
  { num: "03", title: "Ask", desc: "Chat with the AI referencing specific materials. Get sourced, accurate answers instantly." },
  { num: "04", title: "Predict", desc: "Review trend charts and predictions to focus study time on highest-yield topics." },
];

const stats = [
  { num: "12K+", label: "Questions Analyzed" },
  { num: "340+", label: "Study Materials" },
  { num: "98%", label: "Prediction Accuracy" },
  { num: "2.1K", label: "Students Enrolled" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Nav */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-16 py-5 border-b border-border bg-bg/85 backdrop-blur-md">
        <span className="font-display text-xl font-extrabold gradient-text">ExamSense AI</span>
        <div className="flex gap-8">
          {["Features", "Analytics", "Pricing", "Docs"].map((item) => (
            <a key={item} href="#" className="text-sm font-medium text-text-muted hover:text-text transition-colors">
              {item}
            </a>
          ))}
        </div>
        <div className="flex gap-3">
          <Link href="/auth/login" className="px-4 py-2 text-sm font-medium border border-border rounded-lg text-text hover:border-primary-light hover:text-primary-light transition-all">
            Sign In
          </Link>
          <Link href="/auth/register" className="px-4 py-2 text-sm font-medium rounded-lg text-white bg-primary-gradient hover:opacity-90 hover:-translate-y-px transition-all shadow-[0_4px_20px_rgba(124,58,237,0.3)]">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative text-center px-16 pt-28 pb-20 overflow-hidden">
        <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse,rgba(124,58,237,0.18)_0%,transparent_70%)] pointer-events-none" />
        <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/25 rounded-full text-xs text-[#a78bfa] font-semibold uppercase tracking-widest mb-7">
          ✦ Now in Beta – Limited Access
        </div>
        <h1 className="animate-fade-up font-display text-[64px] font-extrabold leading-[1.08] tracking-tight mb-5">
          AI-Powered<br />
          <span className="gradient-text">Academic Intelligence</span>
        </h1>
        <p className="animate-fade-up animate-fade-up-1 text-lg text-text-muted max-w-xl mx-auto mb-10 leading-relaxed">
          Upload past papers, get AI-driven insights, predict exam trends, and master your subjects with RAG-powered question answering.
        </p>
        <div className="animate-fade-up animate-fade-up-2 flex justify-center gap-4">
          <Link href="/auth/register" className="flex items-center gap-2 px-7 py-3.5 text-[15px] font-medium rounded-lg text-white bg-primary-gradient hover:opacity-90 hover:-translate-y-px transition-all shadow-[0_8px_24px_rgba(124,58,237,0.35)]">
            Start for Free <ArrowRight size={16} />
          </Link>
          <Link href="/dashboard" className="flex items-center gap-2 px-7 py-3.5 text-[15px] font-medium border border-border rounded-lg text-text hover:border-primary-light hover:text-primary-light transition-all">
            View Demo
          </Link>
        </div>
      </section>

      {/* Stats bar */}
      <div className="flex mx-16 border-t border-b border-border">
        {stats.map((s, i) => (
          <div key={i} className={`flex-1 text-center py-7 ${i < stats.length - 1 ? "border-r border-border" : ""}`}>
            <div className="font-display text-3xl font-extrabold gradient-text">{s.num}</div>
            <div className="text-sm text-text-muted mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Features */}
      <section className="px-16 py-20">
        <div className="text-xs font-bold text-[#a78bfa] uppercase tracking-widest mb-3">Capabilities</div>
        <h2 className="font-display text-4xl font-extrabold tracking-tight mb-4">Everything you need to excel</h2>
        <p className="text-text-muted text-base max-w-lg leading-relaxed">
          ExamSense combines RAG retrieval with academic analytics to give you an unfair advantage.
        </p>
        <div className="grid grid-cols-3 gap-4 mt-12">
          {features.map((f, i) => (
            <div key={i} className={`bg-card border border-border rounded-2xl p-7 hover:border-primary/40 hover:-translate-y-1 transition-all cursor-default animate-fade-up animate-fade-up-${(i % 3) + 1}`}>
              <div className="w-11 h-11 rounded-xl bg-primary/12 flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="font-display text-base font-bold mb-2">{f.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="px-16 py-0 pb-20">
        <div className="text-xs font-bold text-[#a78bfa] uppercase tracking-widest mb-3">Workflow</div>
        <h2 className="font-display text-4xl font-extrabold tracking-tight mb-12">Simple four-step process</h2>
        <div className="flex">
          {steps.map((s, i) => (
            <div key={i} className={`flex-1 ${i > 0 ? "pl-8 border-l border-border" : ""} ${i < steps.length - 1 ? "pr-8" : ""}`}>
              <div className="font-display text-5xl font-extrabold text-primary/15 leading-none mb-3">{s.num}</div>
              <h3 className="font-display text-base font-bold mb-2">{s.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="mx-16 mb-20 rounded-2xl bg-[linear-gradient(135deg,rgba(109,40,217,0.2),rgba(79,70,229,0.15))] border border-primary/30 p-16 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[radial-gradient(circle,rgba(124,58,237,0.15),transparent_70%)]" />
        <h2 className="font-display text-4xl font-extrabold mb-4 relative z-10">Ready to study smarter?</h2>
        <p className="text-text-muted text-base mb-7 relative z-10">Join 2,100+ students already using ExamSense AI to prepare more effectively.</p>
        <Link href="/auth/register" className="inline-flex items-center gap-2 px-7 py-3.5 text-[15px] font-medium rounded-lg text-white bg-primary-gradient hover:opacity-90 transition-all shadow-[0_8px_24px_rgba(124,58,237,0.35)] relative z-10">
          Create Free Account <ArrowRight size={16} />
        </Link>
      </div>

      {/* Footer */}
      <footer className="flex items-center justify-between px-16 py-7 border-t border-border">
        <span className="font-display text-lg font-extrabold gradient-text">ExamSense AI</span>
        <p className="text-sm text-text-muted">© 2025 ExamSense AI. Built for students, by engineers.</p>
        <div className="flex gap-6 text-sm text-text-muted">
          <a href="#" className="hover:text-text transition-colors">Privacy</a>
          <a href="#" className="hover:text-text transition-colors">Terms</a>
          <a href="#" className="hover:text-text transition-colors">Contact</a>
        </div>
      </footer>
    </div>
  );
}
