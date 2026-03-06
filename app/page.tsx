"use client";

import { useState, useEffect } from "react";
import { roadmapData, roadmapMetaData } from "./roadmapData";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Brain, Sword, Shield, Network, ScrollText, Gem,
  CheckCircle2, Trophy, Zap, Lock, Cpu, Star,
} from "lucide-react";

// ── One icon per phase, no per-phase colour — accent only ─────────
const PHASE_ICON: Record<string, React.ElementType> = {
  "phase-0": Brain,
  "phase-1": Sword,
  "phase-2": Shield,
  "phase-3": Network,
  "phase-4": ScrollText,
  "phase-5": Gem,
};

// ── Player rank ───────────────────────────────────────────────────
function getRank(pct: number) {
  if (pct < 10) return { label: "Unranked", Icon: Lock };
  if (pct < 25) return { label: "Bronze Coder", Icon: Cpu };
  if (pct < 50) return { label: "Silver Knight", Icon: Shield };
  if (pct < 75) return { label: "Gold Warrior", Icon: Sword };
  if (pct < 95) return { label: "Platinum Sage", Icon: Gem };
  return { label: "Grand Master", Icon: Trophy };
}

// ── Divider ───────────────────────────────────────────────────────
function Divider() {
  return <div style={{ height: 1, background: "var(--border-c)", margin: "0 -1px" }} />;
}

