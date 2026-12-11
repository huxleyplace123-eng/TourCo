// ── TicoWild Intelligence: the tool surface ──────────────────────────────────
// One clean API the Rico guide calls to "think". Today the on-site guide
// is a rules engine that calls these tools; tomorrow a real LLM calls the exact
// same tools via function-calling. Keeping this seam means the brain can be
// upgraded without touching the UI. This IS the industry-changing architecture:
// a travel app whose intelligence is a swappable reasoning layer over real tools.

import { activities } from "../data.js";
import { activityInsights, vibeScores, monthIndexNow, MONTHS, climateFor, SEASONS, driveHours } from "./context.js";
import { planTrip } from "./planner.js";
import { planRoute } from './route-plan.js';

// TOOL: recommend activities for a traveler profile (who/vibe/budget/month).
export function recommendActivities(profile = {}) {
  const hasMonth = Number.isInteger(profile.monthIdx);
  const monthIdx = hasMonth ? profile.monthIdx : null;
  const selectedRegions = (profile.regions || []).filter((region) => region && region !== "Not sure yet");
  const scored = activities.filter((a) => {
    const category = a.category || '';
    if (profile.fears?.includes('water') && /Fishing|Catamaran|Snorkel|Surf|Whale|Rafting|Jet Ski|Mangrove|Parasail/i.test(category)) return false;
    if (profile.fears?.includes('heights') && /Paragl|Parasail|Zip/i.test(category)) return false;
    if (profile.fears?.includes('boats') && /Fishing|Catamaran|Whale|Snorkel|Jet Ski|Mangrove/i.test(category)) return false;
    return true;
  }).map((a) => {
    let s = a.rating || 0;
    const reasons = [];
    if (profile.who === "family" && a.family) { s += 3; reasons.push("listed for families"); }
    if (profile.who === "couple" && a.bestFor?.includes("Couples")) { s += 3; reasons.push("great for two"); }
    if (profile.who === "group" && a.bestFor?.includes("Groups")) { s += 3; reasons.push("built for groups"); }
    const isAdventure = /ATV|Zip|Rafting|Paragl|Waterfall|Surf/.test(a.category);
    if (profile.vibe === "thrill" && isAdventure) { s += 4; reasons.push("adventure-forward"); }
    if (profile.vibe === "thrill" && a.level === "Easy" && !isAdventure) s -= 2.5;
    if (profile.vibe === "chill" && a.level === "Easy") { s += 3; reasons.push("relaxed"); }
    if (profile.vibe === "nature" && /Wildlife|Whale|Snorkel|Waterfall|Mangrove/.test(a.category)) { s += 3; reasons.push("wildlife & nature"); }
    if (profile.vibe === "water" && /Fishing|Catamaran|Snorkel|Surf|Whale|Rafting|Jet Ski|Mangrove|Parasail/.test(a.category)) { s += 3; reasons.push("on the water"); }
    if (profile.budget === "low" && a.price < 100) { s += 2; reasons.push("great value"); }
    if (profile.budget === "high" && a.price > 150) { s += 2; reasons.push("premium"); }
    if (selectedRegions.length && selectedRegions.includes(a.region)) { s += 4; reasons.push(`on your ${a.region} stop`); }

    // ── richer "Build My Costa Rica" inputs ──
    // stay near their base region → less driving
    if (profile.region && profile.region !== "Not sure yet") {
      const dh = driveHours(a.region, profile.region);
      if (dh === 0) { s += 2.5; reasons.push(`right by ${profile.region}`); }
      else if (dh <= 1) s += 1;
      else if (profile.avoidLongDrives && dh > 1.5) { s -= 3; } // they hate long drives
    }
    // young kids → drop high-intensity
    if (profile.youngKids && a.level === "High") s -= 4;
    // fears
    if (profile.fears?.includes("water") && /Fishing|Catamaran|Snorkel|Surf|Whale|Rafting|Jet Ski|Mangrove|Parasail/.test(a.category)) s -= 5;
    if (profile.fears?.includes("heights") && /Paragl|Parasail|Zip/.test(a.category)) s -= 5;
    if (profile.fears?.includes("boats") && /Fishing|Catamaran|Whale|Snorkel|Jet Ski|Mangrove/.test(a.category)) s -= 4;

    // in-season boost
    if (hasMonth) {
      const { insights } = activityInsights(a, monthIdx);
      const inSeason = insights.find((i) => i.type === "season" && i.tone === "good");
      if (inSeason) { s += 2.5; reasons.unshift(inSeason.text.toLowerCase()); }
    }
    return { a, score: s, reasons };
  }).sort((x, y) => y.score - x.score);
  return scored;
}

