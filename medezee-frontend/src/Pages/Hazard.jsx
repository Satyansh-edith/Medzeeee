import { useMemo, useState } from "react"
import axios from "axios"

const hazardDefinitions = [
  {
    key: "air",
    title: "Air Quality",
    description: "Pollution, smoke, dust, or breathing-related exposure.",
    accent:
      "border-rose-400/40 bg-gradient-to-br from-rose-500/[0.18] via-rose-500/[0.08] to-slate-950/80 text-rose-100 shadow-[0_14px_36px_rgba(244,63,94,0.18)]",
    badge: "text-rose-200 bg-rose-400/15 border-rose-300/20",
    copy: "text-rose-100/80",
    item:
      "border-rose-300/20 bg-rose-950/30 text-rose-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
    keywords: [
      "air",
      "pollution",
      "aqi",
      "smog",
      "dust",
      "smoke",
      "breathing",
      "respiratory",
      "lungs",
    ],
  },
  {
    key: "weather",
    title: "Weather Stress",
    description: "Heat, humidity, cold, dehydration, or storm exposure.",
    accent:
      "border-amber-400/40 bg-gradient-to-br from-amber-500/[0.18] via-amber-500/[0.08] to-slate-950/80 text-amber-100 shadow-[0_14px_36px_rgba(245,158,11,0.18)]",
    badge: "text-amber-200 bg-amber-400/15 border-amber-300/20",
    copy: "text-amber-100/80",
    item:
      "border-amber-300/20 bg-amber-950/30 text-amber-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
    keywords: [
      "heat",
      "temperature",
      "humid",
      "humidity",
      "cold",
      "storm",
      "rain",
      "sun",
      "dehydration",
      "weather",
    ],
  },
  {
    key: "water",
    title: "Water and Sanitation",
    description: "Water contamination, hygiene, and infection spread risks.",
    accent:
      "border-cyan-400/40 bg-gradient-to-br from-cyan-500/[0.18] via-cyan-500/[0.08] to-slate-950/80 text-cyan-100 shadow-[0_14px_36px_rgba(34,211,238,0.18)]",
    badge: "text-cyan-200 bg-cyan-400/15 border-cyan-300/20",
    copy: "text-cyan-100/80",
    item:
      "border-cyan-300/20 bg-cyan-950/30 text-cyan-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
    keywords: [
      "water",
      "contamination",
      "sewage",
      "sanitation",
      "mosquito",
      "infection",
      "flood",
      "drinking",
    ],
  },
  {
    key: "population",
    title: "Population Exposure",
    description: "Sensitive groups, symptoms, and who should be cautious.",
    accent:
      "border-violet-400/40 bg-gradient-to-br from-violet-500/[0.18] via-violet-500/[0.08] to-slate-950/80 text-violet-100 shadow-[0_14px_36px_rgba(167,139,250,0.18)]",
    badge: "text-violet-200 bg-violet-400/15 border-violet-300/20",
    copy: "text-violet-100/80",
    item:
      "border-violet-300/20 bg-violet-950/30 text-violet-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
    keywords: [
      "children",
      "elderly",
      "asthma",
      "pregnant",
      "patients",
      "sensitive",
      "people",
      "risk",
      "symptoms",
    ],
  },
]

const precautionKeywords = [
  "avoid",
  "wear",
  "stay",
  "drink",
  "keep",
  "close",
  "monitor",
  "consult",
  "limit",
  "use",
]

function normalizeSentence(sentence) {
  return String(sentence || "")
    .replace(/^[\s\-*0-9.]+/, "")
    .trim()
}

function extractResponse(payload) {
  if (typeof payload === "string") {
    return payload
  }

  if (typeof payload?.response === "string") {
    return payload.response
  }

  if (typeof payload?.message === "string") {
    return payload.message
  }

  if (payload == null) {
    return ""
  }

  try {
    return JSON.stringify(payload)
  } catch {
    return String(payload)
  }
}

function splitResponse(text) {
  return String(text || "")
    .split(/\n+/)
    .flatMap((line) => line.split(/(?<=[.!?])\s+/))
    .map(normalizeSentence)
    .filter(Boolean)
}

function detectSeverity(text) {
  const normalized = String(text || "").toLowerCase()

  if (
    /(severe|dangerous|critical|emergency|hazardous|very high|extreme)/.test(
      normalized
    )
  ) {
    return {
      label: "High alert",
      tone: "text-rose-200 bg-rose-500/15 border-rose-300/25",
    }
  }

  if (/(moderate|elevated|caution|warning|watch)/.test(normalized)) {
    return {
      label: "Moderate alert",
      tone: "text-amber-200 bg-amber-500/15 border-amber-300/25",
    }
  }

  return {
    label: "General advisory",
    tone: "text-emerald-200 bg-emerald-500/15 border-emerald-300/25",
  }
}