// ── Section label inside card ─────────────────────────────────────
function CardSection({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ padding: "14px 20px", ...style }}>
      {children}
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────
export default function Home() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [bars, setBars] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const s = localStorage.getItem("dsa-progress");
    if (s) setDone(JSON.parse(s));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const w: Record<string, string> = {};
    roadmapData.forEach(p => {
      const n = p.topics.filter(t => done[t.id]).length;
      w[p.id] = `${Math.round((n / (p.topics.length || 1)) * 100)}%`;
    });
    const total = roadmapData.reduce((a, p) => a + p.topics.length, 0);
    const count = Object.values(done).filter(Boolean).length;
    w.total = `${Math.round((count / (total || 1)) * 100)}%`;
    setBars(w);
  }, [done, ready]);

  const toggle = (id: string, val: boolean) => {
    const next = { ...done, [id]: val };
    setDone(next);
    localStorage.setItem("dsa-progress", JSON.stringify(next));
  };

  const total = roadmapData.reduce((a, p) => a + p.topics.length, 0);
  const count = Object.values(done).filter(Boolean).length;
  const pct = Math.round((count / (total || 1)) * 100);
  const { label: rankLabel, Icon: RankIcon } = getRank(pct);

  if (!ready) return null;

  return (
    <div style={{
      fontFamily: "var(--font-geist-sans), -apple-system, sans-serif",
      background: "var(--bg)",
      minHeight: "100vh",
      color: "var(--text-1)",
    }}>
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "52px 16px 80px" }}>

        {/* ── PAGE TITLE ─────────────────────────────────────────── */}
        <div style={{ marginBottom: 36 }}>
          <p style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 10 }}>
            DSA / DAA · Placement Quest
          </p>
          <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.025em", color: "var(--text-1)", marginBottom: 6, lineHeight: 1 }}>
            Battle Plan
          </h1>
          <p style={{ fontSize: 14, color: "var(--text-2)" }}>
            Master algorithms. Conquer the interview.
          </p>
        </div>

        {/* ── HUD ────────────────────────────────────────────────── */}
        <div className="card" style={{ marginBottom: 28, padding: "18px 20px", borderColor: "var(--accent-border)", background: "var(--surface)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>

            {/* Rank badge */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "rgba(234,179,8,0.1)",
                border: "1px solid rgba(234,179,8,0.25)",
              }}>
                <RankIcon size={16} style={{ color: "var(--gold)" }} />
              </div>
              <div>
                <p style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 2 }}>Rank</p>
                <p style={{ fontSize: 13, fontWeight: 700, color: "var(--gold)" }}>{rankLabel}</p>
              </div>
            </div>

            {/* XP bar */}
            <div style={{ flex: 1, minWidth: 160 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
                <span style={{ fontSize: 11, color: "var(--text-3)", display: "flex", alignItems: "center", gap: 4 }}>
                  <Zap size={10} style={{ color: "var(--accent)" }} /> XP Progress
                </span>
                <span style={{ fontSize: 12, fontWeight: 600, color: "var(--accent)" }}>{count} / {total}</span>
              </div>
              <div className="xp-track">
                <div className="xp-fill" style={{ width: bars.total || "0%" }} />
              </div>
            </div>

          </div>
        </div>

        {/* ── PHASE CARDS ────────────────────────────────────────── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, marginBottom: 40 }}>
          {roadmapData.map((phase, idx) => {
            const Icon = PHASE_ICON[phase.id] ?? Star;
            const cleared = phase.topics.filter(t => done[t.id]).length;
            const isCleared = cleared === phase.topics.length && phase.topics.length > 0;
            const phasePct = Math.round((cleared / (phase.topics.length || 1)) * 100);
            const ACCENTS = ["#22d3ee", "#a78bfa", "#fb923c", "#4ade80", "#f472b6", "#facc15"];
            const accent = isCleared ? "#4ade80" : (ACCENTS[idx] ?? "#22d3ee");

            return (
              <div key={phase.id} style={{ background: "#0d1526", borderRadius: 14, border: "1px solid rgba(255,255,255,0.1)", borderLeft: `4px solid ${accent}`, boxShadow: "0 4px 24px rgba(0,0,0,0.65)", overflow: "hidden", animation: `slideUp 0.3s ${idx * 0.05}s both ease` }}>

                {/* Header */}
                <CardSection style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  {/* Icon */}
                  <div style={{
                    width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: `${accent}18`,
                    border: `1px solid ${accent}55`,
                  }}>
                    {isCleared
                      ? <CheckCircle2 size={20} style={{ color: "#4ade80" }} />
                      : <Icon size={20} style={{ color: accent }} />
                    }
                  </div>

                  {/* Text */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                      <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: accent }}>LVL {idx}</span>
                      {isCleared && (
                        <span style={{ fontSize: 10, fontWeight: 600, color: "var(--success)", background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.2)", padding: "1px 6px", borderRadius: 4 }}>
                          Cleared
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: 15, fontWeight: 600, color: isCleared ? "var(--success)" : "var(--text-1)", lineHeight: 1.3, marginBottom: 3 }}>
                      {phase.title}
                    </p>
                    <p style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.5 }}>{phase.goal}</p>
                  </div>

                  {/* Count */}
                  <div style={{ flexShrink: 0, textAlign: "right", paddingLeft: 8 }}>
                    <p style={{ fontSize: 16, fontWeight: 700, color: isCleared ? "var(--success)" : "var(--text-1)", lineHeight: 1 }}>
                      {cleared}<span style={{ fontSize: 12, color: "var(--text-3)", fontWeight: 400 }}>/{phase.topics.length}</span>
                    </p>
                  </div>
                </CardSection>

                {/* XP bar */}
                <div style={{ padding: "0 20px 14px" }}>
                  <div className="xp-track">
                    <div
                      className={`xp-fill ${isCleared ? "done" : ""}`}
                      style={{
                        width: bars[phase.id] || "0%",
                        ...(isCleared ? {} : { background: accent, backgroundSize: "auto", animation: "none", boxShadow: `0 0 8px ${accent}88` }),
                      }}
                    />
                  </div>
                  <p style={{ fontSize: 10, color: "var(--text-3)", marginTop: 5, textAlign: "right" }}>{phasePct}%</p>
                </div>

                {/* Pills row — neutral only */}
                {phase.practiceTarget && (() => {
                  const pills = [
                    phase.practiceTarget!.Problems && `${phase.practiceTarget!.Problems} problems`,
                    phase.practiceTarget!.Difficulty,
                    phase.practiceTarget!.Focus,
                    phase.practiceTarget!.Mock_Tests && `Mock: ${phase.practiceTarget!.Mock_Tests}`,
                    phase.practiceTarget!.Revisions,
                  ].filter(Boolean) as string[];
                  if (!pills.length) return null;
                  return (
                    <>
                      <Divider />
                      <CardSection style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {pills.map((p, i) => <span key={i} className="pill">{p}</span>)}
                      </CardSection>
                    </>
                  );
                })()}

                {/* Rule / Outcome / Condition */}
                {(phase.codingRule || phase.outcome || phase.condition) && (
                  <>
                    <Divider />
                    <CardSection style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {phase.codingRule && (
                        <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.55 }}>
                          <span style={{ fontWeight: 600, color: "var(--accent)", marginRight: 6, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Rule</span>
                          {phase.codingRule}
                        </p>
                      )}
                      {phase.outcome && (
                        <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.55 }}>
                          <span style={{ fontWeight: 600, color: "var(--success)", marginRight: 6, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Outcome</span>
                          {phase.outcome}
                        </p>
                      )}
                      {phase.condition && (
                        <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.55 }}>
                          <span style={{ fontWeight: 600, color: "var(--text-2)", marginRight: 6, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Note</span>
                          {phase.condition}
                        </p>
                      )}
                    </CardSection>
                  </>
                )}

                {/* Quest list */}
                <Divider />
                <div style={{ padding: "0 20px 6px" }}>
                  <Accordion type="single" collapsible>
                    <AccordionItem value="q" className="border-none">
                      <AccordionTrigger className="hover:no-underline">
                        Quests — {cleared}/{phase.topics.length} cleared
                      </AccordionTrigger>
                      <AccordionContent>
                        <div style={{ display: "flex", flexDirection: "column", gap: 1, paddingBottom: 10 }}>
                          {phase.topics.map(topic => {
                            const isDone = !!done[topic.id];
                            return (
                              <div
                                key={topic.id}
                                className={`q-row ${isDone ? "done" : ""}`}
                                onClick={() => toggle(topic.id, !isDone)}
                              >
                                <Checkbox id={topic.id} checked={isDone}
                                  onCheckedChange={v => toggle(topic.id, v as boolean)} />
                                <label htmlFor={topic.id}>{topic.title}</label>
                              </div>
                            );
                          })}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>

              </div>
            );
          })}
        </div>

        {/* ── DAILY + GOALS (side by side) ───────────────────────── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(255px, 1fr))", gap: 10, marginBottom: 10 }}>

          <div className="card" style={{ padding: 20 }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 16 }}>Daily Protocol</p>
            <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.09em", color: "var(--text-3)", marginBottom: 8 }}>Weekdays</p>
            {roadmapMetaData.Daily_Routine_Template.Day_Plan.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 8, marginBottom: 7 }}>
                <span style={{ color: "var(--accent)", fontSize: 12, flexShrink: 0, marginTop: 1 }}>›</span>
                <p style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.5 }}>{item}</p>
              </div>
            ))}
            <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.09em", color: "var(--text-3)", marginBottom: 8, marginTop: 16 }}>Weekends</p>
            {roadmapMetaData.Daily_Routine_Template.Weekend.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 8, marginBottom: 7 }}>
                <span style={{ color: "var(--accent)", fontSize: 12, flexShrink: 0, marginTop: 1 }}>›</span>
                <p style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.5 }}>{item}</p>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: 20 }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 16 }}>Practice Goals</p>
            {([
              { label: "Campus Level", value: roadmapMetaData.Total_Practice_Goal.Campus_Level },
              { label: "Google Level", value: roadmapMetaData.Total_Practice_Goal.Google_Level },
              { label: "Revisions", value: roadmapMetaData.Total_Practice_Goal.Revisions },
              { label: "Mock Interviews", value: roadmapMetaData.Total_Practice_Goal.Mock_Interviews },
            ]).map((row, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid var(--border-c)" }}>
                <span style={{ fontSize: 13, color: "var(--text-2)" }}>{row.label}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", textAlign: "right", maxWidth: 160 }}>{row.value}</span>
              </div>
            ))}
          </div>

        </div>

        {/* ── GOLDEN RULES ───────────────────────────────────────── */}
        <div className="card" style={{ padding: 20, marginBottom: 10 }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 16 }}>Golden Rules</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {roadmapMetaData.Golden_Rules.map((rule, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: "var(--accent)", flexShrink: 0, width: 16, paddingTop: 2 }}>{i + 1}</span>
                <p style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.6 }}>{rule}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── FINAL OUTCOME ──────────────────────────────────────── */}
        <div className="card" style={{ padding: 28, textAlign: "center", borderColor: "var(--accent-border)" }}>
          <p style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 10 }}>Final Outcome</p>
          <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.75, maxWidth: 460, margin: "0 auto" }}>
            {roadmapMetaData.Final_Outcome}
          </p>
        </div>

        <p style={{ textAlign: "center", fontSize: 11, color: "var(--text-3)", marginTop: 28 }}>
          Progress saves automatically
        </p>

      </div>
    </div>
  );
}
