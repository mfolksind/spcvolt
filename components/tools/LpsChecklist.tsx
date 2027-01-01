"use client";

import Link from "next/link";
import { useState } from "react";

const questions = [
  { id: "tall", text: "The structure is taller than the buildings or trees around it, or stands on open or high ground.", weight: 1 },
  { id: "people", text: "Many people use it at once (hospital, school, mall, office tower, housing society).", weight: 2 },
  { id: "services", text: "It runs services that must not stop (data centre, telecom, hospital, utility, control room).", weight: 2 },
  { id: "hazard", text: "It stores or handles flammable or explosive materials (fuel, gas, chemicals).", weight: 2 },
  { id: "electronics", text: "It has costly or sensitive electronics, drives or automation.", weight: 1 },
  { id: "solar", text: "It has rooftop solar, antennas or other metal on the roof.", weight: 1 },
  { id: "lines", text: "Power or telecom lines come in overhead.", weight: 1 },
  { id: "storms", text: "Thunderstorms are common in the area.", weight: 1 },
  { id: "none", text: "It has no lightning protection system today, or the existing one has not been tested recently.", weight: 1 },
];

export default function LpsChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const score = questions.reduce((s, q) => s + (checked[q.id] ? q.weight : 0), 0);
  const high = questions.some((q) => q.weight === 2 && checked[q.id]);
  const level = high || score >= 4 ? "high" : score >= 2 ? "medium" : "low";
  const text = {
    high: "A full lightning risk assessment to IEC 62305-2 is strongly advised before you finalise the design.",
    medium: "A lightning risk assessment to IEC 62305-2 is advised. Protection is likely to be worthwhile.",
    low: "Your answers show fewer risk factors. A quick assessment will confirm whether protection is needed.",
  }[level];

  return (
    <div className="split" style={{ alignItems: "start" }}>
      <div className="card">
        <p className="muted small">Tick everything that applies to your building or site.</p>
        {questions.map((q) => (
          <label key={q.id} className="check-item">
            <input type="checkbox" checked={!!checked[q.id]} onChange={(e) => setChecked({ ...checked, [q.id]: e.target.checked })} />
            <span>{q.text}</span>
          </label>
        ))}
      </div>
      <div>
        <div className="result" aria-live="polite">
          <p>Your result</p>
          <p className="big">{level === "high" ? "Higher risk" : level === "medium" ? "Some risk" : "Lower risk"}</p>
          <p>{text}</p>
        </div>
        <p className="note">
          This checklist is a guide to the risk factors that IEC 62305-2 considers. It is not a risk calculation. An
          engineer should carry out the assessment and choose the protection level.
        </p>
        <div className="btn-row">
          <Link href="/quote?product=Lightning%20risk%20assessment" className="btn btn-primary">Ask for an assessment</Link>
          <Link href="/earthing-lps/ese-lightning-arrester" className="btn btn-ghost">ESE lightning arrester</Link>
        </div>
      </div>
    </div>
  );
}
