import { activityPath } from "../routing.js";
import "./tour-editorial.css";
import React, { useMemo, useState } from "react";
import { ArrowRight, Clock, Gift, MapPin, PiggyBank, ShieldCheck, Sun, Tag } from "lucide-react";
import { c, grad } from "../theme.js";
import { deals, DEAL_TAGS, freeThings, moneyTips } from "../places.js";
import { themedSlides } from "../images.js";
import { Section, Button } from "../components/ui.jsx";
import { PageHero } from "../components/PageHero.jsx";
import { Reveal, Photo } from "../motion.jsx";

const CHAPTERS = [
  { id: "deals", label: "Tour prices", icon: Tag },
  { id: "free", label: "Free & low-cost", icon: Gift },
  { id: "tips", label: "Money-saving tips", icon: PiggyBank },
];

function DealCard({ deal, go }) {
  return (
    <article className="tour-rate-card">
      <Photo src={deal.photo} fallback={grad.sunset} alt={deal.title} height={202.5} />
      <div className="tour-rate-card__body">
        <span className="tour-rate-card__eyebrow">{deal.type}</span>
        <h3>{deal.title}</h3>
        <div className="tour-rate-card__meta"><span><MapPin size={15} />{deal.where}</span><span><Clock size={15} />{deal.duration}</span></div>
        <p>{deal.detail}</p>
        <div className="tour-rate-card__price"><div><small>From</small> <strong>{deal.price}</strong><span> / {deal.unit}</span><small className="tour-rate-card__tax">{deal.taxNote}</small></div></div>
        <details className="tour-rate-card__terms"><summary>Rate options & details</summary><p>{deal.rateDetails}</p></details>
        <a className="tour-rate-card__link" href={activityPath(deal.activityId)} onClick={event => { event.preventDefault(); go("detail", deal.activityId); }}>Explore this experience <ArrowRight size={18} /></a>
      </div>
    </article>
  );
}

