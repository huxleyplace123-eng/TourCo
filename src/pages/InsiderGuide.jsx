import "./tour-editorial.css";
import React, { useState } from "react";
import { ArrowLeft, ArrowRight, BadgePercent, CheckCircle2, Compass, Gift, MapPin, MapPinned, Utensils, Wine } from "lucide-react";
import { c, glass } from "../theme.js";
import { regions } from "../data.js";
import { restaurants } from "../restaurants.js";
import { bars, beaches, deals, freeThings } from "../places.js";
import { themedSlides, beachImage, cdnImage } from "../images.js";
import { Button, Eyebrow, Section } from "../components/ui.jsx";
import { Restaurants } from "./Restaurants.jsx";
import { Guide } from "./Guide.jsx";
import { Deals } from "./Deals.jsx";

const HERO = { src: "/images/tours/mangrove-tour.webp" };
const GUIDE_PHOTOS = { dining: cdnImage("photo-1559339352-11d035aa65de", 1100), coast: beachImage(beaches[0], 1100), savings: "/images/tours/catamaran-tour.webp", free: freeThings[0]?.photo };
const COLLECTIONS = [
  { id: "dining", icon: Utensils, eyebrow: "Eat & drink", title: `${restaurants.length} restaurants · ${bars.length} bars`, body: "Open the dining guide and filter by mood or region.", accent: c.gold },
  { id: "coast", icon: MapPinned, eyebrow: "Beaches & regions", title: `${regions.length} regions · ${beaches.length} beaches`, body: "Compare the coast by swimming, surf, snorkeling and sunset fit.", accent: c.teal },
  { id: "savings", icon: BadgePercent, eyebrow: "Tour prices", title: `${deals.length} experiences with clear rates`, body: "Compare the options, see what is included and find the right day out.", accent: c.coral },
  { id: "free", icon: Gift, eyebrow: "Free & low-cost", title: `${freeThings.length} local stops`, body: "Find beaches, viewpoints and budget-friendly ideas that fit the route.", accent: "#37E36B" },
];

