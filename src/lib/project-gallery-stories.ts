import { assertCopyAllowed } from "@/lib/copy-guards";
import { getProject } from "@/lib/projects";

export type GalleryStory = {
  slug: string;
  place: string;
  scope: string;
  materials: string;
  process: string;
  captions: readonly string[];
};

const collectionPlace =
  "This page is a collection of finished Houston-area photographs, not one recorded address. The project notes do not name a single neighborhood, a subdivision, or the year the house was built. Elite Restorations works from our office in west Houston and has been family-owned, serving Houston since 1993. A visit still starts with the house in front of us, including slab or pier-and-beam, the rooms that stay occupied, and Gulf humidity that keeps interior materials from drying the way a dry climate would.";

const stories: Record<string, Omit<GalleryStory, "slug" | "captions">> = {
  "coffered-ceilings-marble-islands": {
    place: collectionPlace,
    scope:
      "The remodel scope on these kitchens is the ceiling, the island, and the cabinet line, not a new wing on the house. Coffered grids, marble islands, slab backsplashes, and crown on custom cabinetry are the work you can see. Recessed lights sit in the coffers so the ceiling is a finished plane, not an empty box. The rooms are meant to be cooked in: layered lighting, a generous island, and storage that meets the ceiling cleanly. We do not add rooms or pour a new slab for this kind of kitchen. Interior changes stay inside the existing footprint, including a wall that can come out only after we know whether it carries the roof.",
    materials:
      "Marble on an island and a slab backsplash has to be templated after the boxes are set, because a wall that is out of square will show at the stone edge. Coffers are carpentry: layout, blocking, and a paint finish that hides the joints. Crown and cabinet boxes are fitted to the actual ceiling height, which in Houston houses is often lower over a hallway than it looks in a photo. Pendants and a chandelier are placed after the island location is fixed, so the light lands on the work surface. Humidity matters for painted millwork and for stone that sits near a sink. We talk through sealing and daily cleaning before the slab is ordered.",
    process:
      "A kitchen like these starts with a visit: measure the room, the path from sink to range, and the floor height at the next room. Cabinets are ordered after that list is written. The ceiling work and the boxes go in before the stone is templated. Counters, backsplash, and lighting follow. The close is a walkthrough of the finished kitchen. The photographs on this page do not record one start date or one finish date, so this page does not invent a day count. Call (713) 909-0034 to request an estimate for the kitchen you have.",
  },
  "timber-and-lantern-light": {
    place: collectionPlace,
    scope:
      "These kitchens use wood as the through-line: exposed or beamed ceilings, wood islands, wood range hoods, and lantern pendants. The remodel scope is interior millwork and the cooking room, not an addition. A beamed ceiling changes how the room feels without moving the exterior walls. A wood hood and a slatted island are finish carpentry that has to line up with the cabinets and the stone. Lantern and gold-accent pendants are part of the same plan, placed after the island and the hood are located. The photographs show lived-in warmth that is still measured: wood on the ceiling, on the hood, and on the island, with the rest of the room kept quieter.",
    materials:
      "Wood in a Houston kitchen has to live with humidity. Beams, hoods, and islands are finished so they can be wiped, and the species and stain are chosen against the cabinets that stay or the cabinets that are new. A slatted island face is a repeated cut; the slats have to be even or the island looks unfinished from the stool side. Lantern pendants need a ceiling box that lands on a beam or a coffer, not in a random bay. Stone or marble behind the range is templated after the hood is hung, so the slab meets the hood without a gap. Hardware and pendant metal are chosen together so brass or black does not fight the wood.",
    process:
      "The visit records ceiling height, existing beams if any, and whether a hood can vent outside. Millwork drawings follow. Beams or a plank ceiling go in before the hood and the pendants. Cabinets and the island are set, then the stone. The walkthrough checks the hood, the light over the island, and the joints in the wood. These gallery photographs are not one job with a published start and finish, so no duration is stated here. A real schedule comes from the house on the visit. Call (713) 909-0034, Monday through Saturday, 8:00 AM to 6:00 PM.",
  },
  "vaulted-rooms-waterfall-islands": {
    place: collectionPlace,
    scope:
      "The rooms on this page are open plans under vaulted ceilings, anchored by waterfall-edge islands where the counter material continues down the sides to the floor. The remodel scope is the kitchen volume that already exists: ceiling, island, pendants, and the finishes that pick up brass, black, and glass. A vaulted room shows every joint, so the island and the lighting have to be planned as one composition. Mixed-metal pendants — brass dome, globe, and glass — mark the island and match the fixtures. This is interior remodeling inside the current footprint. We do not raise a roof or add a room to create the vault.",
    materials:
      "A waterfall edge is a stone or quartz detail: the top and the two ends are cut so the vein or the pattern turns the corner. That cut is templated after the island cabinet is level. In a tall room, pendant drop length is measured from the finished ceiling, not guessed from a catalog. Brass, black, and glass can share a room if the faucet and the cabinet pulls agree with at least one of those metals. Flooring that meets the island has to be flat, because a waterfall panel shows a gap at the floor if the slab is uneven. Houston humidity is a reason to keep the island finish wipeable and the floor transitions tight at the kitchen edge.",
    process:
      "We start by standing in the room and looking up: vault, beams if present, and where the island can sit without blocking the path. The island cabinet is built or set, then the top is templated. Pendants are hung after the island location is final. The walkthrough looks at the waterfall corners, the pendant height, and the floor at the island. These photographs are a collection, not one dated job, so this page does not state a start month or a finish month. Call (713) 909-0034 to request an estimate for a vaulted kitchen.",
  },
  "hoods-ranges-and-cooking-walls": {
    place: collectionPlace,
    scope:
      "The cooking wall is the part of these kitchens you notice first: a custom range hood, a deep farmhouse sink, and cabinetry in navy or dark lowers. The remodel scope is that wall and the island that faces it, including quartz counters, a gooseneck faucet, and woven shades where the photographs show them. Colored cabinetry is a finish choice that has to survive cooking grease and Houston humidity. A farmhouse sink changes the cabinet below it and the faucet reach. This work stays inside the existing kitchen. We do not add a breakfast room or pour new concrete to make the cooking wall larger.",
    materials:
      "A custom hood is carpentry and a vent path. It has to line up with the range and with the backsplash, whether that backsplash is chevron tile, subway tile, or stone. Quartz on the island is templated after the boxes are set, and the sink cutout is part of that template. A gooseneck faucet needs clearance under the hood or at the island sink. Navy and dark lowers show dust and water spots, so the finish is chosen for wiping. Woven shades are a window treatment, not structure; they are measured after the trim is final. Grout and caulk at the sink and the range are part of the cooking wall, not an afterthought.",
    process:
      "The visit measures the range, the hood path to the outside, and the sink wall. Cabinets and the hood are ordered from that list. The hood is hung, the backsplash is set, then the counters. The faucet and the shades go in after the stone. The walkthrough runs water at the farmhouse sink and checks the hood over the range. These gallery photographs do not publish one job date, so no timeline in days is invented here. Call (713) 909-0034 to request an estimate for the cooking wall in your kitchen.",
  },
  "marble-showers-and-patterned-floors": {
    place: collectionPlace,
    scope:
      "These bathrooms are showers and tubs built to live with water: marble, pebble, herringbone, and large-format tile, with niches, handheld and body-jet fixtures, frameless glass, glass block, and freestanding or matte-black tubs. The remodel scope is the wet room inside the existing bath. Patterned and hex floors add rhythm underfoot, and glass keeps the rooms open. Waterproofing goes on the walls and the pan before the finish tile. Tile and glass are not the waterproofing. A drain stays put on a Houston slab unless the visit shows it has to move. We do not add a bathroom onto the house for this work.",
    materials:
      "Large-format marble-look tile leaves fewer grout lines on the wall. A pebble or hex floor has many joints, so the layout and the drain have to be planned together. Niches are built into the waterproof layer, not cut in afterward. Frameless glass is measured after the tile is set. A freestanding tub needs a floor that is flat and a filler that reaches the tub. Gold or matte-black fixtures are chosen with the glass and the tile, not after. In Houston humidity, a fan that vents outside matters as much as the tile. Grout at a pebble floor is cleaned as part of living with the room.",
    process:
      "The visit looks at the pan, the valve, the drain, and the door swing. Demolition opens the wet walls. Waterproofing, pan, and niches come next. Tile, then glass, then fixtures. The walkthrough runs the shower and checks the curb and the glass. These photographs are finished rooms from more than one bath, and they do not record one start date, so this page does not invent a duration. Call (713) 909-0034 to request an estimate for the bathroom you have.",
  },
  "vanities-gold-and-glass": {
    place: collectionPlace,
    scope:
      "The vanity is what you see first in these bathrooms: double vanities in white, navy, taupe, and light wood, framed by oval, arched, and gold-trimmed mirrors. Marble counters, mosaic floors, and gold or matte-black hardware give each room its own character. The remodel scope is the vanity wall, the top, the mirrors, and the floor that meets them, inside the existing bath. A linen cabinet or a beamed ceiling, where the photographs show them, is part of that same room. This is interior remodeling. We do not add a dressing room onto the house to make the vanity longer.",
    materials:
      "A double vanity has to fit the wall, the door swing, and the plumbing that is already there. Marble or stone tops are templated after the cabinet is set and level. Oval, arched, and gold-framed mirrors are hung after the sconces or the vanity lights are located. Mosaic or marble floors need a flat substrate and a transition at the door. Gold and matte-black pulls show water spots; the finish is chosen for a wet room. Painted navy or taupe cabinets need a finish that can be wiped. Houston humidity is a reason to keep the vanity off a wet floor with a proper toe kick and sealed edges.",
    process:
      "The visit measures the vanity wall, the existing valves, and the floor height at the door. The cabinet is set, the top is templated, then the mirrors and the lights. The walkthrough opens every drawer and runs both sinks. These gallery photographs are a collection, not one dated job, so no day count is stated. Call (713) 909-0034 to request an estimate for a vanity wall.",
  },
  "charcoal-cream-and-wallpaper-baths": {
    place: collectionPlace,
    scope:
      "These powder rooms and primary baths use a clear point of view: deep charcoal walls, patterned tile showers, cream vanities, and wallpapered rooms. The remodel scope is paint or wallpaper, the vanity, and the shower tile, inside a small existing room. A powder room can carry a feature wall because the room is small and the fixture count is low. A patterned shower next to charcoal walls needs the grout and the metal to agree. Wallpaper in a bath is a finish that has to live with humidity. This work does not add a powder room onto the house.",
    materials:
      "Charcoal paint shows roller marks and water splash, so the wall prep and the sheen matter. Patterned shower tile is laid out from the center of the wet wall so the pattern does not die in a sliver at the corner. Wallpaper in a Houston bath needs a wall that is dry and a product meant for a humid room; we do not paper over a damp wall. A cream or carved wood vanity is set level before the top. Glass on the shower is measured after the tile. Floor marble or tile meets the vanity toe kick without a gap. Fan exhaust still has to leave the house.",
    process:
      "The visit looks at the existing vanity, the wet wall, and whether the room is a powder room or a full bath. Walls are repaired and dried before paint or paper. The shower is waterproofed, then tiled. The vanity and the glass follow. The walkthrough checks the feature wall, the shower, and the fan. These photographs do not record one neighborhood or one finish date, so no duration is invented. Call (713) 909-0034 to request an estimate.",
  },
  "floors-that-hold-the-room": {
    place: collectionPlace,
    scope:
      "The floors on this page are wood, wood-look, and tile in dark, light, and patterned finishes: hallways, entries, stair landings, and open rooms. The remodel scope is the floor plane and the transitions, including tile that flows into a shower. Wide plank, chevron, hardwood, stone-look tile, and patterned tile each ask for a different substrate. Stairs and landings are part of the floor when the photographs show treads in the same material. A Houston slab that is out of flat will telegraph through large tile or a stiff plank. This work replaces or refinishes floors inside the house. It does not add square footage.",
    materials:
      "Wood and wood-look plank need a dry, flat base. On a slab, moisture and high spots are checked before the floor is ordered. Chevron is a layout, not just a color: the centerline is set so the pattern meets the walls evenly. Tile needs thinset, grout, and movement joints. Stone-look tile in an entry has to meet the stair and the door threshold. A shower floor is waterproofed; living-room tile is not the same assembly. Transitions at doorways keep the new floor from catching a door that already swings tight. Houston humidity is a reason to acclimate wood and to keep wet rooms in tile.",
    process:
      "The visit measures the rooms, the door swings, and the slab or the subfloor. Prep comes before the finish floor. Stairs, if they are in scope, are planned with the field floor so the nosing and the landing match. The walkthrough checks transitions, hollow spots, and the last doorway. These gallery photographs are a collection without one published job date, so no duration is stated. Call (713) 909-0034 to request an estimate for the floors in your house.",
  },
  "hearths-in-stone-and-marble": {
    place: collectionPlace,
    scope:
      "The fireplace is the room's anchor on this page: double-height marble, linear tile walls, herringbone surrounds, stone great-room fireplaces, and some walls with lit shelving. The remodel scope is the surround, the mantel, and the wall around the existing firebox, inside the living room, bedroom, or great room that is already there. A linear firebox on a tall marble wall is a different layout from a herringbone surround with a white mantel. Lit shelving is millwork beside the tile. We do not add a chimney chase or a new room to create a fireplace wall.",
    materials:
      "Tile or stone next to a firebox is chosen for heat, even if the fire is used rarely. Marble, herringbone layouts, and stacked stone each need a flat wall and a layout that centers on the opening. A mantel is carpentry sized to the room, not a catalog length that crowds the wall. Lit shelves need blocking and a wire path before the finish goes on. Grout color changes how herringbone reads from the sofa. Houston humidity is less of a driver here than heat and a wall that may have old cracks; those cracks are seen before anything is covered.",
    process:
      "The visit looks at the firebox, the hearth, and the wall. The layout is drawn with the mantel so the scale fits the room. Tile or stone goes on, then the mantel and any shelves. The walkthrough checks the opening, the joints, and the mantel level. These photographs are a collection, not one dated job, so no duration is invented. Call (713) 909-0034 to request an estimate for a fireplace wall.",
  },
  "tile-as-detail": {
    place: collectionPlace,
    scope:
      "These backsplashes carry a pattern you can see across the room: chevron, herringbone, geometric, and ornate ceramic, behind ranges and above counters, with details such as a gold faucet or a pot filler. The remodel scope is the wall between the counter and the upper cabinets or the hood, inside the existing kitchen. The pattern is centered on the range, the hood, or the window that is actually seen from the door. A short wall shows every cut. This work does not require a new kitchen layout unless the visit shows the wall itself has to change.",
    materials:
      "Chevron and herringbone are layouts: the centerline is marked before mortar. Geometric and arabesque tile need the same care at outlets, which have to land inside the pattern. Marble tile beside a stone counter is chosen so the two stones do not fight. A gold faucet or pot filler is located before the tile so the hole is in the right joint. Grout is chosen for a kitchen that is wiped daily. The counter is protected if it stays. Houston humidity is a reason to keep the wall dry and the caulk at the counter clean.",
    process:
      "The visit measures the wall, the outlets, and the counter edge. Old tile comes off if the wall is sound. The pattern is centered, then set, then grouted. The faucet or pot filler is finished after the tile. The walkthrough looks at the centerline, the cuts, and the caulk at the counter. These photographs are a collection without one job date, so no duration is stated. Call (713) 909-0034 to request an estimate for a backsplash.",
  },
  "stairs-beams-and-millwork": {
    place: collectionPlace,
    scope:
      "This carpentry is noticed by the way it feels under your hand: geometric wood trim along a stair, dark treads against paneling, and exposed beams over an open plan. The remodel scope is interior millwork on the stair wall, the treads, and the ceiling beams, inside the existing house. A geometric panel has to meet the stair pitch. Dark treads against white paneling make every joint visible. Beams over an open kitchen and a stone fireplace change the ceiling without moving exterior walls. We do not add a stair tower or a new floor to create this millwork.",
    materials:
      "Stair treads are chosen for wear and for the finish on the floor they meet. Paneling is laid out so the geometry stays even as the stair rises. Beams are sized and finished to the room; they are not decoration glued to drywall without blocking. Paint or stain on millwork in Houston has to live with humidity and with hands on the rail. Fasteners are set and filled so the panel reads as one plane. If a wall is opened to expose structure, we first learn whether that wall carries load.",
    process:
      "The visit measures the stair, the existing trim profile, and the ceiling. Millwork is cut to those measurements. Panels and treads go in, then the beams if they are in scope. The walkthrough is done with a hand on the rail and a look up at the beams. These three photographs are a collection, not one dated job, so no duration is invented. A stair that already has a worn tread is judged on the stair, not from one photo of the wall. If the floor at the bottom of the stair is also changing, that floor is planned with the treads so the nosing and the landing meet. Call (713) 909-0034 to request an estimate for stair or beam carpentry.",
  },
  "roofs-read-from-above": {
    place:
      "These roof photographs are a collection of Houston-area houses with brick, stone, and siding, not one recorded address. The notes do not name a single neighborhood or the year each house was built. A full re-roof finished in 2025 on a two-story stone home in Katy, Texas, is documented on the Stone Home Re-Roof in Katy project page. Elite Restorations works from our office in west Houston and has been family-owned since 1993. Roof work starts on the roof, when it is safe to walk it, because a street view does not show every slope, valley, or soft deck.",
    scope:
      "The scope on this gallery is roofing: the layer under the shingles, the finished shingles, and the gable details on brick, stone-veneer, and siding exteriors. One photograph shows a brick home with the old shingles off and underlayment going on. Others show finished multi-gable architectural shingle roofs, dormers, attic vents, and a roof over a backyard pool. Missing or worn shingles are a roof problem first. Siding appears where the roof meets the wall. This is repair or replacement of the roof that is there. It is not a new story on the house.",
    materials:
      "Underlayment goes on after the old roof is off and the deck is seen. Soft decking, if it is found, is discussed before it is covered. Architectural shingles, drip edge, flashing, and vents are part of a finished roof. A gable vent and the flashing at a wall or a chimney are details that leak if they are skipped. Color is chosen against brick, stone, or siding, and against any review the address requires. Hail and wind on Houston roofs are judged on the roof, with photographs, not from the curb. A tarp is temporary protection if the roof is open; it is not the new roof.",
    process:
      "The visit walks the roof when it is safe, photographs the slopes, and says whether a repair will hold or a replacement is the work. Tear-off exposes the deck. Underlayment, flashing, and shingles follow. The walkthrough is the finished roof and the cleanup. The collection photographs do not share one start date. The Katy stone-home re-roof is recorded as finished in 2025; that page holds those three job photographs. Call (713) 909-0034 to request an estimate for the roof on your house.",
  },
  "storm-and-water-response": {
    place: collectionPlace,
    scope:
      "The first call is about stopping the damage. These photographs show tarps secured over full and partial roofs so water stays out, and air movers drying a room after water got in. The scope is emergency protection and drying, the practical work that comes before any rebuild. An aerial view of a blue tarp on a whole roof is a different job from a partial tarp with bare patches nearby. Air movers in a room with the lower wall opened are drying the structure, not decorating it. Rebuild of kitchens, baths, and floors comes after the structure is dry. This page does not describe a finished remodel.",
    materials:
      "A tarp is fastened so wind does not lift it, covering the open area and the path water would take into the house. Partial coverage is used when only part of the roof is open. Air movers and, when needed, dehumidifiers dry wet rooms after the water is stopped. Lower drywall is opened when the water wicked up the wall, so the cavity can dry. We photograph conditions for the owner and, when there is a claim, for the insurer. The insurer decides coverage and payment. We are not public adjusters. The work on this page is drying and repair.",
    process:
      "The first step is to stop more water from entering: tarp the roof, or shut off a supply if the water is from inside. Then the wet rooms are dried, with equipment placed where the water traveled. Moisture is checked before walls are closed. Rebuild is a separate scope, written after the house is dry. These photographs do not record one storm date or one drying duration, so no day count is invented. If the roof is open or the house is wet, call (713) 909-0034.",
  },
  "exteriors-renewed": {
    place: collectionPlace,
    scope:
      "These exteriors show farmhouse board-and-batten, finished corners, soffit and sconce details, a rear deck with glass doors, and an upgrade captured mid-project with ladders still on the wall. The remodel scope is siding and the trim around it, on the house that is already there. Board-and-batten over a brick base is a different wall from a finished corner with black trim. Lantern sconces at an entry are part of the same exterior when the photographs show them. A wood porch and glass doors sit in the siding wall. This is exterior cladding and trim. It is not a room addition.",
    materials:
      "Board-and-batten is a layout of boards and battens that has to stay plumb at corners and around openings. Flashing at windows, doors, and the roof-to-wall joint keeps water out of the wall. Soffit and fascia close the eave. Sconces need a box and a wire path before the siding is closed. A brick base that stays is flashed where the new siding meets it. Paint or factory finish is chosen for sun and Gulf humidity. Mid-project photographs show the wall before the last trim is on; the finished corner is the standard the walkthrough uses.",
    process:
      "The visit looks at the existing cladding, the openings, and the eaves. Old siding comes off where the scope requires it, and the wall is seen. New siding, trim, and flashing go on. Sconces and the last paint follow. The walkthrough checks corners, openings, and the eave. These photographs do not record one neighborhood or one finish date, so no duration is invented. Call (713) 909-0034 to request an estimate for siding.",
  },
  "blackhorse-ranch-cypress": {
    place:
      "This job is a house in the BlackHorse Ranch South neighborhood of Cypress, TX 77433. The project notes record the neighborhood, the city, and the ZIP, and they record that the work was finished in October 2026. They do not record the year the house was built, so this page does not invent a home era. The photographs show the downstairs rooms, the stairs, and the kitchen of that house. Elite Restorations finished the downstairs flooring, the stair treads, and the kitchen. We are family-owned and have been serving Houston since 1993, from our office in west Houston.",
    scope:
      "The old flooring came out across the downstairs. The rooms were prepped and contained, with air movers set out. Self-leveling compound was poured to flatten the slab. Wood-look luxury vinyl plank went into the dining room and the living room. The stairs received new treads in the same wood-look finish. The kitchen received new shaker-style cabinets, quartz countertops and backsplash, and an undermount stainless sink. Before photographs of the kitchen show the cabinets removed, a worn sink, and a refrigerator beside a bare counter. The scope is that downstairs floor, those stairs, and that kitchen, inside the existing house.",
    materials:
      "Self-leveling compound is a slab prep, used here because the downstairs slab needed to be flattened before the new floor. Wood-look luxury vinyl plank is the finish in the dining room and the living room, and the stair treads match that finish so the stair does not change color at the landing. Shaker-style cabinets, quartz counters, a backsplash, and an undermount stainless sink are the kitchen materials named in the project notes. Air movers on the prep photographs are part of containing and drying the rooms while the floor was open. Transitions at the stairs and the rooms were finished with the same plank.",
    process:
      "The recorded sequence is tear-out of the old downstairs flooring, prep and containment with air movers, self-leveling compound on the slab, then the wood-look plank in the dining room and living room, matching stair treads, and the kitchen with shaker cabinets, quartz, backsplash, and the undermount sink. The work was finished in October 2026. The notes do not publish a start day or a day count, so this page does not invent one. Call (713) 909-0034 to request an estimate for floors or a kitchen.",
  },
  "katy-composite-deck": {
    place:
      "This deck is in Katy, Texas. The project notes record the city and that the deck was completed in October 2024. They do not record a subdivision name or the year the house was built, so this page does not invent those facts. The photographs show a low platform along the back of the house, a white hot tub at one end, red rock at the base, and trees and a black fence along the yard. Elite Restorations built this new gray-brown composite deck. We are family-owned and have been serving Houston since 1993.",
    scope:
      "The scope is a new composite deck and a hot tub platform, not a remodel of the interior. The deck forms a low platform along the back of the house, with matching fascia, built-in steps, and a white hot tub at one end. Photographs show the hot tub open and closed, the fascia, the steps, and the full length of the deck from the yard. Red rock sits at the base. This is exterior carpentry on the existing house. It is not a room addition.",
    materials:
      "The deck boards are gray-brown composite, with matching fascia. Composite is used here as the walking surface and the platform for the hot tub. Built-in steps are part of the same deck, so the rise from the yard matches the platform. The fascia closes the edge. Red rock at the base is the ground finish shown in the photographs. A hot tub on a deck needs a platform that is flat and framed for that load; the photographs show the tub sitting on the finished deck. Houston sun and rain are why the walking surface and the fascia have to shed water and stay fastened.",
    process:
      "The recorded facts are that Elite Restorations built this new gray-brown composite deck in Katy and that it was completed in October 2024. The photographs show the finished platform, the steps, the fascia, and the hot tub. The notes do not publish a start day or a day count, so this page does not invent one. A deck visit looks at the back of the house, the yard, and where the steps should land. Call (713) 909-0034 to request an estimate for a deck.",
  },
  "stone-home-re-roof-katy": {
    place:
      "This re-roof is on a two-story stone home in Katy, Texas. The project notes record the city, the two-story stone exterior, and that the work was finished in 2025. They do not record a subdivision or the year the house was built, so this page does not invent those facts. The photographs show a dumpster trailer in front of the house, the crew tearing the old roof down to the decking, and the crew installing brown architectural shingles above a white pergola. Elite Restorations is family-owned and has been serving Houston since 1993.",
    scope:
      "The scope is a full re-roof. The crew tore off the old roof down to the decking and installed new brown architectural shingles. The photographs show the tear-off, a Ford F-250 and dumpster trailer in the driveway, and the crew on the roof during the shingle install. A vertical video on this page follows the same job from the trailer and the tear-off through the new brown shingles. This is replacement of the roof on the existing house. It is not a new story.",
    materials:
      "The finish material named in the notes is brown architectural shingles. Tear-off down to the decking is how the crew sees the wood before the new roof goes on. Soft decking, if found, is part of that look at the wood. Underlayment, flashing, and vents belong to a full re-roof even when the photographs emphasize the tear-off and the finished shingles. The stone exterior and the white pergola are the house details visible in the photographs; the roof color was chosen as brown architectural shingles. Hail and wind on a Katy roof are judged on the roof, with photographs.",
    process:
      "The recorded sequence is tear-off of the old roof down to the decking, then installation of new brown architectural shingles, finished in 2025. The notes do not publish a start day or a day count, so this page does not invent one. A re-roof visit walks the roof when it is safe and says whether a repair will hold. Call (713) 909-0034 to request an estimate for a roof replacement.",
  },
  "little-woodrows-katy-freeway": {
    place:
      "This is commercial work at Little Woodrow's on the Katy Freeway, a sports bar in the Houston area. The project notes record the business name, the Katy Freeway location, and that the work was completed in June 2024. They do not record a residential neighborhood or a home era, because this is not a house. The photographs show restrooms and the bar floor. Elite Restorations completed the flooring, wall paneling, and restroom tile. We are family-owned and have been serving Houston since 1993.",
    scope:
      "The scope is flooring, wall paneling, and restroom tile. Photographs show wood-look wall tile, wall-mounted urinals, marble sink counters, gray and dark wood-look planks on the bar floor, wood wall paneling under the screens, brick, and exposed ductwork. A video on this page shows the flooring, paneling, and restroom tile. The work is a commercial interior refresh of those finishes. It is not a new building.",
    materials:
      "Wood-look plank is the floor in the bar areas, in gray, dark, and light tones as the photographs show. Wood wall paneling sits under the screens. Restroom walls use wood-look tile, with marble sink counters, wall-mounted urinals, and sinks. Brick that stays is a finish the new floor meets. Commercial floors and restroom tile have to take daily traffic and cleaning. Transitions at doorways and at brick are part of the floor. The notes do not name a plank brand, so this page does not invent one.",
    process:
      "The recorded fact is that the flooring, wall paneling, and restroom tile were completed in June 2024. The notes do not publish a start day or a day count, so this page does not invent one. A commercial visit looks at the rooms that stay open, the restrooms, and the floor that has to meet brick and doorways. Call (713) 909-0034 to request an estimate for a commercial refresh.",
  },
  "wood-look-flooring-katy": {
    place:
      "This floor is in a home in Katy, Texas. The project notes record the city and that the floors were finished in 2026. They do not record a subdivision or the year the house was built, so this page does not invent those facts. The photographs show the living room, the kitchen island, an upstairs landing, an open room with columns, a bedroom, a stone fireplace, and doorways where the new floor meets carpet or tile. Elite Restorations installed the wood-look floors. We are family-owned and have been serving Houston since 1993.",
    scope:
      "The scope is wood-look floors through the living room, the kitchen, the dining area, and the bedrooms, with a clean transition at every doorway. Photographs show the plank meeting carpet at one door and tile through the next, the living room in front of a stone fireplace, the floor beside the kitchen island, an upstairs landing next to carpeted stairs, an open room with columns, and a bedroom seen through a doorway. The stairs in these photographs stay carpeted where the pictures show carpet. This is a floor replacement inside the existing house.",
    materials:
      "The finish named in the notes is wood-look flooring. The photographs show a plank that reads as wood across the living areas. Doorway transitions are part of the install, because a new floor that sits proud of carpet or tile will catch a foot and a door. A stone fireplace and a kitchen island are the room details the floor has to meet cleanly. The notes do not name vinyl, laminate, or solid wood as the product, so this page does not invent the product type. The related service links cover wood, vinyl, and laminate because those are the floor trades; the visit decides which product fits the house. The base has to be dry and flat before any of those products go down.",
    process:
      "The recorded facts are that the wood-look floors were installed in a Katy home in 2026, through the living room, kitchen, dining area, and bedrooms, with a clean transition at every doorway. The notes do not publish a start day or a day count, so this page does not invent one. A floor visit measures the rooms, the door swings, and the base. Call (713) 909-0034 to request an estimate.",
  },
  "stairs-floors-refresh-the-woodlands": {
    place:
      "This floor and stair work is in The Woodlands, Texas. The project notes record the city and that the work was finished in 2026. They do not record a village name or the year the house was built, so this page does not invent those facts. The photographs show upstairs stairs, landings, a game room, a hallway, and bedrooms. Elite Restorations installed new pre-finished wood flooring planks upstairs, with matching stair treads and risers, white trim, and dark iron rails. We are family-owned and have been serving Houston since 1993.",
    scope:
      "The scope is the upstairs floor and the stairs. Pre-finished wood planks run from the staircase and landing through the game room, hallway, and bedrooms. Stair treads and risers match the new floor. White trim and dark iron rails stay as the stair details the photographs show. The work is interior flooring and stair finish in the existing house. It is not a new stair tower.",
    materials:
      "The notes name pre-finished wood flooring planks and matching stair treads and risers. Pre-finished wood arrives with the finish already on the board, so the install is about layout, fastening, and clean cuts at the trim. Matching treads and risers keep the stair the same color as the floor. White trim is the edge the floor meets. Dark iron balusters and rails are the existing stair metal visible in the photographs. Wood upstairs in a Houston-area house still needs a dry, flat base and acclimation before it is fastened.",
    process:
      "The recorded facts are that the upstairs pre-finished wood floors and matching stairs were finished in The Woodlands in 2026, running through the game room, hallway, and bedrooms. The notes do not publish a start day or a day count, so this page does not invent one. A visit measures the upstairs rooms, the stair, and the trim. Call (713) 909-0034 to request an estimate for floors or stairs.",
  },
};