// TOOL: the hero — "Build My Costa Rica". Takes a full traveler profile and
// returns a personalized, optimized MULTI-DAY plan (recommend → optimize), with
// the reasons each activity was chosen and per-day logistics.
export function buildMyCostaRica(profile = {}) {
  const days = Math.max(1, Math.min(14, profile.days || 3));
  const perDay = profile.avoidLongDrives ? 2 : 2;
  const want = days * perDay + 1; // a little extra so the optimizer can choose
  const routeRegions = (profile.regions || []).filter((region) => region && region !== "Not sure yet");
  const allRanked = recommendActivities(profile).filter((r) => r.score > 0
    && r.a.category !== 'Private Transportation'
    && (profile.budget !== 'low' || r.a.price < 100)
    && (profile.budget !== 'mid' || r.a.price <= 200)
    && (!profile.youngKids || (r.a.family && r.a.level !== 'High')));
  const ranked = (routeRegions.length ? allRanked.filter((r) => routeRegions.includes(r.a.region)) : allRanked).slice(0, want);
  const reasonById = Object.fromEntries(ranked.map((r) => [r.a.id, r.reasons]));
  const planOptions = {
    monthIdx: Number.isInteger(profile.monthIdx) ? profile.monthIdx : undefined,
    maxPerDay: perDay,
    pax: profile.pax || 2,
    // The form asks for a per-person activity price, not a total trip budget.
    budget: Infinity,
    maxDays: days,
    regionOrder: routeRegions,
    strictRegions: true,
    avoidLongDrives: !!profile.avoidLongDrives,
  };
  const plan = profile.stops?.length
    ? planRoute(allRanked.map(r=>r.a),profile.stops,planOptions)
    : planTrip(ranked.map(r=>r.a),planOptions);
  const coveredRegions = new Set(plan.days.flatMap((day) => day.region));
  const uncoveredRegions = routeRegions.filter((region) => !coveredRegions.has(region));
  if (uncoveredRegions.length) plan.warnings.push(`No matching activity suggestions were included for ${uncoveredRegions.join(" and ")}. Ask the team to review these stops; no availability is implied.`);
  if (profile.youngKids) plan.warnings.push('Share children’s ages with the team. Provider age limits, supervision and suitability still need confirmation.');
  return { plan, reasonById, brief: Number.isInteger(profile.monthIdx) ? monthBriefing(profile.monthIdx) : null, route: profile.stops || [], uncoveredRegions };
}

// TOOL: get the smart insight badges for one activity.
export function getInsights(activityId, monthIdx) {
  const a = activities.find((x) => x.id === activityId);
  return a ? activityInsights(a, monthIdx ?? monthIndexNow()) : null;
}

// TOOL: TicoWild Vibe Scores for one activity (thrill/kid-safe/photo/…).
export function getVibeScores(activityOrId, monthIdx) {
  const a = typeof activityOrId === "string" ? activities.find((x) => x.id === activityOrId) : activityOrId;
  return a ? vibeScores(a, monthIdx ?? monthIndexNow()) : [];
}

// TOOL: build an optimized day-by-day plan from a set of activities.
export function buildPlan(activityIds, opts = {}) {
  const items = activityIds.map((id) => activities.find((a) => a.id === id)).filter(Boolean);
  return planTrip(items, opts);
}

