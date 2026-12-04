
import {
  BookOpen,
  Brain,
  Mic,
  Headphones,
  BookText,
  ClipboardCheck,
  GraduationCap,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const modules = [
  {
    title: "Vocabulary",
    description: "Build your English vocabulary.",
    icon: BookText,
  },
  {
    title: "Grammar",
    description: "Understand English grammar.",
    icon: Brain,
  },
  {
    title: "Speaking",
    description: "Practice everyday conversations.",
    icon: Mic,
  },
  {
    title: "Reading",
    description: "Improve reading comprehension.",
    icon: BookOpen,
  },
  {
    title: "Listening",
    description: "Train your listening skills.",
    icon: Headphones,
  },
  {
    title: "Quiz & Progress",
    description: "Test your knowledge and progress.",
    icon: ClipboardCheck,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F8FC]">
      <header className="bg-[#101D35] px-6 py-5 text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-3">
          <GraduationCap
            size={32}
            className="text-[#19C6D2]"
          />
          <div>
            <h1 className="text-xl font-bold">
              EnglishTech Academy
            </h1>
            <p className="text-xs text-slate-300">
              Learn English. Practice Daily. Grow Digitally.
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-3xl bg-gradient-to-r from-[#101D35] to-[#1677E8] p-8 text-white md:p-12">
          <div className="flex items-center gap-2 text-sm text-cyan-200">
            <Sparkles size={18} />
            Welcome to EnglishTech Academy
          </div>

          <h2 className="mt-5 max-w-2xl text-4xl font-bold leading-tight md:text-5xl">
            Learn English.
            <span className="block text-[#19C6D2]">
              Grow without limits.
            </span>
          </h2>

          <p className="mt-5 max-w-xl leading-7 text-blue-100">
            Tingkatkan kemampuan Bahasa Inggris melalui
            pembelajaran praktis, materi interaktif,
            dan latihan setiap hari.
          </p>

          <button className="mt-8 flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#101D35]">
            Start Learning
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="mb-7 mt-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#1677E8]">
            Learning Modules
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#101D35]">
            Explore Your Learning Path
          </h2>

          <p className="mt-2 text-slate-500">
            Pilih materi yang ingin kamu pelajari.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => {
            const Icon = module.icon;

            return (
              <div
                key={module.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#1677E8]">
                  <Icon size={25} />
                </div>

                <h3 className="text-xl font-bold text-[#101D35]">
                  {module.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {module.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#1677E8]">
                  Explore Module
                  <ArrowRight size={16} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-slate-200 px-6 py-8 text-center text-sm text-slate-500">
        © 2026 EnglishTech Academy. All rights reserved.
      </footer>
    </main>
  );
}