export function Deals({ go, embedded = false, section = "deals" }) {
  const [chapter, setChapter] = useState(section);
  const [tag, setTag] = useState("all");
  const active = embedded ? section : chapter;
  const visibleDeals = useMemo(() => deals.filter((deal) => tag === "all" || deal.tag === tag), [tag]);

  return (
    <>
      {!embedded && <PageHero slides={themedSlides("deals")} eyebrow="Local value guide" title="Spend smarter across Costa Rica" sub="Compare published tour rates, discover easy days out and leave room in your budget for the moments that matter." trust={["Clear tour rates", "Real experience photos", "Details confirmed before booking"]} />}

      <Section bg={c.sand} pad={embedded ? 26 : 54} className="deals-main-section">
        {!embedded && (
          <div className="deals-chapter-tabs" role="tablist" aria-label="Savings guide sections" style={{ display: "flex", gap: 9, flexWrap: "wrap", marginBottom: 24 }}>
            {CHAPTERS.map(({ id, label, icon: Icon }) => <button key={id} type="button" role="tab" aria-selected={active === id} onClick={() => setChapter(id)} style={{ display: "inline-flex", alignItems: "center", gap: 7, borderRadius: 999, border: active === id ? `1px solid ${c.teal}` : `1px solid ${c.line}`, background: active === id ? "rgba(34,211,238,.13)" : "rgba(255,255,255,.05)", color: active === id ? c.teal : "#fff", padding: "10px 15px", fontWeight: 800, cursor: "pointer" }}><Icon size={15} />{label}</button>)}
          </div>
        )}

        {active === "deals" && (
          <div>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10, background: "rgba(255,208,0,.08)", border: "1px solid rgba(255,208,0,.24)", borderRadius: 16, padding: 14, marginBottom: 22 }}>
              <ShieldCheck size={18} color={c.gold} style={{ flexShrink: 0, marginTop: 1 }} />
              <div><strong style={{ color: "#fff", fontSize: 13.5 }}>Clear prices. A little more room to explore.</strong><div style={{ color: c.stone, fontSize: 12.5, lineHeight: 1.5, marginTop: 3 }}>Rates in USD, reviewed December 11, 2026. Tax and group options are shown on each card. Availability and final totals are confirmed before booking; these are standard rates, not discount claims.</div></div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
              {DEAL_TAGS.map((item) => <button key={item.key} type="button" onClick={() => setTag(item.key)} style={{ padding: "8px 13px", borderRadius: 999, cursor: "pointer", fontWeight: 750, fontSize: 13, background: tag === item.key ? "rgba(34,211,238,.14)" : "rgba(255,255,255,.05)", border: tag === item.key ? `1px solid ${c.teal}` : `1px solid ${c.line}`, color: tag === item.key ? c.teal : c.charcoal }}>{item.label}</button>)}
            </div>
            <div className="mobile-break-grid deals-card-grid" style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))" }}>
              {visibleDeals.map((deal, index) => <Reveal key={deal.id} delay={(index % 4) * 45}><DealCard deal={deal} go={go} /></Reveal>)}
            </div>
          </div>
        )}

        {active === "free" && (
          <div>
            <div style={{ marginBottom: 22 }}><h2 style={{ color: "#fff", fontSize: 28, margin: 0 }}>Free and low-cost stops</h2><p style={{ color: c.stone, lineHeight: 1.55, margin: "7px 0 0" }}>Good trip memories do not all need another tour booking.</p></div>
            <div className="mobile-break-grid catalog-grid" style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))" }}>
              {freeThings.map((item, index) => <Reveal key={item.id} delay={(index % 3) * 45}><article style={{ background: c.white, borderRadius: 18, overflow: "hidden", border: `1px solid ${c.line}`, height: "100%" }}><div style={{ position: "relative" }}><Photo src={item.photo} fallback={grad.jungle} alt={item.title} height={220} /><span style={{ position: "absolute", top: 10, right: 10, zIndex: 2, background: "#37E36B", color: c.ink, padding: "4px 10px", borderRadius: 999, fontSize: 11.5, fontWeight: 900 }}>{item.cost}</span></div><div style={{ padding: 24 }}><h3 style={{ color: "#fff", fontSize: 17, margin: "0 0 6px" }}>{item.title}</h3><p style={{ color: c.stone, fontSize: 15, lineHeight: 1.65, margin: 0 }}>{item.detail}</p></div></article></Reveal>)}
            </div>
          </div>
        )}

        {active === "tips" && (
          <div>
            <div style={{ marginBottom: 22 }}><h2 style={{ color: "#fff", fontSize: 28, margin: 0 }}>Practical ways to spend less</h2><p style={{ color: c.stone, lineHeight: 1.55, margin: "7px 0 0" }}>Small choices that can protect more of the budget for the experiences you care about.</p></div>
            <div className="mobile-break-grid catalog-grid" style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))" }}>
              {moneyTips.map((item, index) => <Reveal key={item.id} delay={(index % 3) * 45}><article style={{ background: c.surface2, borderRadius: 18, border: `1px solid ${c.line}`, padding: 19, height: "100%", display: "flex", gap: 12 }}><Sun size={19} color={c.gold} style={{ flexShrink: 0, marginTop: 2 }} /><div><h3 style={{ color: "#fff", fontSize: 15.5, margin: "0 0 5px" }}>{item.tip}</h3><p style={{ color: c.stone, fontSize: 15, lineHeight: 1.65, margin: 0 }}>{item.detail}</p></div></article></Reveal>)}
            </div>
          </div>
        )}

        {!embedded && <div style={{ marginTop: 34, textAlign: "center" }}><Button variant="primary" size="lg" onClick={() => go("build")}>Plan around my route <ArrowRight size={17} /></Button></div>}
      </Section>
      <style>{`
        @media(min-width:821px){
          .deals-main-section{padding-block:64px!important}
          .deals-card-grid{gap:30px!important}
          .deals-chapter-tabs{margin-bottom:18px!important}
        }
        @media(min-width:900px){.deals-card-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}.deals-chapter-tabs{padding:5px;border:1px solid ${c.line};border-radius:999px;background:rgba(255,255,255,.025);width:max-content;max-width:100%}}
      `}</style>
    </>
  );
}
