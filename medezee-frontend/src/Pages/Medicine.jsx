import { useState } from "react"
import axios from "axios"

function Medicine() {
  const [medicine, setMedicine] = useState("")
  const [result, setResult] = useState("")

  const handleSearch = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/genericMedicines/${medicine.trim()}`
      )

      setResult(response.data.generic)
    } catch (error) {
      console.error(error)
      setResult("Error fetching medicine data")
    }
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="glass-panel px-6 py-8 sm:px-8">
        <span className="section-label">Medicine lookup</span>
        <h1 className="mt-5 text-4xl font-semibold text-white">
          Generic Medicine Finder
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
          Search branded medicines and surface generic alternatives in a cleaner
          workspace built for quick scanning.
        </p>

        <div className="mt-8 space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-200">
              Branded medicine name
            </span>
            <input
              type="text"
              placeholder="Enter branded medicine, for example Crocin"
              value={medicine}
              onChange={(event) => setMedicine(event.target.value)}
              className="input-shell"
            />
          </label>

          <button onClick={handleSearch} className="primary-button">
            Search Medicine
          </button>
        </div>
      </div>

      <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-950/95 via-slate-950/80 to-sky-500/10 p-6 sm:p-8">
        <p className="text-sm uppercase tracking-[0.28em] text-slate-400">
          Result
        </p>

        {result ? (
          <div className="result-card mt-5 border-sky-400/20">
            <h2 className="text-xl font-semibold text-sky-200">
              Generic Alternative
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-200 sm:text-base">
              {result}
            </p>
          </div>
        ) : (
          <div className="mt-5 rounded-[24px] border border-dashed border-white/10 bg-white/[0.03] p-6 text-sm leading-7 text-slate-400">
            Your result will appear here after a search. This area is styled to
            keep the answer distinct from the form and easier to read.
          </div>
        )}
      </div>
    </section>
  )
}

export default Medicine
