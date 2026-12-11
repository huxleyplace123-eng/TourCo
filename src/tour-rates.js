// Public rate review: 2026-12-11. Source evidence and exceptions: docs/TOUR-CATALOG.md.
// Prices are USD base rates, not confirmations of availability or provider onboarding.
export const tourUpdates = {
  a3: { price: 110, region: "Manuel Antonio", duration: "3–4 hrs", private: false,
    photo: "/images/tours/atv-tour.webp", rateUnit: "single rider", taxNote: "+ IVA tax", 
    rateDetails: "Single ATV $110; double ATV $140; side-by-side $250. IVA tax is additional. A private departure adds $150. Allow 3–4 hours; timing is confirmed when you enquire.",
    desc: "Ride forest trails outside Quepos, stop at a private nature reserve and cool off in a natural swimming hole. Finish with a traditional Costa Rican meal.",
    included: ["Local round-trip transport", "Bilingual guide, ATV and helmet", "Fruit and water", "Traditional meal"], bring: ["Closed shoes", "Swimsuit and towel", "Sun protection", "Change of clothes"] },
  a4: { price: 80, duration: "4 hrs", private: false, photo: "/images/tours/catamaran-tour.webp", rateUnit: "person", taxNote: "+ IVA tax",
    rateDetails: "$80 per person, plus IVA tax. Morning and afternoon departures are listed; confirm your sailing time and arrive at the marina 40 minutes before departure.",
    desc: "See Manuel Antonio from the Pacific, with rainforest views, time to snorkel and a freshly prepared meal on board. Choose a morning or afternoon departure.",
    included: ["Coastal catamaran cruise", "Snorkeling stop, conditions permitting", "Onboard meal", "Complimentary drink"], bring: ["Swimsuit", "Towel", "Sun protection"] },
  a5: { price: 65, region: "Manuel Antonio", duration: "2 hrs", photo: "/images/tours/a-week-in-venice.webp", rateUnit: "person", taxNote: "Tax confirmed with quote",
    rateDetails: "$65 per person for the shared two-hour tour. Departures listed at 9 am and 1 pm. Pickup time depends on your accommodation. Tax treatment is confirmed with your quote.",
    desc: "Follow the Manuel Antonio coastline on a shared boat trip, then stop near Biesanz Beach for snorkeling when conditions allow. Look out for marine life along the way.",
    included: ["Transportation", "Captain and bilingual guide", "Snorkeling", "Water and fruit"], bring: ["Swimsuit", "Towel", "Sun protection"] },
  a11: { price: 130, duration: "Varies by route", photo: "/images/tours/nauyaca.webp", rateUnit: "adult", taxNote: "Minimum 4 guests",
    rateDetails: "Regular rate: adults $130; children ages 2–6 $100, with a four-person minimum. Groups of 11+ list adults $120 and children $90. Route, duration, inclusions and taxes are confirmed with your quote.",
    desc: "Make a day for rainforest trails and waterfall views at Nauyaca. Start from Quepos or Manuel Antonio and ask us to tailor the route to your group’s pace.",
    included: ["Guided waterfall visit", "Route and transport details confirmed with quote"], bring: ["Walking shoes", "Swimsuit and towel", "Water", "Sun protection"] },
};
export const additionalTours = [
 { id: "a17", title: "Manuel Antonio Jet Ski Adventure", category: "Jet Ski Tours", region: "Manuel Antonio", price: 130, duration: "90 min", level: "Moderate", family: true, private: false, bestFor: ["Couples", "Adventure"], operatorId: "op4", photo: "/images/tours/jetski-90minutes.webp", rateUnit: "single rider", taxNote: "Double ride $160",
   desc: "Ride out from Marina Pez Vela with a guide and explore the coastline’s coves and rainforest-backed beaches. There’s time to enjoy the scenery between stretches on the water.",
   rateDetails: "Single jet ski $130; double $160. Minimum passenger age 4; minimum age to drive alone 14, subject to provider confirmation. Tax treatment is confirmed with your quote.",
   included: ["Local return transport", "Professional guide", "Life jacket", "Water and fruit"], bring: ["Swimsuit", "Towel", "Sun protection"] },
 { id: "a18", title: "Damas Mangrove Boat Tour", category: "Mangrove Tours", region: "Quepos", price: 70, duration: "2 hrs", level: "Easy", family: true, private: false, bestFor: ["Family", "Wildlife"], operatorId: "op4", photo: "/images/tours/mangrove-tour.webp", rateUnit: "person", taxNote: "+ IVA tax",
   desc: "Slow down on a guided boat ride through the Damas mangroves. Watch the tree canopy for capuchins and birds while learning how this coastal ecosystem supports local wildlife.",
   rateDetails: "$70 per person plus IVA tax. Morning and afternoon departures are listed; timing, pickup and water conditions are confirmed before booking.",
   included: ["Mangrove boat excursion", "Guided ecosystem interpretation"], bring: ["Camera", "Sun protection", "Insect repellent"] },
 { id: "a19", title: "Damas Mangrove Kayak Experience", category: "Mangrove Tours", region: "Quepos", price: 70, duration: "90 min", level: "Moderate", family: true, private: false, bestFor: ["Couples", "Wildlife", "Adventure"], operatorId: "op4", photo: "/images/tours/mangrove-kayak-tour.webp", rateUnit: "person", taxNote: "Tax confirmed with quote",
   desc: "Paddle through quiet channels and natural tunnels of mangrove roots with a local guide. Keep an eye out for birds, iguanas and monkeys among the branches.",
   rateDetails: "$70 per person. Departure time, minimum group size, equipment, transfers and taxes are confirmed with your quote.",
   included: ["Guided mangrove kayak excursion"], bring: ["Clothes that can get wet", "Sun protection", "Waterproof bag"] },
 { id: "a20", title: "Manuel Antonio Parasailing", category: "Parasailing", region: "Manuel Antonio", price: 100, duration: "12–15 min flight", level: "Moderate", family: true, private: false, bestFor: ["Couples", "Adventure"], operatorId: "op4", photo: "/images/tours/parasailing-tour.webp", rateUnit: "single flyer", taxNote: "+ IVA tax",
   desc: "Float above the beach and take in the curve of Manuel Antonio’s coastline. Choose a single, double or triple flight, with the final setup dependent on weather and weight limits.",
   rateDetails: "Regular flight: single $100, double $155, triple $210, plus IVA tax. Deluxe 30-minute flight: single $155, double $255, triple $300, plus IVA. Listed for ages 4+; suitability is confirmed before booking.",
   included: ["Parasailing flight"], bring: ["Beachwear", "Sun protection"] },
].map(tour => ({ ...tour, publicationStatus: "approved", catalogStatus: "planning-example", confirm: true }));
export const reviewedTourIds = [...Object.keys(tourUpdates), ...additionalTours.map(tour => tour.id)];
export function reviewedRate(activity) { return reviewedTourIds.includes(activity.id); }
export const priceUnit = activity => activity.rateUnit || "person";