// TOOL: what's special about a given month (season intelligence for the concierge).
export function monthBriefing(monthIdx = monthIndexNow()) {
  const cl = climateFor(monthIdx);
  const active = Object.values(SEASONS).filter((s) => s.months.includes(monthIdx)).map((s) => s.label);
  return { month: MONTHS[monthIdx], climate: cl, inSeason: active };
}

// Approx sunrise/sunset for Costa Rica's Pacific coast (near the equator, so
// it barely moves): ~5:30am / ~5:50pm year-round. Good enough to feel local.
function sunTimes(monthIdx) {
  const shift = [0, 5, 8, 6, 2, 0, 0, 2, 2, -2, -4, -3][monthIdx] || 0; // minutes-ish
  const fmt = (h, m) => `${((h + 11) % 12) + 1}:${String(((m % 60) + 60) % 60).padStart(2, "0")}${h < 12 ? "am" : "pm"}`;
  return { sunrise: fmt(5, 32 + shift), sunset: fmt(17, 48 + shift) };
}

// TOOL: the daily home. Given the visitor's local hour + (optional) base region,
// assemble a live "Today" briefing — greeting, best pick for today, a
// don't-do-this-today warning, a local pick, sunset, and the season note.
export function todayBriefing({ hour = 12, region = null, monthIdx = monthIndexNow() } = {}) {
  const cl = climateFor(monthIdx);
  const brief = monthBriefing(monthIdx);
  const greet = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const sun = sunTimes(monthIdx);

  // rank activities for a neutral profile, biased to the base region + weather
  const ranked = recommendActivities({ region, monthIdx, avoidLongDrives: !!region })
    .filter((r) => r.score > 0);

  // best pick = top-ranked whose ideal time still fits the remaining day
  const fits = ranked.filter((r) => {
    const t = activityInsights(r.a, monthIdx).ctx.idealTime;
    if (hour >= 15 && t === "morning") return false; // too late for a morning tour
    return true;
  });
  const best = (fits[0] || ranked[0])?.a || null;
  const localPick = ranked.find((r) => r.a.id !== best?.id && (r.a.rating || 0) >= 4.8)?.a || ranked[1]?.a || null;

  // "don't do this today" — a weather/timing caution, real and specific
  let avoid = null;
  const rainy = cl.rain > 0.45;
  if (rainy) {
    const wet = activities.find((a) => activityInsights(a, monthIdx).ctx.weatherSensitive > 0.7 && a.region === (region || a.region));
    if (wet) avoid = `Skip ${wet.category.toLowerCase()} this afternoon — ${cl.m} showers roll in after lunch. Do it first thing instead.`;
  }
  if (!avoid && hour >= 15) avoid = "Avoid starting a long ATV or waterfall drive now — coastal roads get hard to read after dark.";
  if (!avoid) avoid = "Book water tours for the morning — the sea is calmest before the afternoon breeze.";

  return {
    greeting: greet,
    region: region || null,
    season: brief.inSeason[0] || null,
    climateNote: cl.note,
    sunrise: sun.sunrise,
    sunset: sun.sunset,
    best, localPick, avoid,
    bestReason: best ? (activityInsights(best, monthIdx).insights[0]?.text || "our top pick right now") : null,
  };
}

// A tiny "tool manifest" — the shape a real LLM would be handed for function
// calling. Documents the brain's capabilities in one place.
export const TOOLS = [
  { name: "recommendActivities", desc: "Rank activities for a traveler profile {who, vibe, budget, monthIdx}." },
  { name: "buildMyCostaRica", desc: "Full personalized multi-day plan from a traveler profile." },
  { name: "getInsights", desc: "Weather/tide/season/demand insight for one activity id." },
  { name: "getVibeScores", desc: "0–5 vibe scores (thrill/kid-safe/photo/…) for one activity." },
  { name: "buildPlan", desc: "Optimize a set of activity ids into a day-by-day trip." },
  { name: "monthBriefing", desc: "Season, climate, and wildlife windows for a month index." },
  { name: "todayBriefing", desc: "The live daily home: greeting, best pick, avoid-today, sunset {hour, region}." },
];