function categorizeSentences(sentences) {
  const groups = hazardDefinitions.map((definition) => ({
    ...definition,
    items: [],
  }))

  const precautions = []
  const uncategorized = []

  sentences.forEach((sentence) => {
    const normalized = sentence.toLowerCase()

    if (precautionKeywords.some((keyword) => normalized.includes(keyword))) {
      precautions.push(sentence)
      return
    }

    const match = groups.find((definition) =>
      definition.keywords.some((keyword) => normalized.includes(keyword))
    )

    if (match) {
      match.items.push(sentence)
      return
    }

    uncategorized.push(sentence)
  })

  const activeGroups = groups.filter((group) => group.items.length > 0)

  if (!activeGroups.length && uncategorized.length) {
    activeGroups.push({
      key: "general",
      title: "General Conditions",
      description: "Primary hazard details extracted from the alert.",
      accent:
        "border-orange-400/40 bg-gradient-to-br from-orange-500/[0.18] via-orange-500/[0.08] to-slate-950/80 text-orange-100 shadow-[0_14px_36px_rgba(251,146,60,0.18)]",
      badge: "text-orange-200 bg-orange-400/15 border-orange-300/20",
      copy: "text-orange-100/80",
      item:
        "border-orange-300/20 bg-orange-950/30 text-orange-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
      items: uncategorized.slice(0, 3),
    })
  }

  return {
    activeGroups,
    precautions,
    summary: uncategorized.filter(
      (sentence) =>
        !activeGroups.some((group) => group.items.includes(sentence)) &&
        !precautions.includes(sentence)
    ),
  }
}

function Hazard() {
  const [city, setCity] = useState("")
  const [result, setResult] = useState("")

  const structuredAlert = useMemo(() => {
    const rawText = extractResponse(result)

    if (!rawText) {
      return null
    }

    const sentences = splitResponse(rawText)
    const severity = detectSeverity(rawText)
    const { activeGroups, precautions, summary } = categorizeSentences(sentences)

    return {
      severity,
      headline: sentences[0] || rawText,
      summary,
      activeGroups,
      precautions,
    }
  }, [city, result])

  const handleCheck = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/hazard/${city}`)

      setResult(extractResponse(response.data))
    } catch (error) {
      console.error(error)
      setResult("Error checking hazard")
    }
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <div className="glass-panel px-6 py-8 sm:px-8">
        <span className="section-label">Hazard watch</span>
        <h1 className="mt-5 text-4xl font-semibold text-white">
          Health Hazard Detection
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
          Check location-based environmental health risks in a more visible,
          alert-oriented layout that makes warnings stand out.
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

          <button onClick={handleCheck} className="primary-button">
            Check Hazard
          </button>
        </div>
      </div>

      <div className="rounded-[28px] border border-orange-400/20 bg-gradient-to-br from-slate-950/95 via-slate-950/80 to-orange-500/10 p-6 sm:p-8">
        <p className="text-sm uppercase tracking-[0.28em] text-orange-200/80">
          Alert panel
        </p>

        {structuredAlert ? (
          <div className="mt-5 space-y-5">
            <div className="result-card border-orange-400/30 bg-gradient-to-br from-orange-500/[0.12] via-orange-500/[0.05] to-slate-950/85">
              <div
                className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${structuredAlert.severity.tone}`}
              >
                {structuredAlert.severity.label}
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-orange-100">
                Environmental Health Alert
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-200 sm:text-base">
                {structuredAlert.headline}
              </p>
            </div>

            {structuredAlert.summary.length > 0 && (
              <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">
                  Additional context
                </p>
                <div className="mt-4 space-y-3">
                  {structuredAlert.summary.map((item) => (
                    <p
                      key={item}
                      className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm leading-7 text-slate-200"
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            )}

            <div className="grid gap-4">
              {structuredAlert.activeGroups.map((group) => (
                <article
                  key={group.key}
                  className={`rounded-[24px] border p-5 ${group.accent}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold">{group.title}</h3>
                      <p className={`mt-1 text-sm leading-6 ${group.copy}`}>
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <div
                        key={item}
                        className={`rounded-2xl border px-4 py-3 text-sm leading-7 ${group.item}`}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="rounded-[24px] border border-teal-400/20 bg-teal-500/[0.06] p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-200">
                Recommended precautions
              </p>
              {structuredAlert.precautions.length > 0 ? (
                <div className="mt-4 grid gap-3">
                  {structuredAlert.precautions.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-teal-300/20 bg-teal-950/30 px-4 py-3 text-sm leading-7 text-teal-50"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  No explicit precautions were detected in the response, so the
                  alert is shown as general environmental guidance.
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-5 rounded-[24px] border border-dashed border-orange-300/20 bg-orange-500/[0.04] p-6 text-sm leading-7 text-slate-400">
            Hazard details will appear here after you search for a city. The
            alert view is now designed to split the response into clearer
            sections, signal cards, and action items instead of one long block
            of text.
          </div>
        )}
      </div>
    </section>
  )
}

export default Hazard
