import { useState } from "react"
import axios from "axios"

function Symptoms() {
  const [city, setCity] = useState("")
  const [symptoms, setSymptoms] = useState("")
  const [result, setResult] = useState("")

  const handleAnalyze = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/chat/${city}&${symptoms}`
      )

      const formatted = response.data.response
        .replaceAll("1.", "\n\n1.")
        .replaceAll("2.", "\n\n2.")
        .replaceAll("3.", "\n\n3.")
        .replaceAll("4.", "\n\n4.")
        .replaceAll("5.", "\n\n5.")

      setResult(formatted)
    } catch (error) {
      console.error(error)
      setResult("Error analyzing symptoms")
    }
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="glass-panel px-6 py-8 sm:px-8">
        <span className="section-label">AI symptom check</span>
        <h1 className="mt-5 text-4xl font-semibold text-white">
          Symptom Checker
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
          Enter your city and symptoms to get a structured medical guidance
          summary. The layout now separates inputs from the AI response more
          clearly.
        </p>

        <div className="mt-8 space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-200">
              City
            </span>
            <input
              type="text"
              placeholder="Enter your city"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              className="input-shell"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-200">
              Symptoms
            </span>
            <input
              type="text"
              placeholder="For example fever, cough, fatigue"
              value={symptoms}
              onChange={(event) => setSymptoms(event.target.value)}
              className="input-shell"
            />
          </label>

          <button onClick={handleAnalyze} className="primary-button">
            Analyze Symptoms
          </button>
        </div>
      </div>

      <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-950/95 via-slate-950/80 to-teal-500/10 p-6 sm:p-8">
        <p className="text-sm uppercase tracking-[0.28em] text-slate-400">
          Recommendation
        </p>

        {result ? (
          <div className="result-card mt-5 border-teal-400/20">
            <h2 className="text-xl font-semibold text-teal-200">
              AI Medical Recommendation
            </h2>
            <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-7 text-slate-200 sm:text-base">
              {result}
            </pre>
          </div>
        ) : (
          <div className="mt-5 rounded-[24px] border border-dashed border-white/10 bg-white/[0.03] p-6 text-sm leading-7 text-slate-400">
            The recommendation panel stays empty until you submit symptoms.
            Once available, the response is formatted in a larger card for
            easier reading.
          </div>
        )}
      </div>
    </section>
  )
}

export default Symptoms