const thinSlugs = [
  "coffered-ceilings-marble-islands",
  "timber-and-lantern-light",
  "vaulted-rooms-waterfall-islands",
  "hoods-ranges-and-cooking-walls",
  "marble-showers-and-patterned-floors",
  "vanities-gold-and-glass",
  "charcoal-cream-and-wallpaper-baths",
  "floors-that-hold-the-room",
  "hearths-in-stone-and-marble",
  "tile-as-detail",
  "stairs-beams-and-millwork",
  "roofs-read-from-above",
  "storm-and-water-response",
  "exteriors-renewed",
  "blackhorse-ranch-cypress",
  "katy-composite-deck",
  "stone-home-re-roof-katy",
  "little-woodrows-katy-freeway",
  "wood-look-flooring-katy",
  "stairs-floors-refresh-the-woodlands",
] as const;

function captionsFor(slug: string): string[] {
  const project = getProject(slug);
  if (!project) throw new Error(`Missing project for gallery story: ${slug}`);
  return project.gallery.map((image) => image.alt);
}

export function getGalleryStory(slug: string): GalleryStory | undefined {
  const story = stories[slug];
  if (!story) return undefined;
  return { slug, ...story, captions: captionsFor(slug) };
}

export const thinProjectGallerySlugs = thinSlugs;

for (const slug of thinSlugs) {
  const story = getGalleryStory(slug);
  if (!story) throw new Error(`Missing gallery story: ${slug}`);
  const project = getProject(slug);
  if (!project) throw new Error(`Missing project: ${slug}`);
  if (story.captions.length !== project.gallery.length) {
    throw new Error(`${slug} caption count drifted`);
  }
  assertCopyAllowed(
    `/projects/${slug}#gallery-story`,
    [story.place, story.scope, story.materials, story.process, ...story.captions].join("\n"),
  );
}
