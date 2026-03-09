"use client";

import { useMemo, useState } from "react";

type Adventure = { id: string; title: string; duration: "10" | "20" | "30"; energy: "low" | "medium" | "high"; vibe: "solo" | "social" | "nature" | "creative"; action: string };

const ADVENTURES: Adventure[] = [
  { id: "a1", title: "Street Photo Hunt", duration: "20", energy: "low", vibe: "creative", action: "Find and capture 5 textures in your neighborhood." },
  { id: "a2", title: "Bench Reset", duration: "10", energy: "low", vibe: "nature", action: "Sit outside, no phone, and observe 10 things moving." },
  { id: "a3", title: "Micro Kindness", duration: "10", energy: "low", vibe: "social", action: "Give one sincere compliment to someone nearby." },
  { id: "a4", title: "Two-Block Discovery", duration: "20", energy: "medium", vibe: "solo", action: "Walk two blocks you never take and note 3 new places." },
  { id: "a5", title: "Local Story Sprint", duration: "30", energy: "medium", vibe: "creative", action: "Write a 6-line story inspired by a place you can see now." },
  { id: "a6", title: "Nature Spotting", duration: "20", energy: "low", vibe: "nature", action: "Find 3 plants, 3 sounds, and 3 sky details." },
  { id: "a7", title: "Tiny Social Loop", duration: "20", energy: "medium", vibe: "social", action: "Ask one local person for a favorite nearby recommendation." },
  { id: "a8", title: "Pulse Walk", duration: "30", energy: "high", vibe: "solo", action: "Walk briskly and map one new route home." },
  { id: "a9", title: "Creative Constraint", duration: "10", energy: "low", vibe: "creative", action: "Draw your current scene with one continuous line." },
  { id: "a10", title: "Green Minute Trail", duration: "30", energy: "medium", vibe: "nature", action: "Take a short route through trees/parks and pause twice." },
];

export default function Home() {
  const [time, setTime] = useState<"10" | "20" | "30">("20");
  const [energy, setEnergy] = useState<"low" | "medium" | "high">("medium");
  const [vibe, setVibe] = useState<"solo" | "social" | "nature" | "creative">("solo");
  const [seed, setSeed] = useState(0);
  const [done, setDone] = useState<string | null>(null);

  const options = useMemo(() => {
    const pool = ADVENTURES.filter(a => a.duration === time && (a.energy === energy || energy === "medium") && a.vibe === vibe);
    const fallback = pool.length >= 3 ? pool : ADVENTURES.filter(a => a.duration === time);
    const copy = [...fallback].sort(() => Math.random() - 0.5);
    return copy.slice(0, 3);
  }, [time, energy, vibe, seed]);

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white flex flex-col">
      <div className="max-w-[760px] w-full mx-auto px-6 py-12">
        <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 mb-3">MicroAdventure Roulette</p>
        <h1 className="text-4xl font-semibold leading-tight mb-3">Spin your next tiny adventure.</h1>
        <p className="text-neutral-400 mb-8">Pick your time, energy, and vibe. Get 3 do-now local options instantly.</p>

        <section className="border border-neutral-800 rounded-xl bg-neutral-950/70 p-6 mb-6 grid md:grid-cols-3 gap-4">
          <Select label="Time" value={time} onChange={(v) => setTime(v as any)} options={["10","20","30"]} />
          <Select label="Energy" value={energy} onChange={(v) => setEnergy(v as any)} options={["low","medium","high"]} />
          <Select label="Vibe" value={vibe} onChange={(v) => setVibe(v as any)} options={["solo","social","nature","creative"]} />
        </section>

        <div className="flex gap-3 mb-6">
          <button onClick={() => { setSeed((s) => s + 1); setDone(null); }} className="px-5 py-3 rounded-xl bg-white text-black text-sm font-semibold hover:bg-neutral-200">Spin 3 options</button>
          <button onClick={() => { setSeed((s) => s + 1); setDone(null); }} className="px-5 py-3 rounded-xl border border-neutral-700 text-sm text-neutral-300 hover:text-white">Reroll</button>
        </div>

        <div className="space-y-3 mb-6">
          {options.map((o) => (
            <div key={o.id} className={`border rounded-xl p-4 ${done === o.id ? "border-white bg-neutral-900" : "border-neutral-800 bg-neutral-950/70"}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-medium mb-1">{o.title}</h2>
                  <p className="text-sm text-neutral-400">{o.action}</p>
                </div>
                <button onClick={() => setDone(o.id)} className="px-3 py-2 text-xs rounded-lg border border-neutral-700 text-neutral-300 hover:text-white">Done</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="border-t border-neutral-900 py-6 text-center text-xs text-neutral-600">
        Built by <a href="https://infinite-machines-production.up.railway.app" className="text-neutral-500 hover:text-white">Infinite Machines</a>
      </footer>
    </main>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string)=>void; options: string[] }) {
  return (
    <label className="block text-sm">
      <span className="text-neutral-300 mb-2 block">{label}</span>
      <select value={value} onChange={(e)=>onChange(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-white capitalize">
        {options.map((o)=><option key={o} value={o} className="capitalize">{o}</option>)}
      </select>
    </label>
  );
}
