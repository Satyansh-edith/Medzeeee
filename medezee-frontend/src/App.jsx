import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Home from "./Pages/Home"
import Medicine from "./Pages/Medicine"
import Symptoms from "./Pages/Symptoms"
import Hazard from "./Pages/Hazard"

function App() {
  return (
    <Router>
      <div className="relative min-h-screen overflow-hidden text-neutral-200">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.14),transparent_42%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-24 h-[40rem] bg-[radial-gradient(circle_at_80%_20%,rgba(45,212,191,0.12),transparent_26%)]" />

        <Navbar />

        <main className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/medicine" element={<Medicine />} />
            <Route path="/symptoms" element={<Symptoms />} />
            <Route path="/hazard" element={<Hazard />} />
          </Routes>

        </main>
      </div>
    </Router>
  )
}

export default App
