import { duplicateQuestions } from "@/lib/faqs";
import { stormFaqs as extraStormFaqs } from "@/lib/faqs/pages";
import type { GuideSection } from "@/lib/guides/types";
import { hailRidgeFigure, windDamageFigures } from "@/lib/topic-photos";
import { wordCount } from "@/lib/words";

const phone = "(713) 909-0034";

export const stormPage = {
  metaTitle: "Houston Storm Damage Help",
  description:
    "Houston storm damage help after hurricanes, hail, wind, and freezes. We tarp, board up, dry the building, and help you document the claim. Call (713) 909-0034.",
  eyebrow: "After the storm",
  title: ["Houston storm", "damage help."] as const,
  lede: "Hurricanes, hail, straight-line wind, and the occasional hard freeze each do something different to a Houston building. This page stays up between storms. When one hits, follow the steps, then call.",
  sections: [
    {
      eyebrow: "First",
      heading: "The order that matters after the weather.",
      paragraphs: [
        "People come first. Stay out of a room with a sagging ceiling, broken glass, or standing water near outlets. Stay off a wet roof, and look for the hole from the ground or from inside. If you smell gas, leave and call the utility. If you are not sure the power is safe, leave the breaker off and stay out of the water.",
        "Then stop more water if you can do it safely from inside: a bucket under a drip, a towel at a door, the main shut off if a pipe burst in a freeze. Photograph wide and close before you throw belongings away or cover an opening. Call " +
          phone +
          " and say whether the roof is open, a window is gone, or water is on the floor. Text the same number if you cannot talk. The form on the emergency page asks us to call you back. We'll call you back as soon as we can. A citywide storm can slow that down.",
      ],
      points: [
        { title: "Do not climb", body: "A wet slope after a Houston squall is how people get hurt. Look from the ground and from inside." },
        { title: "Photograph", body: "The opening, the wet rooms, and the belongings. The photo log on this site is a room-by-room way to do that." },
        { title: "One call", body: "Say house, apartment, or commercial building, and the neighborhood. Access codes belong in that call." },
      ],
    },
    {
      eyebrow: "Hurricane",
      heading: "Gulf storms, June through November.",
      paragraphs: [
        "Hurricane season runs June 1 through November 30. A Gulf storm can lift shingles from Galveston and Clear Lake inland through Pearland, Houston, and Katy, throw limbs through roofs in Memorial and The Woodlands, and push rain through flashing for days after the eye has gone. The first construction job, when the wind lets a crew up, is often a tarp so the next band stays outside. Board-up is the broken window or door. They are different tasks and a bad storm needs both.",
        "A crew stays off the roof during lightning and in wind that is not safe. Waiting for daylight is the right call even when a ceiling is dripping. We do this for houses, apartment communities, and low commercial roofs. A property manager should have unit numbers and a way onto the roof ready. We work for the person who calls us. We are independent of every insurer. Our [restoration company in Houston](/restoration-company-houston) does that water and storm damage work from our office in west Houston.",
      ],
      points: [
        { title: "Tarp", body: "A cover buys time. It is not a roof and it is not a warranty. The roofing and tarp pages say what the permanent step is." },
        { title: "Board-up", body: "Glass and doors get a rigid cover. Plywood is temporary until the real closure is available." },
        { title: "Interior", body: "Wet insulation does not wait for an adjuster to visit. Drying can start while the roof decision is still open." },
      ],
    },
    {
      eyebrow: "Hail and wind",
      heading: "Spring squalls and hail on asphalt roofs.",
      figure: hailRidgeFigure,
      moreFigures: windDamageFigures,
      paragraphs: [
        "Hail and straight-line wind are not only a hurricane problem. Spring and summer squalls mark roofs in Katy, Cypress, Sugar Land, and The Woodlands and still leave the house looking ordinary from the street. Bruised shingles, a cracked skylight, and gutters pulled off a corner are the clues. Interior stains may show up on the next rain, not the day of the hail. We inspect before we say a repair will hold or the roof needs to come off.",
        "We photograph the roof and any wet rooms before a tarp hides the opening. We can meet an adjuster on site. Your insurer decides whether the marks are hail or wear, and whether the claim pays. Wind deductibles on Texas policies are often a percentage of the amount the policy lists for the house, and they are not the same as a plumbing deductible. That is a reason to read your policy. It is not a quote of your deductible, and we will not invent the percentage.",
      ],
      points: [
        { title: "All slopes", body: "The front can look calm while the west slope took the hail. We look at the roof, not the curb." },
        { title: "Gutters", body: "Dented gutters and the soft wood behind them are their own part of the work. A gutter full of leaves is maintenance." },
        { title: "Siding", body: "Wind cracks and lifted courses get photographed. A repair and a full re-side are different jobs." },
      ],
    },
    {
      eyebrow: "Freeze",
      heading: "The week Houston plumbing is not built for.",
      paragraphs: [
        "A hard freeze is uncommon, which is why attic lines, exterior walls, and hose bibs split. The leak often shows up when the ice thaws, as a ceiling stain or a wet garage slab. That is a plumbing loss, not a roof loss, even if both happen in a bad week. Shut the main, open a faucet, do not use a flame, and read the burst-pipe page for the first hour.",
        "Apartment breezeways and exposed commercial lines fail the same night as house attics. Tell us if more than one unit is wet. Water heaters that were left heating an empty tank are a second problem. We dry the building. We do not relight gas heaters.",
      ],
      points: [
        { title: "Thaw morning", body: "Walk the ceilings before you leave. A pipe can hold until the ice melts." },
        { title: "Not flood", body: "A burst attic line is not water rising from the bayou. If the street also came in, say both." },
        { title: "Slab", body: "Water on a Houston slab wicks into drywall. The slab-moisture guide is the closer read when the puddle is gone and the floor is not." },
      ],
    },
    {
      eyebrow: "Buildings",
      heading: "Houses, apartments, and commercial property.",
      paragraphs: [
        "Elite Restorations does this work for homes, apartment complexes, and commercial buildings. A house in Bellaire and a garden complex in the Energy Corridor need the same order: safety, photos, a cover, drying, then a repair estimate. The access is what changes. Gate codes, roof hatches, and who can authorize drywall belong on the first call. We do not enter an occupied unit without the access you arrange.",
        "For an active storm or water emergency, call " +
          phone +
          ", 24 hours a day, 7 days a week. Our office in west Houston is open Monday through Saturday, 8:00 AM to 6:00 PM for a scheduled visit. Family-owned since 1993. You can text the office number. We are not public adjusters. The commercial page is written for managers and owners. The house pages for tarp, board-up, roofing, and water damage are the trade-by-trade versions.",
      ],
      points: [
        { title: "Top floors", body: "Apartment water shows in the highest ceilings first. We list units. We do not dry a whole building from one stain." },
        { title: "Storefronts", body: "An open glass line is weather and security the same night. Board-up is that job." },
        { title: "One team", body: "Tarp, dry-out, and the rebuild can stay here so you are not hiring a second contractor to close the walls." },
      ],
    },
    {
      eyebrow: "Claims",
      heading: "Help with the claim, without a promise of payment.",
      paragraphs: [
        "We help you document hurricane, hail, wind, tornado, and water damage, meet the adjuster on site if you want us there, and write a repair estimate. We stay with the repair and share photos and notes you can pass along. Elite works with your insurance company as your contractor, documents the damage and gives your insurer a repair estimate. We do not interpret the policy or promise approval. Flooding from rising water is often a different policy from wind. Check yours. Any notice deadline is in the policy, so ask your insurer what it says.",
        "A tarp, a board-up, water removal, and drying are the steps that limit more damage. Many policies expect you to take those steps. Whether this policy pays for them is your insurer's decision. Keep claim numbers, dates, and names. The insurance claims page, the photo log, and the pages about major Texas insurers show where our help stops. Their logos are not ours, and we are not affiliated with them.",
      ],
      points: [
        { title: "Photos before the cover", body: "Once the tarp is on, the opening is hidden. Shoot it first when it is safe." },
        { title: "Estimate", body: "Our number is the price of the construction. The claim payment is whatever the insurer allows." },
        { title: "Tornado", body: "If the area is safe to enter, the work is still photos, temporary protection, and drying. Your insurer still decides coverage." },
      ],
    },
    {
      eyebrow: "Cost",
      heading: "What a storm visit actually prices.",
      paragraphs: [
        "There is no flat storm price. A single tarp on a walkable one-story roof often plans around a few hundred dollars to about $2,000. A board-up of a ground-floor opening often plans in a similar band, a few hundred dollars to about $1,500, and more for a glass line or a second story. Drying one wet room often plans in the low thousands. A roof replacement, if the roof will not hold, is a different number. Many Houston houses plan a replacement around $12,000 to $24,000. Those are planning ranges, not quotes, and they are not deductibles.",
        "Drying, glass, and a new roof stay as separate prices. We price what we can see. In a citywide storm, the form does not reserve a truck. Call " +
          phone +
          ", tell us the address and whether water is still coming in, and we will say the next safe step.",
      ],
      points: [
        { title: "Separate jobs", body: "Tarp, board-up, dry-out, and a new roof are different jobs. We label them that way." },
        { title: "The deductible", body: "Yours is on the declarations page, or you can ask your agent. We do not have that number." },
        { title: "No lock-in", body: "A tarp buys time. Replacing the roof is a later decision, not part of the tarp." },
      ],
    },
  ] as const satisfies readonly GuideSection[],
  faqs: [
    { q: "What should I do first after a Houston storm?", a: "Stay off the roof, keep people out of sagging ceilings and water near power, photograph the damage, and call " + phone + " if the building is open or wet." },
    { q: "Do you tarp roofs and board up windows?", a: "Yes. A tarp is the roof. Board-up is the wall and the glass. We do both for houses, apartments, and commercial buildings when it is safe." },
    { q: "Will you come during the storm?", a: "Not onto a roof during lightning or unsafe wind. Call and we will tell you the next safe step. The online form asks us to call you back. We'll call you back as soon as we can." },
    { q: "Do you help after hurricanes, hail, wind, and freezes?", a: "Yes. They damage buildings differently. We document the one you have, dry what got wet, and estimate the repair. Your insurer decides the claim." },
    { q: "Is flood the same as storm damage?", a: "No. Rising water is often a different policy from wind or hail. Check your policies. We write bayou water down as flooding, not as a plumbing break." },
    { q: "Can property managers call?", a: "Yes. For an active emergency, we answer 24 hours a day, 7 days a week. Have the address, the access, and which units are wet. The commercial page is written for that call. Office hours and scheduled visits are Monday through Saturday, 8:00 AM to 6:00 PM. Sunday the office is closed." },
    { q: "How do I make a photo log?", a: "Wide shots, close shots, the source, and the belongings, before cleanup. The guide on this site walks through a room-by-room log. It does not create coverage." },
    { q: "What does emergency tarping usually cost?", a: "Many single openings on a walkable roof plan around a few hundred dollars to about $2,000. Steeper or larger openings cost more. That is a range, not a quote, and it is not a new roof." },
    { q: "Do you handle my insurance claim?", a: "We help with photos, the steps that limit more damage, an on-site meeting, and a repair estimate. We send our estimate to your insurance company for approval and work through it with the adjuster. We are not public adjusters. Your insurer decides coverage and payment." },
    { q: "Where are you, and when do you answer?", a: "Our office in west Houston. Family-owned since 1993. Call " + phone + ", 24 hours a day, 7 days a week, for an active storm or water emergency. Office hours for scheduled visits are Monday through Saturday, 8:00 AM to 6:00 PM. Text us at the same number." },
    { q: "Which neighborhoods do you cover?", a: "Greater Houston, including Houston, Westchase, Alief, the Energy Corridor, Katy, Sugar Land, Bellaire, Memorial, The Woodlands, Pearland, Clear Lake, and Galveston. The visit is at the property." },
    ...extraStormFaqs,
  ],
};

export function stormPageWords() {
  return wordCount([
    stormPage.lede,
    ...stormPage.sections.flatMap((section) => [
      section.eyebrow,
      section.heading,
      ...section.paragraphs,
      ...(section.points ?? []).flatMap((point) => [point.title, point.body]),
    ]),
    ...stormPage.faqs.flatMap((faq) => [faq.q, faq.a]),
  ]);
}

const stormWords = stormPageWords();
if (stormWords < 1800) {
  throw new Error(`Storm page is ${stormWords} words, under 1800`);
}
if (stormPage.faqs.length < 18) {
  throw new Error(`Storm page needs at least 18 FAQs, has ${stormPage.faqs.length}`);
}
const repeatedStormFaqs = duplicateQuestions(stormPage.faqs);
if (repeatedStormFaqs.length > 0) {
  throw new Error(`Storm page repeats FAQ: ${repeatedStormFaqs.join(" | ")}`);
}
