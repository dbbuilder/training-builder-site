export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden">
      {/* Animated background grid */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
      </div>

      {/* Gradient orbs */}
      <div className="fixed top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="fixed bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-violet-600/20 blur-[120px]" />

      {/* Navigation */}
      <nav className="relative z-50 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
            </div>
            <span className="text-lg font-medium tracking-tight">Training Builder</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#process" className="text-sm text-white/60 hover:text-white transition-colors">Process</a>
            <a href="#outputs" className="text-sm text-white/60 hover:text-white transition-colors">Outputs</a>
            <a href="#pricing" className="text-sm text-white/60 hover:text-white transition-colors">Pricing</a>
            <a
              href="https://training-builder-ui.servicevision.io/wizard"
              className="text-sm px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 transition-all"
            >
              Launch App
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 pt-24 pb-32 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white/70">Powered by Claude, GPT-4, Gemini</span>
            </div>
          </div>

          {/* Main headline */}
          <h1 className="text-center">
            <span className="block text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-4">
              Your expertise,
            </span>
            <span className="block text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                amplified into courses
              </span>
            </span>
          </h1>

          <p className="mt-8 text-center text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
            Define an outline. AI generates book chapters, exercises, quizzes,
            PowerPoints, and instructor materials. Iteratively refined.
            Consistently styled. Professional quality.
          </p>

          {/* CTA */}
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://training-builder-ui.servicevision.io/wizard"
              className="group relative px-8 py-4 rounded-xl font-medium text-center overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 transition-transform group-hover:scale-105" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-indigo-500 to-violet-500" />
              <span className="relative flex items-center justify-center gap-2">
                Start Building
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </a>
            <a
              href="#process"
              className="px-8 py-4 rounded-xl font-medium text-center border border-white/20 hover:bg-white/5 transition-colors"
            >
              See the process
            </a>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <Stat number="7" label="document types" />
            <Stat number="~$3" label="per 20-chapter course" />
            <Stat number="0" label="platform fees" />
          </div>
        </div>
      </section>

      {/* Visual demo section */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Browser chrome */}
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="max-w-md mx-auto h-6 rounded-md bg-white/10 flex items-center justify-center text-xs text-white/40">
                    training-builder-ui.servicevision.io/wizard
                  </div>
                </div>
              </div>

              {/* Content area */}
              <div className="p-8 grid md:grid-cols-2 gap-8">
                {/* Input side */}
                <div className="space-y-4">
                  <div className="text-xs uppercase tracking-wider text-indigo-400 font-medium">You provide</div>
                  <div className="space-y-3">
                    <InputBlock icon="📝" text="Course name & description" />
                    <InputBlock icon="📋" text="Chapter titles" />
                    <InputBlock icon="🎯" text="Learning objectives" />
                    <InputBlock icon="🔑" text="Your API key" />
                  </div>
                </div>

                {/* Arrow */}
                <div className="hidden md:flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-600/20 to-violet-600/20 flex items-center justify-center">
                    <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>

                {/* Output side */}
                <div className="space-y-4 md:col-start-2">
                  <div className="text-xs uppercase tracking-wider text-emerald-400 font-medium">AI generates</div>
                  <div className="space-y-3">
                    <OutputBlock icon="📊" text="PowerPoint presentations" count="25-40 slides each" />
                    <OutputBlock icon="📖" text="Book chapters" count="12-20 pages each" />
                    <OutputBlock icon="✏️" text="Hands-on exercises" count="4-6 per chapter" />
                    <OutputBlock icon="❓" text="Q&A / FAQ documents" count="10-15 questions" />
                    <OutputBlock icon="📝" text="Assessment quizzes" count="with answer keys" />
                    <OutputBlock icon="📋" text="Topic summaries" count="key takeaways" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process section */}
      <section id="process" className="relative z-10 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Not just generation.{" "}
              <span className="text-white/40">Iterative refinement.</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Multi-pass generation with style guides ensures professional, consistent output
              across all documents.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <ProcessCard
              number="01"
              title="Style-Driven"
              description="Define voice, tone, and formatting once. Every document maintains consistency—from casual workshops to corporate training."
              accent="from-indigo-500 to-indigo-600"
            />
            <ProcessCard
              number="02"
              title="Outline-Based"
              description="Start with structure. AI expands each topic into comprehensive materials while respecting your curriculum flow."
              accent="from-violet-500 to-violet-600"
            />
            <ProcessCard
              number="03"
              title="Multi-Pass Quality"
              description="Content is generated, reviewed, and refined automatically. Like having an editor built into the process."
              accent="from-purple-500 to-purple-600"
            />
          </div>
        </div>
      </section>

      {/* Outputs grid */}
      <section id="outputs" className="relative z-10 py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything you need to teach
            </h2>
            <p className="text-white/50">
              One outline generates a complete course package
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <OutputCard
              title="PowerPoint Slides"
              description="Structured presentations with speaker notes, modern layouts, and visual hierarchy"
              icon={<SlidesIcon />}
            />
            <OutputCard
              title="Book Chapters"
              description="Comprehensive written content suitable for student handouts or course textbooks"
              icon={<BookIcon />}
            />
            <OutputCard
              title="Practical Exercises"
              description="Step-by-step activities that reinforce learning through hands-on practice"
              icon={<ExerciseIcon />}
            />
            <OutputCard
              title="Quizzes & Tests"
              description="Assessment questions with answer keys and scoring guidance"
              icon={<QuizIcon />}
            />
            <OutputCard
              title="Q&A Documents"
              description="Anticipated questions and thorough answers for instructor preparation"
              icon={<QAIcon />}
            />
            <OutputCard
              title="Topic Summaries"
              description="Quick reference guides highlighting key concepts and takeaways"
              icon={<SummaryIcon />}
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative z-10 py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden">
            <div className="p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-sm mb-4">
                  Bring Your Own Key
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">
                  $0 platform fee
                </h2>
                <p className="text-white/50">
                  You pay only for the AI tokens you use, directly to your provider
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <PriceCard provider="Claude 3.5 Haiku" price="~$3" note="per 20-chapter course" />
                <PriceCard provider="GPT-4o Mini" price="~$2" note="per 20-chapter course" />
                <PriceCard provider="Gemini Flash" price="~$2" note="per 20-chapter course" />
              </div>

              <div className="text-center">
                <a
                  href="https://training-builder-ui.servicevision.io/wizard"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-medium bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 transition-colors"
                >
                  Create Your First Course
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future section */}
      <section className="relative z-10 py-24 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 text-violet-400 text-sm mb-6">
            Coming Soon
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Upload your existing content
          </h2>
          <p className="text-white/50 mb-8 max-w-xl mx-auto">
            Soon you'll be able to upload documents, presentations, and notes.
            AI will structure and expand them into complete courses,
            combining your materials with broader knowledge.
          </p>
          <div className="flex justify-center gap-4">
            <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white/60">
              PDF Upload
            </div>
            <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white/60">
              PPTX Import
            </div>
            <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white/60">
              Document Analysis
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <span className="text-sm text-white/60">Training Builder</span>
          </div>
          <div className="text-sm text-white/40">
            Built with Next.js, deployed on Vercel
          </div>
        </div>
      </footer>
    </div>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
        {number}
      </div>
      <div className="text-sm text-white/40 mt-1">{label}</div>
    </div>
  );
}

