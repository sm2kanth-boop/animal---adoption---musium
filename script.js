/* Animal Adaptations Museum — Shared Vanilla JavaScript
   No frameworks, no build tools, relative asset paths only. */

(function () {
  "use strict";

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     1. Habitat & Specimen Catalog Data (12 Specimens, 6 Biomes)
     --------------------------------------------------------- */
  const HABITATS = {
    all: {
      id: "all",
      label: "All Habitats",
      title: "Complete Exhibition Archive",
      summary:
        "Twelve catalogued animals spanning six extreme environments — illustrating how anatomy, internal chemistry, and learned behavior respond to survival pressure.",
      temperature: "-40°C to +50°C",
      challenge: "Thermoregulation, pressure & scarcity"
    },
    desert: {
      id: "desert",
      label: "Arid Desert",
      title: "Arid Desert Hall",
      summary:
        "Sun-baked basins with sharp day-to-night swings and rare rainfall favor water conservation, heat shedding, and reflective coats.",
      temperature: "4°C night · 46°C day",
      challenge: "Extreme heat & scarce water"
    },
    arctic: {
      id: "arctic",
      label: "Arctic Tundra",
      title: "Arctic Tundra Hall",
      summary:
        "Windswept snowfields with long dark winters select for compact body shapes, layered insulation, and cooperative heat retention.",
      temperature: "-42°C to +6°C",
      challenge: "Sub-zero cold & seasonal light"
    },
    ocean: {
      id: "ocean",
      label: "Deep Ocean",
      title: "Deep Ocean Hall",
      summary:
        "Below the sunlit zone, crushing hydrostatic pressure, near-freezing water, and total darkness drive chemical light and dive physiology.",
      temperature: "1°C to 4°C",
      challenge: "Total darkness & high pressure"
    },
    rainforest: {
      id: "rainforest",
      label: "Rainforest Canopy",
      title: "Rainforest Canopy Hall",
      summary:
        "Dense vertical foliage teeming with competitors rewards arboreal grip, independent vision, camouflage, and chemical defense.",
      temperature: "24°C to 30°C",
      challenge: "Vertical travel & predation"
    },
    alpine: {
      id: "alpine",
      label: "Alpine Peaks",
      title: "Alpine Peaks Hall",
      summary:
        "Steep limestone ridges with thin oxygen and blowing snow demand sure-footed balance, padded traction, and thick double coats.",
      temperature: "-20°C to +12°C",
      challenge: "Thin air & sheer cliffs"
    },
    wetland: {
      id: "wetland",
      label: "Wetland & Savanna",
      title: "Wetland & Savanna Hall",
      summary:
        "Floodplains and tidal mudflats alternate between immersion and drought, favoring dual breathing organs and amphibious locomotion.",
      temperature: "22°C to 36°C",
      challenge: "Shifting water & tidal mud"
    }
  };

  /* Hand-crafted natural-history inline SVG plates for specimens beyond the
     generated lithograph/watercolor batch (zero external URLs, zero broken images). */
  const SVG_PLATES = {
    camel: `
      <svg viewBox="0 0 400 300" role="img" aria-label="Botanical ink plate diagram of a dromedary camel silhouette showing dorsal fat hump and nasal cooling arrow">
        <rect width="400" height="300" fill="#faf9f5"/>
        <path d="M24 252 H376" stroke="#c5bda9" stroke-width="1"/>
        <path d="M62 248 Q128 242 206 248 T344 248" fill="none" stroke="#b6a078" stroke-width="1.2" stroke-dasharray="3 4"/>
        <path d="M98 250 L108 182 L116 146 Q128 118 164 114 Q188 78 214 78 Q242 78 256 122 Q278 134 294 120 L312 88 Q322 72 340 76 L354 84 Q348 96 336 96 L326 98 L314 134 Q306 164 282 174 L274 250 M254 250 L256 178 Q228 188 182 184 L176 250 M128 250 L134 186" fill="#ebe4d4" stroke="#5d4628" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M168 114 Q212 68 252 122" fill="#d9c69f" fill-opacity="0.65" stroke="#845424" stroke-width="1.6" stroke-dasharray="4 3"/>
        <circle cx="332" cy="84" r="2.5" fill="#1a201d"/>
        <line x1="210" y1="68" x2="210" y2="38" stroke="#7d6026" stroke-width="1"/>
        <circle cx="210" cy="78" r="3" fill="none" stroke="#7d6026" stroke-width="1.2"/>
        <text x="210" y="30" text-anchor="middle" font-family="monospace" font-size="11" fill="#5d4628">ADIPOSE RESERVE</text>
        <line x1="348" y1="84" x2="348" y2="52" stroke="#7d6026" stroke-width="1"/>
        <text x="330" y="44" text-anchor="middle" font-family="monospace" font-size="10" fill="#5d4628">NASAL TRAP</text>
      </svg>`,
    penguin: `
      <svg viewBox="0 0 400 300" role="img" aria-label="Natural history plate diagram of emperor penguin colony huddle and thermal ring">
        <rect width="400" height="300" fill="#f3f7f9"/>
        <circle cx="200" cy="148" r="96" fill="none" stroke="#99b6c7" stroke-width="1" stroke-dasharray="4 5"/>
        <circle cx="200" cy="148" r="62" fill="#dce8ef" stroke="#28576e" stroke-width="1.2" stroke-dasharray="3 3"/>
        <path d="M180 232 Q186 150 200 100 Q214 150 220 232 Z" fill="#1e3542" stroke="#13222b" stroke-width="1.5"/>
        <path d="M192 228 Q195 168 200 132 Q205 168 208 228 Z" fill="#f5f8fa"/>
        <ellipse cx="200" cy="96" rx="14" ry="11" fill="#1e3542"/>
        <path d="M212 96 L228 99 L212 103 Z" fill="#b87e2d"/>
        <path d="M148 228 Q154 166 164 128 Q174 166 178 228 Z" fill="#2c4e61" stroke="#1a313e" stroke-width="1.2"/>
        <path d="M222 228 Q226 166 236 128 Q246 166 252 228 Z" fill="#2c4e61" stroke="#1a313e" stroke-width="1.2"/>
        <path d="M88 148 A112 112 0 0 1 138 56" fill="none" stroke="#28576e" stroke-width="1.3"/>
        <path d="M312 148 A112 112 0 0 1 262 240" fill="none" stroke="#28576e" stroke-width="1.3"/>
        <text x="200" y="266" text-anchor="middle" font-family="monospace" font-size="11" fill="#28576e">ROTATING THERMAL HUDDLE</text>
      </svg>`,
    whale: `
      <svg viewBox="0 0 400 300" role="img" aria-label="Oceanographic lithograph diagram of sperm whale deep dive contour and spermaceti chamber">
        <rect width="400" height="300" fill="#182b37"/>
        <line x1="28" y1="68" x2="372" y2="68" stroke="#46697d" stroke-width="1" stroke-dasharray="4 4"/>
        <line x1="28" y1="150" x2="372" y2="150" stroke="#314e5f" stroke-width="1" stroke-dasharray="2 5"/>
        <line x1="28" y1="232" x2="372" y2="232" stroke="#263f4d" stroke-width="1"/>
        <path d="M62 126 Q66 102 104 102 L192 106 Q246 112 296 142 L342 122 L332 148 L346 174 L296 156 Q236 176 176 174 L126 174 L118 164 L78 164 Q60 160 62 126 Z" fill="#2e4a5b" stroke="#c8d8e2" stroke-width="1.8" stroke-linejoin="round"/>
        <rect x="74" y="114" width="66" height="28" rx="8" fill="#c8ad72" fill-opacity="0.28" stroke="#c8ad72" stroke-width="1.2" stroke-dasharray="3 3"/>
        <circle cx="148" cy="146" r="3" fill="#e6eef2"/>
        <text x="108" y="88" text-anchor="middle" font-family="monospace" font-size="10" fill="#c8ad72">SPERMACETI ORGAN</text>
        <text x="342" y="256" text-anchor="end" font-family="monospace" font-size="10" fill="#9fb7c5">DEPTH TO 2,000 m</text>
      </svg>`,
    frog: `
      <svg viewBox="0 0 400 300" role="img" aria-label="Natural history plate diagram of poison dart frog warning pattern on tropical leaf">
        <rect width="400" height="300" fill="#f3f6f2"/>
        <path d="M46 214 Q146 118 352 176 Q232 266 46 214 Z" fill="#dce7de" stroke="#1f4e3d" stroke-width="1.6"/>
        <path d="M46 214 Q190 176 352 176" fill="none" stroke="#1f4e3d" stroke-width="1" opacity="0.6"/>
        <path d="M148 164 Q156 122 198 118 Q242 114 252 152 Q262 176 236 184 L168 184 Q144 182 148 164 Z" fill="#235773" stroke="#142936" stroke-width="1.8"/>
        <circle cx="184" cy="144" r="7" fill="#c9a53b"/>
        <circle cx="212" cy="136" r="6" fill="#18211e"/>
        <circle cx="232" cy="154" r="5" fill="#c9a53b"/>
        <circle cx="170" cy="166" r="4" fill="#18211e"/>
        <path d="M164 184 L148 200 M182 184 L176 202 M234 182 L254 202" stroke="#142936" stroke-width="2" stroke-linecap="round"/>
        <text x="200" y="74" text-anchor="middle" font-family="monospace" font-size="11" fill="#1f4e3d">APOSEMATIC WARNING</text>
      </svg>`,
    ibex: `
      <svg viewBox="0 0 400 300" role="img" aria-label="Natural history ink diagram of alpine ibex curved horns and split hoof ledge">
        <rect width="400" height="300" fill="#f4f3f6"/>
        <path d="M42 238 L158 208 L266 208 L358 242 L358 268 L42 268 Z" fill="#dfdde6" stroke="#4b4764" stroke-width="1.4"/>
        <path d="M146 208 L152 152 L144 118 Q138 92 162 84 Q182 78 204 88 L228 96 Q244 102 252 128 L256 208" fill="#eae6df" stroke="#3c3750" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M166 84 Q142 36 208 38 Q250 40 264 78" fill="none" stroke="#4b4764" stroke-width="4" stroke-linecap="round"/>
        <path d="M174 70 L182 76 M192 52 L198 62 M218 46 L220 56 M244 56 L238 66" stroke="#f4f3f6" stroke-width="1.4"/>
        <circle cx="164" cy="96" r="2.2" fill="#1a201d"/>
        <path d="M142 208 L150 208 L148 216 L140 216 Z M252 208 L260 208 L258 216 L250 216 Z" fill="#2e2a3d"/>
        <text x="200" y="254" text-anchor="middle" font-family="monospace" font-size="11" fill="#4b4764">CONCAVE GRIP HOOF</text>
      </svg>`,
    lungfish: `
      <svg viewBox="0 0 400 300" role="img" aria-label="Natural history plate diagram of African lungfish estivation cocoon beneath dry riverbed">
        <rect width="400" height="300" fill="#f4f3ec"/>
        <path d="M28 104 Q112 96 200 106 T372 102 L372 268 L28 268 Z" fill="#e2dccb" stroke="#6f6743" stroke-width="1.4"/>
        <path d="M196 104 L196 156" stroke="#545724" stroke-width="8" stroke-linecap="round" opacity="0.28"/>
        <path d="M196 104 L196 158" stroke="#545724" stroke-width="1.4" stroke-dasharray="3 3"/>
        <ellipse cx="200" cy="196" rx="74" ry="44" fill="#cdc4aa" stroke="#545724" stroke-width="1.8"/>
        <path d="M168 194 Q178 168 218 172 Q248 176 244 202 Q240 222 198 220 Q176 218 178 198 Q180 186 206 188" fill="none" stroke="#363918" stroke-width="7" stroke-linecap="round"/>
        <circle cx="212" cy="188" r="2.2" fill="#f4f3ec"/>
        <text x="200" y="76" text-anchor="middle" font-family="monospace" font-size="11" fill="#545724">ESTIVATION BURROW</text>
        <text x="200" y="256" text-anchor="middle" font-family="monospace" font-size="10" fill="#545724">MUCUS COCOON · AIR CHANNEL</text>
      </svg>`,
    mudskipper: `
      <svg viewBox="0 0 400 300" role="img" aria-label="Natural history plate diagram of mangrove mudskipper walking on pectoral fins above waterline">
        <rect width="400" height="300" fill="#f2f4ed"/>
        <path d="M24 210 Q140 194 260 206 T376 202 L376 276 L24 276 Z" fill="#d7dbca" stroke="#545724" stroke-width="1.3"/>
        <path d="M74 196 Q116 178 174 176 Q226 172 256 154 Q276 144 294 156 L300 170 Q282 186 242 188 L174 192 L74 196 Z" fill="#777c4c" stroke="#333818" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M242 186 L256 212 M260 184 L274 208" stroke="#333818" stroke-width="4" stroke-linecap="round"/>
        <circle cx="274" cy="144" r="6" fill="#eef0e6" stroke="#333818" stroke-width="1.5"/>
        <circle cx="275" cy="143" r="2.4" fill="#1a201d"/>
        <path d="M180 174 L196 148 L224 166" fill="#9ea36c" stroke="#333818" stroke-width="1.4"/>
        <text x="200" y="90" text-anchor="middle" font-family="monospace" font-size="11" fill="#545724">PERISCOPE EYES &amp; FIN LIMBS</text>
      </svg>`
  };

  const SPECIMENS = [
    {
      id: "fennec-fox",
      accession: "AAM-101",
      name: "Fennec Fox",
      latin: "Vulpes zerda",
      habitat: "desert",
      habitatLabel: "Arid Desert",
      type: "Structural",
      image: "assets/specimen_fennec_fox.jpg",
      abyssal: false,
      trait: "Oversized vascular ears",
      shortSummary: "Enormous thin ears radiate excess body heat while detecting insects beneath desert sand.",
      description:
        "Smallest of all canids, the fennec fox lives in North African sand seas where midday surface temperatures soar past 45°C. Blood vessels close to the skin inside its oversized ears act like natural radiators, releasing heat without spending precious water through panting.",
      measurements: [
        ["Ear Length", "10–15 cm (≈25% body length)"],
        ["Body Mass", "0.7–1.6 kg"],
        ["Active Hours", "Nocturnal & crepuscular"],
        ["Diet Water", "Nearly 100% from prey"]
      ],
      tradeoff:
        "Oversized ears lose heat quickly during cold desert nights, so the fox curls up tightly and wraps its thick, bushy tail around its body for insulation.",
      featuredRank: 1
    },
    {
      id: "arctic-fox",
      accession: "AAM-102",
      name: "Arctic Fox",
      latin: "Vulpes lagopus",
      habitat: "arctic",
      habitatLabel: "Arctic Tundra",
      type: "Structural",
      image: "assets/specimen_arctic_fox.jpg",
      abyssal: false,
      trait: "Compact ears & seasonal molt",
      shortSummary: "Rounded ears conserve warmth while its coat shifts from tundra brown to snow white.",
      description:
        "Whereas the desert fennec maximizes surface area, the Arctic fox follows Allen’s Rule in reverse: a short muzzle, compact legs, and small rounded ears minimize heat loss. Its multi-layered winter coat keeps core warmth stable even when air temperatures drop well below -40°C.",
      measurements: [
        ["Ear Length", "5–6 cm (compact rounded)"],
        ["Coat Shift", "Brown summer · White winter"],
        ["Footpads", "Covered in dense insulating fur"],
        ["Comfort Limit", "Shivers only near -70°C"]
      ],
      tradeoff:
        "Growing and shedding two distinct seasonal coats demands substantial caloric energy every spring and autumn.",
      featuredRank: 2
    },
    {
      id: "anglerfish",
      accession: "AAM-103",
      name: "Humpback Blackdevil",
      latin: "Melanocetus johnsonii",
      habitat: "ocean",
      habitatLabel: "Deep Ocean",
      type: "Structural",
      image: "assets/specimen_anglerfish.jpg",
      abyssal: true,
      trait: "Bioluminescent esca lure",
      shortSummary: "Symbiotic bacteria inside its dorsal lure create light in the pitch-black midnight zone.",
      description:
        "Between 1,000 and 3,000 meters beneath the surface, sunlight never reaches. Female blackdevil anglerfish host bioluminescent bacteria inside a fleshy spine above the brow, drawing curious prey within strike range of translucent, inward-curving teeth.",
      measurements: [
        ["Habitat Depth", "1,000–3,000 m"],
        ["Body Length", "Up to 18 cm (female)"],
        ["Light Source", "Symbiotic Photobacterium"],
        ["Jaw Design", "Hinged · distensible gut"]
      ],
      tradeoff:
        "Producing visible light draws prey in darkness, so the lure must be switched off or tucked away whenever larger deep-sea predators pass nearby.",
      featuredRank: 3
    },
    {
      id: "chameleon",
      accession: "AAM-104",
      name: "Veiled Chameleon",
      latin: "Chamaeleo calyptratus",
      habitat: "rainforest",
      habitatLabel: "Rainforest Canopy",
      type: "Structural",
      image: "assets/specimen_chameleon.jpg",
      abyssal: false,
      trait: "Zygodactyl feet & turreted eyes",
      shortSummary: "Opposable grasping toes, a coiled prehensile tail, and 360-degree scanning vision.",
      description:
        "Built for life among slender mossy branches, the veiled chameleon clamps onto twigs with fused toe bundles while its spiraling tail acts as a fifth anchor. Microscopic guanine crystals in its skin adjust spacing to shift coloration for signaling, heat balance, and blending with foliage.",
      measurements: [
        ["Eye Field", "Independent · near 360°"],
        ["Tongue Reach", "1.5× body length"],
        ["Tail Function", "Prehensile balance anchor"],
        ["Canopy Layer", "Mid- to upper branches"]
      ],
      tradeoff:
        "Deliberate, swaying footsteps reduce predator detection among wind-blown leaves, but limit escape speed if forced onto open ground."
    },
    {
      id: "snow-leopard",
      accession: "AAM-105",
      name: "Snow Leopard",
      latin: "Panthera uncia",
      habitat: "alpine",
      habitatLabel: "Alpine Peaks",
      type: "Structural",
      image: "assets/specimen_snow_leopard.jpg",
      abyssal: false,
      trait: "Snowshoe paws & long tail",
      shortSummary: "Wide fur-padded paws grip snowy ridges while a thick tail balances dramatic leaps.",
      description:
        "High across Central Asian ranges between 3,000 and 5,500 meters, snow leopards traverse deep powder and sheer granite cliffs. Enlarged nasal passages warm icy mountain air before it reaches the lungs, and a muscular tail up to a meter long serves as both rudder and sleeping scarf.",
      measurements: [
        ["Elevation", "3,000–5,500 m"],
        ["Tail Length", "80–105 cm"],
        ["Fur Density", "Up to 4,000 hairs / cm²"],
        ["Leap Distance", "Up to 15 m horizontally"]
      ],
      tradeoff:
        "Thick insulating fur helps endure freezing alpine winds, yet leaves the cat prone to overheating during warm valley summers or long pursuits."
    },
    {
      id: "dromedary-camel",
      accession: "AAM-106",
      name: "Dromedary Camel",
      latin: "Camelus dromedarius",
      habitat: "desert",
      habitatLabel: "Arid Desert",
      type: "Physiological",
      svgKey: "camel",
      abyssal: false,
      trait: "Fat hump & water recycling",
      shortSummary: "Stores energy fat on its back and recovers moisture from every exhaled breath.",
      description:
        "Contrary to folklore, the camel’s hump stores energy-rich fat rather than liquid water. Keeping fat localized on the spine leaves the rest of the body uninsulated so heat escapes freely. Inside the snout, folded nasal passages trap exhaled water vapor before it vanishes into dry air.",
      measurements: [
        ["Hump Store", "Up to 35 kg adipose fat"],
        ["Temp Swing", "34°C–41°C daily tolerance"],
        ["Drink Rate", "Up to 100 L in 10 min"],
        ["Blood Cells", "Oval · resist osmotic burst"]
      ],
      tradeoff:
        "Allowing core body temperature to rise by up to 7°C saves enormous amounts of sweat water, but requires steady rest during peak solar heat."
    },
    {
      id: "emperor-penguin",
      accession: "AAM-107",
      name: "Emperor Penguin",
      latin: "Aptenodytes forsteri",
      habitat: "arctic",
      habitatLabel: "Arctic Tundra",
      type: "Behavioral",
      svgKey: "penguin",
      abyssal: false,
      trait: "Rotating thermal huddle",
      shortSummary: "Thousands of birds cycle inward and outward through Antarctic blizzards to cut heat loss.",
      description:
        "While polar foxes depend on solitary dens, emperor penguins breed directly on winter sea ice by cooperating in vast, slow-moving huddles. Birds rotate gently from the windward outer edge toward the sheltered interior, reducing individual heat loss by up to half during polar storms.",
      measurements: [
        ["Wind Exposure", "Up to 140 km/h gusts"],
        ["Huddle Savings", "Up to 50% less energy use"],
        ["Feather Layer", "≈15 feathers / cm²"],
        ["Winter Fast", "Up to 115 days (males)"]
      ],
      tradeoff:
        "Dense huddling protects against deadly cold, yet requires constant coordination and prevents birds from foraging during the entire incubation winter."
    },
    {
      id: "sperm-whale",
      accession: "AAM-108",
      name: "Sperm Whale",
      latin: "Physeter macrocephalus",
      habitat: "ocean",
      habitatLabel: "Deep Ocean",
      type: "Physiological",
      svgKey: "whale",
      abyssal: true,
      trait: "Oxygen-rich myoglobin & dive reflex",
      shortSummary: "High muscle myoglobin and flexible ribs sustain hour-long dives past 2,000 meters.",
      description:
        "To hunt giant squid far below sunlit waters, sperm whales store oxygen directly in dark, myoglobin-packed muscles rather than relying solely on lung air. As hydrostatic pressure climbs, their flexible ribcage collapses safely, preventing dissolved nitrogen from causing decompression sickness.",
      measurements: [
        ["Max Dive", "Over 2,000 m"],
        ["Dive Duration", "60–90 minutes"],
        ["Heart Rate", "Slows to ≈10 beats / min"],
        ["Buoyancy Aid", "Wax-like spermaceti organ"]
      ],
      tradeoff:
        "Extended deep dives force the whale to recover at the surface between hunts, spending minutes clearing carbon dioxide and replenishing oxygen reserves."
    },
    {
      id: "poison-dart-frog",
      accession: "AAM-109",
      name: "Dyeing Poison Frog",
      latin: "Dendrobates tinctorius",
      habitat: "rainforest",
      habitatLabel: "Rainforest Canopy",
      type: "Physiological",
      svgKey: "frog",
      abyssal: false,
      trait: "Aposematic chemical defense",
      shortSummary: "Vivid warning pigments announce toxic skin alkaloids gathered from forest insects.",
      description:
        "Instead of hiding beneath leaf litter, poison dart frogs advertise their toxicity with unmistakable blues, blacks, and gold. They do not manufacture the toxins from scratch — specialized skin glands sequester alkaloid compounds obtained by eating ants, mites, and beetles.",
      measurements: [
        ["Adult Length", "4–5 cm"],
        ["Defense Type", "Diet-derived alkaloids"],
        ["Active Period", "Diurnal (daytime)"],
        ["Predator Cue", "High-contrast coloration"]
      ],
      tradeoff:
        "Bold warning colors protect against experienced predators, yet rely completely on specific wild prey; captive frogs raised on fruit flies lose their toxicity."
    },
    {
      id: "alpine-ibex",
      accession: "AAM-110",
      name: "Alpine Ibex",
      latin: "Capra ibex",
      habitat: "alpine",
      habitatLabel: "Alpine Peaks",
      type: "Structural",
      svgKey: "ibex",
      abyssal: false,
      trait: "Split concave rubbery hooves",
      shortSummary: "Hard outer hoof rims edge onto fingernail ledges while soft pads prevent slipping.",
      description:
        "Alpine ibex ascend near-vertical rock faces and dam walls to reach mineral salts and escape predators. Each split hoof works like a miniature climbing shoe: a sharp keratin rim bites into tiny rock cracks while a flexible inner pad spreads outward for friction.",
      measurements: [
        ["Slope Limit", "Near-vertical (up to 70°+)"],
        ["Horn Span", "Up to 100 cm (males)"],
        ["Elevation", "1,600–3,200 m"],
        ["Winter Coat", "Dense wool undercoat"]
      ],
      tradeoff:
        "Specialized cliff-gripping hooves excel on bare granite and limestone, but sink awkwardly into soft marshy ground or deep loose snow."
    },
    {
      id: "african-lungfish",
      accession: "AAM-111",
      name: "West African Lungfish",
      latin: "Protopterus annectens",
      habitat: "wetland",
      habitatLabel: "Wetland & Savanna",
      type: "Behavioral",
      svgKey: "lungfish",
      abyssal: false,
      trait: "Dry-season mud cocoon estivation",
      shortSummary: "Burrows underground and seals itself inside a breathable mucus chamber during drought.",
      description:
        "When seasonal floodplain pools evaporate to cracked clay, the African lungfish tunnels into wet mud, curls tail-over-snout, and secretes a papery mucus cocoon leaving only a thin breathing pore open to the air. Its metabolic rate plunges dramatically until rains return.",
      measurements: [
        ["Dormant Span", "6 months to 4 years"],
        ["Metabolism", "Drops by up to 80%"],
        ["Respiration", "Paired functional lungs"],
        ["Body Length", "Up to 1 m"]
      ],
      tradeoff:
        "Estivation preserves life through brutal droughts, yet the dormant fish cannot flee digging predators or defend its buried burrow."
    },
    {
      id: "mangrove-mudskipper",
      accession: "AAM-112",
      name: "Giant Mudskipper",
      latin: "Periophthalmodon schlosseri",
      habitat: "wetland",
      habitatLabel: "Wetland & Savanna",
      type: "Behavioral",
      svgKey: "mudskipper",
      abyssal: false,
      trait: "Amphibious fin-walking & gill chambers",
      shortSummary: "Carries trapped water inside gill pockets to stride across tidal mudflats.",
      description:
        "Active when tides retreat across mangrove swamps, mudskippers hoist themselves forward using muscular pectoral fins like crutches. Enlarged gill chambers act like scuba reservoirs, and raised eyes on top of the head moisten themselves by dipping into built-in fluid cups.",
      measurements: [
        ["Land Interval", "Hours between wettings"],
        ["Eye Position", "Elevated binocular stalks"],
        ["Locomotion", "Crutching & tail skipping"],
        ["Burrow Depth", "Up to 1.2 m tidal mud"]
      ],
      tradeoff:
        "Venturing onto exposed mud opens new feeding territory free of aquatic fish, yet requires frequent moisture dips and vigilance against wading birds."
    }
  ];

  const LENS_COMPARISONS = {
    heat: {
      a: {
        id: "fennec-fox",
        kicker: "Heat Dissipation · Desert",
        name: "Fennec Fox",
        latin: "Vulpes zerda",
        trait: "Maximizes ear surface area",
        desc: "Thin vascular ears release excess thermal energy into shaded desert air, avoiding water loss from heavy panting.",
        image: "assets/specimen_fennec_fox.jpg"
      },
      b: {
        id: "arctic-fox",
        kicker: "Heat Retention · Tundra",
        name: "Arctic Fox",
        latin: "Vulpes lagopus",
        trait: "Minimizes exposed extremities",
        desc: "Compact rounded ears and short limbs curb radiative heat loss across freezing windblown snowfields.",
        image: "assets/specimen_arctic_fox.jpg"
      }
    },
    grip: {
      a: {
        id: "chameleon",
        kicker: "Arboreal Clamping · Canopy",
        name: "Veiled Chameleon",
        latin: "Chamaeleo calyptratus",
        trait: "Zygodactyl toes & prehensile tail",
        desc: "Opposable fused toe bundles wrap completely around thin mossy twigs while the tail anchors weight from behind.",
        image: "assets/specimen_chameleon.jpg"
      },
      b: {
        id: "snow-leopard",
        kicker: "Snow & Cliff Traction · Alpine",
        name: "Snow Leopard",
        latin: "Panthera uncia",
        trait: "Wide fur-padded snowshoe paws",
        desc: "Broad paws spread body mass across deep powder snow and shield footpads against sharp frozen slate.",
        image: "assets/specimen_snow_leopard.jpg"
      }
    },
    darkness: {
      a: {
        id: "anglerfish",
        kicker: "Light Production · Deep Ocean",
        name: "Humpback Blackdevil",
        latin: "Melanocetus johnsonii",
        trait: "Symbiotic bioluminescent esca",
        desc: "Harnesses glowing marine bacteria at the tip of a dorsal lure to attract prey in zero-sunlight abyssal water.",
        image: "assets/specimen_anglerfish.jpg",
        abyssal: true
      },
      b: {
        id: "fennec-fox",
        kicker: "Sound Amplification · Desert Night",
        name: "Fennec Fox",
        latin: "Vulpes zerda",
        trait: "Acoustic funneling under darkness",
        desc: "Instead of creating light, oversized parabolic ears locate beetles moving silently beneath cool night sand.",
        image: "assets/specimen_fennec_fox.jpg"
      }
    },
    scarcity: {
      a: {
        id: "dromedary-camel",
        kicker: "Water Economy · Desert",
        name: "Dromedary Camel",
        latin: "Camelus dromedarius",
        trait: "Nasal moisture recapture",
        desc: "Saves precious water every breath by cooling and condensing vapor inside folded nasal passageways.",
        svgKey: "camel"
      },
      b: {
        id: "african-lungfish",
        kicker: "Drought Suspension · Wetland",
        name: "West African Lungfish",
        latin: "Protopterus annectens",
        trait: "Metabolic estivation cocoon",
        desc: "Waits out entire rainless seasons sealed underground in dried clay, dropping energy needs by up to 80%.",
        svgKey: "lungfish"
      }
    }
  };

  /* Helper: render media markup cleanly with graceful fallback */
  function renderMediaHTML(specimen, extraClass) {
    const abyssalClass = specimen.abyssal ? " plate-media--abyssal" : "";
    if (specimen.image) {
      return `
        <div class="plate-media${abyssalClass} ${extraClass || ""}">
          <img src="${specimen.image}" alt="Museum plate illustration of ${specimen.name} (${specimen.latin})" referrerpolicy="no-referrer" loading="lazy">
        </div>`;
    }
    return `
      <div class="plate-media plate-media--svg ${extraClass || ""}">
        ${SVG_PLATES[specimen.svgKey] || ""}
      </div>`;
  }

  /* ---------------------------------------------------------
     2. Mobile Navigation Drawer
     --------------------------------------------------------- */
  function initNavigation() {
    const menuBtn = document.querySelector("[data-menu-toggle]");
    const drawer = document.querySelector("[data-mobile-drawer]");
    if (!menuBtn || !drawer) return;

    function closeMenu() {
      drawer.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    }

    menuBtn.addEventListener("click", function () {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      drawer.classList.toggle("is-open", !expanded);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  /* ---------------------------------------------------------
     3. Accessible Specimen Inspection Dialog
     --------------------------------------------------------- */
  let activeSpecimenList = SPECIMENS;
  let currentDialogIndex = 0;
  let lastTriggerEl = null;

  function initSpecimenDialog() {
    const dialog = document.getElementById("specimen-dialog");
    if (!dialog) return;

    const closeBtn = dialog.querySelector("[data-dialog-close]");
    const prevBtn = dialog.querySelector("[data-dialog-prev]");
    const nextBtn = dialog.querySelector("[data-dialog-next]");

    function renderDialog(specimen) {
      dialog.querySelector("[data-dialog-accession]").textContent =
        `${specimen.accession} · ${specimen.habitatLabel} · ${specimen.type}`;
      dialog.querySelector("[data-dialog-title]").textContent = specimen.name;
      dialog.querySelector("[data-dialog-latin]").textContent = specimen.latin;
      dialog.querySelector("[data-dialog-desc]").textContent = specimen.description;
      dialog.querySelector("[data-dialog-tradeoff]").innerHTML =
        `<strong>Evolutionary trade-off:</strong> ${specimen.tradeoff}`;

      const mediaHost = dialog.querySelector("[data-dialog-media]");
      mediaHost.innerHTML = renderMediaHTML(specimen, "");

      const dl = dialog.querySelector("[data-dialog-dl]");
      dl.innerHTML = specimen.measurements
        .map(
          ([k, v]) => `
            <div class="accession-row">
              <dt>${k}</dt>
              <dd>${v}</dd>
            </div>`
        )
        .join("");

      const counter = dialog.querySelector("[data-dialog-counter]");
      if (counter) {
        counter.textContent = `${currentDialogIndex + 1} / ${activeSpecimenList.length}`;
      }
    }

    window.openSpecimenModal = function (specimenId, listOverride, triggerEl) {
      activeSpecimenList = Array.isArray(listOverride) && listOverride.length
        ? listOverride
        : SPECIMENS;
      const idx = activeSpecimenList.findIndex((s) => s.id === specimenId);
      currentDialogIndex = idx >= 0 ? idx : 0;
      lastTriggerEl = triggerEl || document.activeElement;
      renderDialog(activeSpecimenList[currentDialogIndex]);
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
    };

    function stepDialog(delta) {
      if (!activeSpecimenList.length) return;
      currentDialogIndex =
        (currentDialogIndex + delta + activeSpecimenList.length) %
        activeSpecimenList.length;
      renderDialog(activeSpecimenList[currentDialogIndex]);
    }

    closeBtn.addEventListener("click", () => dialog.close());
    prevBtn.addEventListener("click", () => stepDialog(-1));
    nextBtn.addEventListener("click", () => stepDialog(1));

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener("close", () => {
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
    });

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") stepDialog(-1);
      if (event.key === "ArrowRight") stepDialog(1);
    });
  }

  /* ---------------------------------------------------------
     4. Home Page (index.html) — Featured Cards & Trait Lens
     --------------------------------------------------------- */
  function initHomePage() {
    document.querySelectorAll("[data-inspect-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (window.openSpecimenModal) {
          window.openSpecimenModal(btn.dataset.inspectId, SPECIMENS, btn);
        }
      });
    });

    const lensButtons = document.querySelectorAll("[data-lens]");
    const lensStage = document.querySelector("[data-lens-stage]");
    if (!lensButtons.length || !lensStage) return;

    function buildLensCard(item) {
      const thumb = item.image
        ? `<div class="lens-thumb${item.abyssal ? " lens-thumb--abyssal" : ""}"><img src="${item.image}" alt="${item.name}" referrerpolicy="no-referrer"></div>`
        : `<div class="lens-thumb">${SVG_PLATES[item.svgKey] || ""}</div>`;

      return `
        <article class="lens-entry">
          ${thumb}
          <div>
            <p class="kicker">${item.kicker}</p>
            <h3>${item.name}</h3>
            <p class="latin-name">${item.latin}</p>
            <p class="lens-trait">${item.trait}</p>
            <p class="lens-desc">${item.desc}</p>
          </div>
        </article>`;
    }

    function updateLens(key) {
      const pair = LENS_COMPARISONS[key];
      if (!pair) return;

      lensButtons.forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.lens === key));
      });

      const apply = () => {
        lensStage.innerHTML = buildLensCard(pair.a) + buildLensCard(pair.b);
        lensStage.classList.remove("is-fading");
      };

      if (REDUCED_MOTION) {
        apply();
      } else {
        lensStage.classList.add("is-fading");
        window.setTimeout(apply, 190);
      }
    }

    lensButtons.forEach((btn) => {
      btn.addEventListener("click", () => updateLens(btn.dataset.lens));
    });
  }

  /* ---------------------------------------------------------
     5. Habitats Page (habitats.html) — Habitat-Filter Fades
     --------------------------------------------------------- */
  function initHabitatsPage() {
    const grid = document.querySelector("[data-specimen-grid]");
    if (!grid) return;

    const tabButtons = document.querySelectorAll("[data-habitat-filter]");
    const typeSelect = document.querySelector("[data-type-filter]");
    const searchInput = document.querySelector("[data-search-filter]");
    const summaryEl = document.querySelector("[data-results-summary]");
    const briefEl = document.querySelector("[data-biome-brief]");

    const params = new URLSearchParams(window.location.search);
    const initialHabitat = HABITATS[params.get("habitat")] ? params.get("habitat") : "all";

    let activeHabitat = initialHabitat;
    let activeType = "all";
    let searchQuery = "";
    let fadeTimer = null;

    // Render all specimen cards once so fade transitions animate smoothly
    function renderCardsOnce() {
      grid.innerHTML = SPECIMENS.map(
        (s) => `
          <button
            type="button"
            class="specimen-card"
            data-card-id="${s.id}"
            data-habitat="${s.habitat}"
            data-type="${s.type}"
            data-search="${(s.name + " " + s.latin + " " + s.trait + " " + s.habitatLabel + " " + s.shortSummary).toLowerCase()}"
            aria-label="Inspect ${s.name} (${s.latin}), ${s.habitatLabel}"
          >
            <div class="plate-frame">
              ${renderMediaHTML(s, "")}
            </div>
            <div class="specimen-card-body">
              <div class="meta-line">
                <span class="accession">${s.accession}</span>
                <span class="meta-sep" aria-hidden="true">·</span>
                <span>${s.type}</span>
              </div>
              <h3>${s.name}</h3>
              <p class="latin-name">${s.latin}</p>
              <p class="specimen-summary">${s.shortSummary}</p>
              <div class="specimen-card-foot">
                <span class="biome-label biome-label--${s.habitat}">${s.habitatLabel}</span>
                <span class="inspect-cue">Inspect plate →</span>
              </div>
            </div>
          </button>`
      ).join("") + `
        <div class="empty-state" data-empty-state hidden>
          <h3>No matching specimens in this hall</h3>
          <p>Try choosing another habitat, clearing the adaptation type filter, or searching with a broader term.</p>
          <button type="button" class="btn-secondary" data-reset-filters>Reset all filters</button>
        </div>`;

      grid.querySelectorAll("[data-card-id]").forEach((card) => {
        card.addEventListener("click", () => {
          const visibleList = getFilteredSpecimens();
          if (window.openSpecimenModal) {
            window.openSpecimenModal(card.dataset.cardId, visibleList, card);
          }
        });
      });

      const resetBtn = grid.querySelector("[data-reset-filters]");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          activeHabitat = "all";
          activeType = "all";
          searchQuery = "";
          if (typeSelect) typeSelect.value = "all";
          if (searchInput) searchInput.value = "";
          applyFilters(true);
        });
      }
    }

    function getFilteredSpecimens() {
      return SPECIMENS.filter((s) => {
        const matchHabitat = activeHabitat === "all" || s.habitat === activeHabitat;
        const matchType = activeType === "all" || s.type === activeType;
        const haystack = `${s.name} ${s.latin} ${s.trait} ${s.habitatLabel} ${s.shortSummary}`.toLowerCase();
        const matchSearch = !searchQuery || haystack.includes(searchQuery);
        return matchHabitat && matchType && matchSearch;
      });
    }

    function updateBiomeBrief(habitatKey) {
      if (!briefEl) return;
      const info = HABITATS[habitatKey] || HABITATS.all;
      const render = () => {
        briefEl.innerHTML = `
          <div>
            <p class="kicker">Active Hall · Field Brief</p>
            <h2>${info.title}</h2>
            <p>${info.summary}</p>
          </div>
          <dl class="biome-metrics">
            <div class="biome-metric">
              <dt>Typical Range</dt>
              <dd>${info.temperature}</dd>
            </div>
            <div class="biome-metric">
              <dt>Key Pressure</dt>
              <dd>${info.challenge}</dd>
            </div>
          </dl>`;
        briefEl.classList.remove("is-fading");
      };

      if (REDUCED_MOTION) {
        render();
      } else {
        briefEl.classList.add("is-fading");
        window.setTimeout(render, 180);
      }
    }

    function applyFilters(withFade) {
      tabButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.habitatFilter === activeHabitat));
      });

      const cards = Array.from(grid.querySelectorAll("[data-card-id]"));
      const emptyEl = grid.querySelector("[data-empty-state]");
      const matchingIds = new Set(getFilteredSpecimens().map((s) => s.id));
      const count = matchingIds.size;

      if (summaryEl) {
        summaryEl.textContent = `Showing ${count} of ${SPECIMENS.length} specimens`;
      }

      if (withFade && !REDUCED_MOTION) {
        window.clearTimeout(fadeTimer);
        updateBiomeBrief(activeHabitat);

        // Phase 1: Fade out current visible cards
        cards.forEach((card) => {
          if (!card.classList.contains("is-hidden")) {
            card.classList.add("is-fading-out");
          }
        });

        // Phase 2: Swap visibility & cascade matching cards back in
        fadeTimer = window.setTimeout(() => {
          let visibleOrder = 0;
          cards.forEach((card) => {
            const keep = matchingIds.has(card.dataset.cardId);
            card.classList.remove("is-fading-out");
            if (keep) {
              card.classList.remove("is-hidden");
              card.classList.add("is-entering");
              const delay = Math.min(visibleOrder * 36, 220);
              visibleOrder += 1;
              window.setTimeout(() => {
                card.classList.remove("is-entering");
              }, 24 + delay);
            } else {
              card.classList.add("is-hidden");
              card.classList.remove("is-entering");
            }
          });
          if (emptyEl) emptyEl.hidden = count > 0;
        }, 210);
      } else {
        cards.forEach((card) => {
          const keep = matchingIds.has(card.dataset.cardId);
          card.classList.toggle("is-hidden", !keep);
          card.classList.remove("is-fading-out", "is-entering");
        });
        if (emptyEl) emptyEl.hidden = count > 0;
        if (briefEl) {
          const info = HABITATS[activeHabitat] || HABITATS.all;
          briefEl.querySelector("h2").textContent = info.title;
        }
      }
    }

    renderCardsOnce();
    applyFilters(false);
    if (initialHabitat !== "all") {
      updateBiomeBrief(initialHabitat);
    }

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (activeHabitat === btn.dataset.habitatFilter) return;
        activeHabitat = btn.dataset.habitatFilter;
        applyFilters(true);
      });
    });

    if (typeSelect) {
      typeSelect.addEventListener("change", () => {
        activeType = typeSelect.value;
        applyFilters(true);
      });
    }

    if (searchInput) {
      let searchDebounce = null;
      searchInput.addEventListener("input", () => {
        window.clearTimeout(searchDebounce);
        searchDebounce = window.setTimeout(() => {
          searchQuery = searchInput.value.trim().toLowerCase();
          applyFilters(true);
        }, 120);
      });
    }
  }

  /* ---------------------------------------------------------
     6. Match Lab Page (match.html) — Trait Match & Field Quiz
     --------------------------------------------------------- */
  const MATCH_QUESTIONS = [
    {
      prompt: "Oversized thin ears threaded with shallow blood vessels to radiate excess heat",
      detail: "Found in a small nocturnal canid that rarely needs to drink open water.",
      clue: "Large ears act as radiators under intense daytime temperatures.",
      correct: "Arid Desert",
      options: ["Arid Desert", "Arctic Tundra", "Deep Ocean", "Alpine Peaks"],
      explanation:
        "The fennec fox sheds heat across its wide ear surfaces in North African deserts while also listening for insects moving below the sand."
    },
    {
      prompt: "Symbiotic glowing bacteria housed inside a fleshy dorsal spine above the brow",
      detail: "Attracts drifting prey in total absence of sunlight.",
      clue: "Chemical bioluminescence is only advantageous where sunlight never reaches.",
      correct: "Deep Ocean",
      options: ["Rainforest Canopy", "Wetland & Savanna", "Deep Ocean", "Arid Desert"],
      explanation:
        "The humpback blackdevil anglerfish lives 1,000–3,000 m below sea level, turning chemical light into an ambush lure."
    },
    {
      prompt: "Rotating winter huddle where thousands of birds cycle from the windy edge inward",
      detail: "Cuts individual energy loss by up to half during brutal polar storms.",
      clue: "A cooperative behavioral defense against sub-zero gusts.",
      correct: "Arctic Tundra",
      options: ["Alpine Peaks", "Arctic Tundra", "Arid Desert", "Wetland & Savanna"],
      explanation:
        "Emperor penguins conserve precious fat reserves through months of polar darkness by slowly exchanging outer and inner positions."
    },
    {
      prompt: "Zygodactyl clamping toes paired with a spiraled prehensile tail and swiveling eyes",
      detail: "Allows slow, silent traversal along slender mossy branches.",
      clue: "This adaptation solves movement high above the forest floor.",
      correct: "Rainforest Canopy",
      options: ["Deep Ocean", "Arid Desert", "Rainforest Canopy", "Alpine Peaks"],
      explanation:
        "The veiled chameleon locks onto moving twigs with fused opposable toe bundles while scanning 360 degrees for prey."
    },
    {
      prompt: "Split hooves with sharp outer keratin rims and concave rubbery inner pads",
      detail: "Edges securely across near-vertical rock walls to lick mineral salts.",
      clue: "Built specifically for bare, steep mountain limestone.",
      correct: "Alpine Peaks",
      options: ["Wetland & Savanna", "Alpine Peaks", "Deep Ocean", "Rainforest Canopy"],
      explanation:
        "Alpine ibex combine hard gripping rims with high-friction pads to outclimb predators on sheer mountain cliffs."
    },
    {
      prompt: "Burrows underground and seals itself inside a breathable mucus cocoon during drought",
      detail: "Drops metabolic energy consumption by up to 80% until rains return.",
      clue: "Designed for habitats that alternate between standing water and dry mud.",
      correct: "Wetland & Savanna",
      options: ["Deep Ocean", "Arctic Tundra", "Wetland & Savanna", "Alpine Peaks"],
      explanation:
        "The West African lungfish estivates inside baked clay using paired lungs to breathe air through a narrow surface pore."
    },
    {
      prompt: "Seasonal double molt shifting from tundra brown in summer to pure white in winter",
      detail: "Paired with fur-covered footpads and small compact rounded ears.",
      clue: "Follows Allen’s Rule to conserve warmth across snowy plains.",
      correct: "Arctic Tundra",
      options: ["Arctic Tundra", "Rainforest Canopy", "Arid Desert", "Deep Ocean"],
      explanation:
        "Arctic foxes keep core warmth stable far below freezing while matching changing snow cover year-round."
    },
    {
      prompt: "Vivid blue, black, and gold skin warning predators of diet-derived alkaloid toxins",
      detail: "Instead of camouflaging, this amphibian advertises its chemical defense.",
      clue: "Found among humid forest leaf litter teeming with ants and mites.",
      correct: "Rainforest Canopy",
      options: ["Arid Desert", "Alpine Peaks", "Wetland & Savanna", "Rainforest Canopy"],
      explanation:
        "Dyeing poison frogs sequester toxic alkaloids from wild insect prey and broadcast danger through bold aposematic color."
    }
  ];

  const QUIZ_QUESTIONS = [
    {
      prompt: "Why is a dromedary camel’s hump filled with fat instead of liquid water?",
      detail: "Consider both energy storage and desert heat release.",
      clue: "Insulating fat spread across the whole torso would trap heat.",
      correct: "To concentrate energy without insulating the rest of the body",
      options: [
        "To concentrate energy without insulating the rest of the body",
        "To act as a buoyancy chamber in sand dunes",
        "To block ultraviolet sunlight from reaching the lungs",
        "To replace the need for red blood cells"
      ],
      explanation:
        "Localizing fat on the spine keeps the flanks uninsulated so body heat dissipates freely while storing calories for long treks."
    },
    {
      prompt: "How does a sperm whale avoid decompression sickness during 2,000 m dives?",
      detail: "Pressure increases dramatically with ocean depth.",
      clue: "Think about what happens to air inside rigid lungs under crushing weight.",
      correct: "Its flexible ribcage collapses safely and muscles store oxygen",
      options: [
        "It swallows seawater to equalize chest pressure",
        "Its flexible ribcage collapses safely and muscles store oxygen",
        "It breathes dissolved oxygen through dorsal fins",
        "It stays frozen near the sea surface between breaths"
      ],
      explanation:
        "Collapsing the lungs pushes air away from gas-exchange surfaces, while dark myoglobin-rich muscles supply oxygen throughout the dive."
    },
    {
      prompt: "What dual purpose does the snow leopard’s meter-long tail serve?",
      detail: "Picture both leaping along cliffs and resting through alpine night winds.",
      clue: "It helps during motion and during sleep.",
      correct: "Counterbalance on cliffs and warmth around the face at rest",
      options: [
        "Echo-location in fog and swimming across rivers",
        "Counterbalance on cliffs and warmth around the face at rest",
        "Storing water reserves and intimidating birds of prey",
        "Digging deep clay burrows for summer estivation"
      ],
      explanation:
        "Its thick, muscular tail stabilizes dramatic 15-meter leaps and wraps over the nose to warm freezing air during sleep."
    },
    {
      prompt: "What happens if a wild poison dart frog is raised indoors solely on fruit flies?",
      detail: "Focus on where its skin toxins originate.",
      clue: "Its alkaloid chemistry depends on natural forest prey.",
      correct: "It loses its skin toxicity over time",
      options: [
        "Its warning colors turn pure white",
        "It grows webbed wings for gliding",
        "It loses its skin toxicity over time",
        "It doubles its venom production automatically"
      ],
      explanation:
        "Poison dart frogs sequester alkaloid toxins from specific wild ants, mites, and beetles rather than synthesizing them from scratch."
    },
    {
      prompt: "How does the giant mudskipper stay moist while hunting on exposed tidal mud?",
      detail: "Most fishes suffocate quickly once lifted from water.",
      clue: "Check its enlarged gill pockets and eye sockets.",
      correct: "By carrying water inside enlarged gill chambers",
      options: [
        "By carrying water inside enlarged gill chambers",
        "By coating its body in dry desert sand",
        "By shedding its scales every low tide",
        "By sleeping underground until sunset"
      ],
      explanation:
        "Water sealed in the gill chambers keeps respiratory surfaces damp while raised eyes dip into small fluid cups to stay wet."
    },
    {
      prompt: "Why does the desert fennec fox experience an evolutionary trade-off with its huge ears?",
      detail: "No biological adaptation solves every environmental condition for free.",
      clue: "Desert temperatures drop sharply after sunset.",
      correct: "The ears also lose heat quickly during cold desert nights",
      options: [
        "The ears prevent it from hearing underground insects",
        "The ears also lose heat quickly during cold desert nights",
        "The ears prevent the fox from curling its tail",
        "The ears store too much heavy rainwater"
      ],
      explanation:
        "Radiating heat efficiently at midday means losing warmth quickly at night, so the fennec curls tightly beneath its insulating tail."
    }
  ];

  const SCORE_STORAGE_KEY = "aam_match_best_scores";

  function loadBestScores() {
    try {
      return JSON.parse(localStorage.getItem(SCORE_STORAGE_KEY)) || { match: 0, quiz: 0 };
    } catch {
      return { match: 0, quiz: 0 };
    }
  }

  function saveBestScores(scores) {
    try {
      localStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify(scores));
    } catch {
      /* ignore storage errors in restricted browsers */
    }
  }

  function initMatchLab() {
    const mount = document.querySelector("[data-lab-stage]");
    if (!mount) return;

    const modeButtons = document.querySelectorAll("[data-lab-mode]");
    const scoreEl = document.querySelector("[data-score-current]");
    const streakEl = document.querySelector("[data-score-streak]");
    const bestEl = document.querySelector("[data-score-best]");
    const resetScoreBtn = document.querySelector("[data-reset-best]");

    let mode = "match";
    let questionIndex = 0;
    let score = 0;
    let streak = 0;
    let answered = false;
    let clueVisible = false;
    let history = [];
    let bestScores = loadBestScores();

    function getDeck() {
      return mode === "match" ? MATCH_QUESTIONS : QUIZ_QUESTIONS;
    }

    function updateHud() {
      if (scoreEl) scoreEl.textContent = `${score} / ${getDeck().length}`;
      if (streakEl) streakEl.textContent = String(streak);
      if (bestEl) bestEl.textContent = `${bestScores[mode] || 0} / ${getDeck().length}`;
    }

    function renderHistoryList() {
      if (!history.length) {
        return `<p>Answered rounds will appear here as your field record for this session.</p>`;
      }
      return `
        <ul class="history-list">
          ${history
            .map(
              (item) => `
                <li class="history-item">
                  <span>${item.label}</span>
                  <span class="history-status ${item.ok ? "history-status--correct" : "history-status--wrong"}">
                    ${item.ok ? "✓ Match" : "✕ Missed"}
                  </span>
                </li>`
            )
            .join("")}
        </ul>`;
    }

    function renderLab() {
      const deck = getDeck();
      updateHud();

      modeButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.labMode === mode));
      });

      if (questionIndex >= deck.length) {
        if (score > (bestScores[mode] || 0)) {
          bestScores[mode] = score;
          saveBestScores(bestScores);
          updateHud();
        }
        const pct = Math.round((score / deck.length) * 100);
        const verdict =
          pct >= 85
            ? "Distinguished Curatorial Eye — You read structural, physiological, and behavioral clues with strong precision."
            : pct >= 60
              ? "Promising Field Naturalist — Solid command of major biomes. Review the missed specimens in the Habitat Halls."
              : "Junior Museum Apprentice — Explore the Habitat Halls to inspect each species plaque, then try again.";

        mount.innerHTML = `
          <div class="lab-grid">
            <section class="summary-card" aria-live="polite">
              <p class="kicker">${mode === "match" ? "Trait-to-Habitat Complete" : "Field Case Study Complete"}</p>
              <div class="summary-score">${score} / ${deck.length}</div>
              <p>${verdict}</p>
              <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;">
                <button type="button" class="btn-primary" data-play-again>Play Round Again</button>
                <a class="btn-secondary" href="habitats.html">Browse Habitat Halls</a>
              </div>
            </section>
            <aside class="lab-aside">
              <p class="kicker">Session Record</p>
              <h2>Round Log</h2>
              ${renderHistoryList()}
            </aside>
          </div>`;

        mount.querySelector("[data-play-again]").addEventListener("click", () => {
          questionIndex = 0;
          score = 0;
          streak = 0;
          answered = false;
          clueVisible = false;
          history = [];
          renderLab();
        });
        return;
      }

      const q = deck[questionIndex];
      const progress = Math.round((questionIndex / deck.length) * 100);

      mount.innerHTML = `
        <div class="lab-grid">
          <section class="question-card">
            <div class="progress-track" aria-hidden="true">
              <div class="progress-fill" style="width:${progress}%"></div>
            </div>
            <p class="kicker">${mode === "match" ? "Trait Matcher" : "Field Case Study"} · Specimen ${questionIndex + 1} of ${deck.length}</p>
            <h2 class="question-prompt">${q.prompt}</h2>
            <p class="question-detail">${q.detail}</p>
            ${clueVisible ? `<div class="clue-box"><strong>Field clue:</strong> ${q.clue}</div>` : ""}
            <div class="options-grid" role="group" aria-label="Answer choices">
              ${q.options
                .map(
                  (opt) => `
                    <button type="button" class="option-btn" data-answer="${opt.replace(/"/g, "&quot;")}">
                      <span>${opt}</span>
                      <span aria-hidden="true" data-symbol></span>
                    </button>`
                )
                .join("")}
            </div>
            <div data-feedback-slot aria-live="polite"></div>
            <div class="question-actions">
              <button type="button" class="btn-text" data-toggle-clue>
                ${clueVisible ? "Hide field clue" : "Reveal field clue"}
              </button>
              <button type="button" class="btn-primary" data-next-question hidden>
                ${questionIndex + 1 < deck.length ? "Next Specimen →" : "View Round Summary"}
              </button>
            </div>
          </section>
          <aside class="lab-aside">
            <p class="kicker">Curator’s Notes</p>
            <h2>Session Record</h2>
            <p>Each prompt comes directly from a catalogued species inside the Habitat Halls. Answers include an explanation plaque.</p>
            ${renderHistoryList()}
          </aside>
        </div>`;

      const clueBtn = mount.querySelector("[data-toggle-clue]");
      const nextBtn = mount.querySelector("[data-next-question]");
      const feedbackSlot = mount.querySelector("[data-feedback-slot]");

      clueBtn.addEventListener("click", () => {
        if (answered) return;
        clueVisible = !clueVisible;
        renderLab();
      });

      mount.querySelectorAll("[data-answer]").forEach((optBtn) => {
        optBtn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const chosen = optBtn.dataset.answer;
          const isCorrect = chosen === q.correct;

          if (isCorrect) {
            score += 1;
            streak += 1;
          } else {
            streak = 0;
          }

          history.push({
            label: `${q.correct}`,
            ok: isCorrect
          });

          mount.querySelectorAll("[data-answer]").forEach((b) => {
            b.disabled = true;
            const sym = b.querySelector("[data-symbol]");
            if (b.dataset.answer === q.correct) {
              b.classList.add("is-correct");
              if (sym) sym.textContent = "✓";
            } else if (b === optBtn && !isCorrect) {
              b.classList.add("is-wrong");
              if (sym) sym.textContent = "✕";
            }
          });

          feedbackSlot.innerHTML = `
            <div class="feedback-panel ${isCorrect ? "is-correct" : "is-wrong"}">
              <div class="feedback-heading">${isCorrect ? "✓ Correct match" : "✕ Correct answer: " + q.correct}</div>
              <p>${q.explanation}</p>
            </div>`;

          clueBtn.hidden = true;
          nextBtn.hidden = false;
          nextBtn.focus();
          updateHud();

          // Update session record sidebar in place
          const aside = mount.querySelector(".lab-aside");
          if (aside) {
            aside.innerHTML = `
              <p class="kicker">Curator’s Notes</p>
              <h2>Session Record</h2>
              <p>Each prompt comes directly from a catalogued species inside the Habitat Halls.</p>
              ${renderHistoryList()}`;
          }
        });
      });

      nextBtn.addEventListener("click", () => {
        questionIndex += 1;
        answered = false;
        clueVisible = false;
        renderLab();
      });
    }

    modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (mode === btn.dataset.labMode) return;
        mode = btn.dataset.labMode;
        questionIndex = 0;
        score = 0;
        streak = 0;
        answered = false;
        clueVisible = false;
        history = [];
        renderLab();
      });
    });

    if (resetScoreBtn) {
      resetScoreBtn.addEventListener("click", () => {
        bestScores = { match: 0, quiz: 0 };
        saveBestScores(bestScores);
        updateHud();
      });
    }

    renderLab();
  }

  /* ---------------------------------------------------------
     7. About Page (about.html) — Student Field Checklist
     --------------------------------------------------------- */
  const CHECKLIST_KEY = "aam_gallery_checklist";

  function initAboutPage() {
    const checkboxes = document.querySelectorAll("[data-checklist-item]");
    const statusEl = document.querySelector("[data-checklist-status]");
    const printBtn = document.querySelector("[data-print-sheet]");

    if (!checkboxes.length) return;

    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(CHECKLIST_KEY)) || {};
    } catch {
      saved = {};
    }

    function updateStatus() {
      let done = 0;
      checkboxes.forEach((cb) => {
        const label = cb.closest(".checklist-label");
        if (cb.checked) done += 1;
        if (label) label.classList.toggle("is-checked", cb.checked);
      });
      if (statusEl) {
        statusEl.textContent = `${done} of ${checkboxes.length} observations checked`;
      }
    }

    checkboxes.forEach((cb) => {
      const id = cb.dataset.checklistItem;
      if (saved[id]) cb.checked = true;

      cb.addEventListener("change", () => {
        saved[id] = cb.checked;
        try {
          localStorage.setItem(CHECKLIST_KEY, JSON.stringify(saved));
        } catch {
          /* ignore */
        }
        updateStatus();
      });
    });

    updateStatus();

    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
  }

  /* ---------------------------------------------------------
     Boot
     --------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initNavigation();
    initSpecimenDialog();
    initHomePage();
    initHabitatsPage();
    initMatchLab();
    initAboutPage();
  });
})();