export function InsiderGuide({ go, trip = [] }) {
  const [active, setActive] = useState(null);
  const selected = COLLECTIONS.find((item) => item.id === active);
  const choose = (id) => {
    setActive(id);
    window.setTimeout(() => document.getElementById("insider-content")?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  };

  return (
    <>
      <div className="insider-hero" style={{ position: "relative", minHeight: 520, overflow: "hidden", display: "flex", alignItems: "center" }}>
        <img src={HERO?.src} alt="Costa Rica coast" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div aria-hidden style={{ position: "absolute", inset: 0, background: "linear-gradient(96deg,rgba(6,16,34,.97),rgba(6,16,34,.82) 50%,rgba(6,16,34,.28))" }} />
        <div className="insider-hero-inner" style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 1180, margin: "0 auto", padding: "70px 20px 76px" }}>
          <div style={{ maxWidth: 720 }}>
            <Eyebrow><span style={{ color: c.gold }}>Local places, organized for your route</span></Eyebrow>
            <h1 className="tico-page-title" style={{ color: "#fff", margin: "14px 0 0", fontWeight: 830 }}>
              Eat, explore and spend<br /><span style={{ color: c.gold, textShadow: "0 0 28px rgba(255,208,0,.18)" }}>with better context.</span>
            </h1>
            <p style={{ color: "rgba(243,247,255,.82)", maxWidth: 650, fontSize: 18, lineHeight: 1.65, margin: "22px 0 0" }}>Browse restaurants, beaches, nightlife, tour prices and free stops across Costa Rica, then fit the ones you like around your route.</p>
            <div className="mobile-cta-row" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 29 }}>
              <Button variant="primary" size="lg" onClick={() => choose("dining")}>Open the guide <ArrowRight size={18} /></Button>
              <Button variant="glass" size="lg" onClick={() => go("build")}>Plan around my route</Button>
            </div>
            <div style={{ display: "flex", gap: 18, flexWrap: "wrap", marginTop: 27 }}>
              {[[CheckCircle2, "Organized by region"], [MapPin, "Practical route context"], [Compass, "Details checked before you book"]].map(([Icon, label]) => <span key={label} style={{ display: "inline-flex", alignItems: "center", gap: 7, color: "rgba(243,247,255,.72)", fontSize: 13, fontWeight: 700 }}><Icon size={15} color={c.teal} />{label}</span>)}
            </div>
          </div>
        </div>
      </div>

      <nav className="insider-jump-rail" aria-label="Insider Guide sections">
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "10px 20px", display: "flex", gap: 8, overflowX: "auto", scrollbarWidth: "none" }}>
          {COLLECTIONS.map((item) => <button key={item.id} type="button" aria-pressed={active === item.id} onClick={() => choose(item.id)} style={{ display: "inline-flex", alignItems: "center", gap: 7, flex: "0 0 auto", border: active === item.id ? `1px solid ${item.accent}` : `1px solid ${c.line}`, borderRadius: 999, background: active === item.id ? `${item.accent}18` : "rgba(255,255,255,.055)", color: "#fff", padding: "8px 13px", fontSize: 12.5, fontWeight: 800, cursor: "pointer" }}><item.icon size={14} color={item.accent} />{item.eyebrow}</button>)}
        </div>
      </nav>

      <Section bg={c.sand} pad={46}>
        <div className="insider-overview-head" style={{ maxWidth: 720, marginBottom: 27 }}><Eyebrow><span style={{ color: c.teal }}>Guide sections</span></Eyebrow><h2 style={{ color: "#fff", fontSize: "clamp(30px,4vw,46px)", letterSpacing: -1.2, margin: "8px 0 0" }}>Choose a guide section.</h2><p style={{ color: c.stone, lineHeight: 1.65, fontSize: 16, margin: "12px 0 0" }}>Good food, quiet beaches and memorable days out. Find the places that fit your kind of Costa Rica.</p></div>
        <div className="insider-overview-grid catalog-grid" style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(2,minmax(0,1fr))" }}>
          {COLLECTIONS.map((item) => <button key={item.id} type="button" onClick={() => choose(item.id)} className="insider-overview-card" style={{ ...glass, position: "relative", overflow: "hidden", background: active === item.id ? `${item.accent}12` : "rgba(14,26,48,.94)", border: active === item.id ? `1px solid ${item.accent}` : `1px solid ${c.line}`, borderRadius: 20, padding: 20, cursor: "pointer", textAlign: "left", minHeight: 164 }}><img className="insider-overview-photo" src={GUIDE_PHOTOS[item.id]} alt="" loading="lazy" /><div style={{ display: "flex", justifyContent: "space-between", gap: 14 }}><span style={{ width: 42, height: 42, borderRadius: 13, display: "inline-flex", alignItems: "center", justifyContent: "center", background: `${item.accent}18`, border: `1px solid ${item.accent}44` }}><item.icon size={19} color={item.accent} /></span></div><div style={{ color: item.accent, fontSize: 11.5, fontWeight: 900, letterSpacing: .8, textTransform: "uppercase", marginTop: 16 }}>{item.eyebrow}</div><div style={{ color: "#fff", fontSize: 25, fontWeight: 800, marginTop: 4 }}>{item.title}</div><p style={{ color: c.stone, fontSize: 16, lineHeight: 1.65, margin: "7px 0 0" }}>{item.body}</p></button>)}
        </div>
      </Section>

      {selected && (
        <div id="insider-content" className="insider-anchor" style={{ scrollMarginTop: 126 }}>
          <div style={{ background: c.canvas2, borderTop: `1px solid ${c.line}`, borderBottom: `1px solid ${c.line}` }}><div style={{ maxWidth: 1180, margin: "0 auto", padding: "18px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}><div><span style={{ color: selected.accent, fontSize: 11.5, fontWeight: 900, textTransform: "uppercase", letterSpacing: .8 }}>Now viewing</span><h2 style={{ color: "#fff", fontSize: 25, margin: "4px 0 0" }}>{selected.eyebrow}</h2></div><Button variant="ghost" size="sm" onClick={() => setActive(null)}><ArrowLeft size={15} />Close section</Button></div></div>
          {active === "dining" && <Restaurants go={go} embedded />}
          {active === "coast" && <Guide go={go} embedded />}
          {active === "savings" && <Deals go={go} trip={trip} embedded section="deals" />}
          {active === "free" && <Deals go={go} trip={trip} embedded section="free" />}
        </div>
      )}

      <Section bg={c.sand} pad={48}>
        <div className="insider-planning-card" style={{ position: "relative", overflow: "hidden", borderRadius: 26, border: "1px solid rgba(255,208,0,.3)", background: "linear-gradient(145deg,rgba(255,208,0,.1),rgba(17,32,58,.98) 42%,rgba(8,20,42,.98))", padding: "clamp(25px,5vw,42px)", display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}><Wine size={28} color={c.gold} /><div style={{ flex: "1 1 440px" }}><div style={{ color: c.gold, fontWeight: 900, fontSize: 11.5, letterSpacing: 1, textTransform: "uppercase" }}>Trip planning</div><h2 style={{ color: "#fff", fontSize: "clamp(25px,3.5vw,38px)", margin: "6px 0 0", letterSpacing: -.9 }}>Build a trip around the places you want to experience.</h2><p style={{ color: c.stone, lineHeight: 1.6, fontSize: 14.5, margin: "9px 0 0" }}>TicoWild can use your destinations, saved activities and guide choices to organize a route-aware starting plan.</p></div><Button variant="gold" size="lg" onClick={() => go(trip.length ? "portal" : "build")}>{trip.length ? "Continue my trip" : "Plan around what I found"} <ArrowRight size={17} /></Button></div>
      </Section>

      <style>{`
        .insider-jump-rail{position:sticky;top:64px;z-index:44;background:rgba(8,20,42,.92);border-block:1px solid rgba(255,255,255,.08);backdrop-filter:blur(16px)}
        .insider-overview-card{transition:transform .2s ease}
        .insider-overview-card:hover{transform:translateY(-3px)}
        @media(min-width:681px){
          .insider-hero{min-height:400px!important}
          .insider-hero-inner{padding:48px 20px 52px!important}
          .insider-hero-inner p{font-size:16px!important;line-height:1.55!important;margin-top:16px!important}
          .insider-hero-inner .mobile-cta-row{margin-top:22px!important}
          .insider-overview-head{margin-bottom:18px!important}
          .insider-overview-head h2{font-size:clamp(28px,3.2vw,38px)!important}
          .insider-overview-head p{font-size:14px!important;margin-top:8px!important}
          .insider-overview-grid{gap:30px!important}
          .insider-overview-card{min-height:0!important;padding:28px!important;border-radius:22px!important}
          .insider-overview-card>div:first-child span{width:36px!important;height:36px!important;border-radius:11px!important}
          .insider-overview-card>div:nth-child(2){margin-top:11px!important}
          .insider-overview-card p{margin-top:5px!important;line-height:1.4!important}
          .insider-planning-card{padding:25px 28px!important;border-radius:20px!important;gap:18px!important}
          .insider-planning-card h2{font-size:clamp(24px,2.7vw,32px)!important}
        }
        @media(max-width:680px){.insider-hero{min-height:480px!important}.insider-overview-grid{grid-template-columns:1fr!important}}
        @media(prefers-reduced-motion:reduce){.insider-overview-card{transition:none!important}}
      `}</style>
    </>
  );
}