function InputBlock({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5 border border-white/10">
      <span className="text-lg">{icon}</span>
      <span className="text-sm text-white/70">{text}</span>
    </div>
  );
}

function OutputBlock({ icon, text, count }: { icon: string; text: string; count: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
      <span className="text-lg">{icon}</span>
      <div className="flex-1 min-w-0">
        <div className="text-sm text-white/90">{text}</div>
        <div className="text-xs text-emerald-400/70">{count}</div>
      </div>
    </div>
  );
}

function ProcessCard({ number, title, description, accent }: { number: string; title: string; description: string; accent: string }) {
  return (
    <div className="group p-6 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
      <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-r ${accent} text-sm font-mono font-bold mb-4`}>
        {number}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-white/50 leading-relaxed">{description}</p>
    </div>
  );
}

function OutputCard({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) {
  return (
    <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-3 text-indigo-400">
        {icon}
      </div>
      <h3 className="font-medium mb-1">{title}</h3>
      <p className="text-sm text-white/50">{description}</p>
    </div>
  );
}

function PriceCard({ provider, price, note }: { provider: string; price: string; note: string }) {
  return (
    <div className="p-4 rounded-lg bg-white/5 border border-white/10 text-center">
      <div className="text-sm text-white/60 mb-1">{provider}</div>
      <div className="text-2xl font-bold">{price}</div>
      <div className="text-xs text-white/40">{note}</div>
    </div>
  );
}

// Icons
function SlidesIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  );
}

function ExerciseIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
    </svg>
  );
}

function QuizIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function QAIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
    </svg>
  );
}

function SummaryIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
  );
}
