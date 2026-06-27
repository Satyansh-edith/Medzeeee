import { Link } from "react-router-dom"

const features = [
  {
    title: "Medicine Finder",
    tone: "from-sky-400/20 to-cyan-400/10 text-sky-200",
    copy: "Look up branded medicines and surface the generic alternative quickly, without hunting through multiple sites.",
  },
  {
    title: "Symptom Analysis",
    tone: "from-teal-400/20 to-emerald-400/10 text-teal-200",
    copy: "Describe what you are feeling and get structured AI guidance with location-aware medical context.",
  },
  {
    title: "Hazard Detection",
    tone: "from-amber-400/20 to-orange-400/10 text-amber-200",
    copy: "Check environmental conditions in your city and spot health risks before they become urgent.",
  },
]

function Home() {
  return (
    <div className="space-y-10 pb-10 pt-4">
      <section className="glass-panel relative overflow-hidden px-6 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.22),transparent_56%)] lg:block" />

        <div className="relative grid gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:items-end">
          <div className="max-w-3xl space-y-6">
            <span className="section-label">AFFORDABLE HEALTH FOR EVERYONE</span>
            <h2 className="hero-title">
              MEDEZEE
            </h2>
            <p className="hero-copy max-w-2xl">
              Discover Generic medicines, analyze symptoms with AI, and track
              environmental hazards in one place. The experience now leans into
              clearer hierarchy, better contrast, and more confidence.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link to="/medicine" className="primary-button">
                Find Medicines
              </Link>
              <Link to="/symptoms" className="secondary-button">
                Check Symptoms
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <div className="rounded-[24px] border border-white/10 bg-slate-950/70 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                Use Cases
              </p>
              <p className="mt-3 text-3xl font-semibold text-white">3</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Focused tools for medicines, symptoms, and hazard awareness.
              </p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-slate-950/60 p-5 sm:col-span-2 lg:col-span-1">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                Project Goal
              </p>
              <p className="mt-3 text-lg font-medium text-white">
                Reduce friction at every step
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Make the process of procuring medical information quick and reliable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="group rounded-[28px] border border-white/10 bg-slate-950/55 p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-slate-900/75"
          >
            <div
              className={`inline-flex rounded-full bg-gradient-to-r px-4 py-2 text-sm font-medium ${feature.tone}`}
            >
              {feature.title}
            </div>
            <h3 className="mt-5 text-2xl font-semibold text-white">
              {feature.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              {feature.copy}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel px-6 py-8 sm:px-8">
          <span className="section-label">Why this feels better</span>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold text-white">
                Better visual rhythm
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                Larger headings, softer backgrounds, and more deliberate spacing
                make the pages easier to scan.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">
                More focused interactions
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                Inputs, buttons, and result cards now share the same design
                language instead of feeling like isolated pieces.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[28px] border border-cyan-400/20 bg-gradient-to-br from-sky-500/10 via-slate-950/80 to-teal-400/10 px-6 py-8 sm:px-8">
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-200">
            Quick start
          </p>
          <p className="mt-4 text-2xl font-semibold text-white">
            Jump directly into the workflow you need.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/hazard" className="secondary-button">
              View Hazards
            </Link>
            <Link to="/medicine" className="primary-button">
              Open Tooling
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
