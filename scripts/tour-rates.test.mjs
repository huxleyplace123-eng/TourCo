import assert from "node:assert/strict";
import fs from "node:fs";
import { activities } from "../src/data.js";
import { deals } from "../src/places.js";
import { activityPath, routeFromPath } from "../src/routing.js";
import { activityContext } from "../src/intelligence/context.js";
import { recommendActivities } from "../src/intelligence/index.js";
import { planTrip } from "../src/intelligence/planner.js";
const expected = {a3:110,a4:80,a5:65,a11:130,a17:130,a18:70,a19:70,a20:100};
assert.equal(deals.length, Object.keys(expected).length);
for (const [id, price] of Object.entries(expected)) {
 const a = activities.find(a=>a.id===id), d = deals.find(d=>d.activityId===id);
 assert.equal(a.price,price); assert.equal(d.amount,a.price); assert.equal(d.detail,a.desc);
 assert.equal(a.priceStatus,"published-rate"); assert.equal(a.catalogStatus,"planning-example");
 assert.ok(a.rateDetails && a.taxNote && a.rateUnit);
 assert.ok(fs.existsSync("public"+a.photo));
 assert.equal(routeFromPath(activityPath(a)).activeId,id);
 const plan=planTrip([a],{pax:2}); assert.ok(plan);
}
assert.equal(activities.find(a=>a.id==='a1').priceStatus,'estimate');
assert.ok(!deals.some(d=>d.code));
assert.match(activities.find(a=>a.id==='a3').rateDetails,/IVA/);
assert.match(activities.find(a=>a.id==='a17').rateDetails,/double \$160/i);
console.log("Tour catalog passed: shared pricing, units, tax notes, assets, routes and planner compatibility.");

assert.equal(activityContext(activities.find(a=>a.id==="a17")).hours,1.5);
assert.equal(activityContext(activities.find(a=>a.id==="a3")).hours,4);
for (const fear of ["water","boats"]) assert.ok(recommendActivities({fears:[fear]}).every(r=>! /Mangrove|Jet Ski/.test(r.a.category)));
assert.ok(recommendActivities({fears:["heights"]}).every(r=>r.a.category!=="Parasailing"));
