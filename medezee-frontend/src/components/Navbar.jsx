import { NavLink } from "react-router-dom"

const links = [
  { to: "/", label: "Home" },
  { to: "/medicine", label: "Medicine" },
  { to: "/symptoms", label: "Symptoms" },
  { to: "/hazard", label: "Hazards" },
]

function Navbar() {
  return (
    <nav className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-200/80">
            Smart Care Platform
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
            MedEzee
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/5 p-2 text-sm text-slate-300 shadow-[0_10px_35px_rgba(2,6,23,0.24)]">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 transition ${
                  isActive
                    ? "bg-gradient-to-r from-sky-500 to-cyan-400 text-slate-950"
                    : "hover:bg-white/10 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
