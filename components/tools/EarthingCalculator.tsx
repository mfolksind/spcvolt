"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const electrodes = [
  { id: "e48", label: "SPC earthing electrode, 48 mm", d: 48 },
  { id: "e58", label: "SPC earthing electrode, 58 mm", d: 58 },
  { id: "r14", label: "SPC earthing rod, 14 mm", d: 14 },
  { id: "r17", label: "SPC earthing rod, 17 mm", d: 17 },
];

/**
 * Resistance of one vertical rod or pipe electrode, IS 3043:
 * R = (100 ρ / 2π L) · ln(4L / d), with ρ in Ω·m and L, d in cm.
 */
function rodResistance(rho: number, lengthM: number, diaMm: number) {
  const L = lengthM * 100;
  const d = diaMm / 10;
  return ((100 * rho) / (2 * Math.PI * L)) * Math.log((4 * L) / d);
}

export default function EarthingCalculator() {
  const [rho, setRho] = useState("100");
  const [target, setTarget] = useState("2");
  const [electrode, setElectrode] = useState("e48");
  const [length, setLength] = useState("3");

  const result = useMemo(() => {
    const r = parseFloat(rho);
    const t = parseFloat(target);
    const L = parseFloat(length);
    const e = electrodes.find((x) => x.id === electrode);
    if (!e || !(r > 0) || !(t > 0) || !(L > 0)) return null;
    const single = rodResistance(r, L, e.d);
    const pits = Math.max(1, Math.ceil(single / t));
    return { single, pits, combined: single / pits };
  }, [rho, target, electrode, length]);

  return (
    <div className="split" style={{ alignItems: "start" }}>
      <form className="form card" onSubmit={(e) => e.preventDefault()}>
        <label className="field">
          Soil resistivity (Ω·m)
          <input type="number" min="1" step="any" inputMode="decimal" value={rho} onChange={(e) => setRho(e.target.value)} />
          <span className="hint">Measure it on site with a soil resistivity test (Wenner four-pin method) for a reliable result.</span>
        </label>
        <label className="field">
          Target earth resistance (Ω)
          <input type="number" min="0.1" step="any" inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} />
          <span className="hint">Use the value your design, standard or approving authority asks for.</span>
        </label>
        <div className="form-row">
          <label className="field">
            Electrode
            <select value={electrode} onChange={(e) => setElectrode(e.target.value)}>
              {electrodes.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.label}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            Length
            <select value={length} onChange={(e) => setLength(e.target.value)}>
              <option value="1">1 m</option>
              <option value="2">2 m</option>
              <option value="3">3 m</option>
            </select>
          </label>
        </div>
      </form>
      <div>
        {result ? (
          <div className="result" aria-live="polite">
            <p>Estimated earth pits needed</p>
            <p className="big">{result.pits}</p>
            <p>
              One electrode: about {result.single.toFixed(1)} Ω. With {result.pits} pits in parallel: about{" "}
              {result.combined.toFixed(2)} Ω.
            </p>
          </div>
        ) : (
          <div className="result">
            <p>Enter soil resistivity and a target resistance to see an estimate.</p>
          </div>
        )}
        <p className="note">
          This is a first estimate, not a design. It uses the IS 3043 formula for a single rod or pipe electrode in
          uniform soil, and assumes pits are spaced at least twice the electrode length apart. Closer spacing, layered
          soil and seasonal drying need more pits. SPC chemical earthing compound helps lower and stabilise resistance.
          Ask our engineers to check your design.
        </p>
        <div className="btn-row">
          <Link href="/quote?product=Earthing%20pits" className="btn btn-primary">Get a quote for this</Link>
          <Link href="/earthing-lps/chemical-earthing-compound" className="btn btn-ghost">Earthing compound</Link>
        </div>
      </div>
    </div>
  );
}
