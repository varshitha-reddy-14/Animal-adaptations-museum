/* ==========================================================================
   Animal Adaptations Museum — Vanilla JavaScript Module
   No dependencies, no build step, progressive enhancement across all 4 pages
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_BOOKMARKS = "aam_study_bookmarks_v1";
  const STORAGE_BEST = "aam_match_best_v1";

  /* ------------------------------------------------------------------------
     Curated Biome Climate Data
     ------------------------------------------------------------------------ */
  const BIOMES = {
    arctic: {
      id: "arctic",
      name: "Arctic Tundra",
      color: "#2c4e63",
      tint: "#e8eef1",
      wing: "Wing I · Polar Floor",
      summary: "Permafrost plains where sub-zero gales, snow cover, and polar nights demand dense insulation and compact bodies.",
      tempLabel: "-35°C to +10°C",
      tempPct: 16,
      moistureLabel: "150–250 mm/yr (dry snow)",
      moisturePct: 24,
      lightLabel: "Seasonal extremes",
      lightPct: 38,
      pressureLabel: "Sea level (1 atm)",
      pressurePct: 20,
      featured: "Arctic Fox"
    },
    desert: {
      id: "desert",
      name: "Arid Desert",
      color: "#724f27",
      tint: "#f2ece3",
      wing: "Wing II · Dune Pavilion",
      summary: "Sun-baked basins with sharp day-to-night temperature swings and scarce rainfall that reward heat shedding and water thrift.",
      tempLabel: "+4°C to +48°C",
      tempPct: 92,
      moistureLabel: "25–180 mm/yr (scarce)",
      moisturePct: 12,
      lightLabel: "Intense solar glare",
      lightPct: 94,
      pressureLabel: "Sea level (1 atm)",
      pressurePct: 20,
      featured: "Fennec Fox"
    },
    ocean: {
      id: "ocean",
      name: "Deep Ocean",
      color: "#184757",
      tint: "#e5edf0",
      wing: "Wing III · Bathyal Gallery",
      summary: "Lightless marine depths below 200 m characterized by frigid water, crushing pressure, and bioluminescent signaling.",
      tempLabel: "+1°C to +4°C",
      tempPct: 22,
      moistureLabel: "Fully aquatic salinity",
      moisturePct: 100,
      lightLabel: "Near-zero sunlight",
      lightPct: 6,
      pressureLabel: "40–400 atm (crushing)",
      pressurePct: 96,
      featured: "Deep-Sea Anglerfish"
    },
    rainforest: {
      id: "rainforest",
      name: "Tropical Canopy",
      color: "#1f4d38",
      tint: "#e6efe9",
      wing: "Wing IV · Conservatory",
      summary: "Multi-layered woodland ceilings filled with dappled shade, dense humidity, and intense competition for perches and food.",
      tempLabel: "+22°C to +32°C",
      tempPct: 72,
      moistureLabel: "2,000–4,000 mm/yr",
      moisturePct: 90,
      lightLabel: "Filtered canopy light",
      lightPct: 52,
      pressureLabel: "Sea level (1 atm)",
      pressurePct: 20,
      featured: "Panther Chameleon"
    },
    alpine: {
      id: "alpine",
      name: "Alpine Peaks",
      color: "#474259",
      tint: "#ecebf0",
      wing: "Wing V · Ridge Loft",
      summary: "High-altitude scree slopes and rock ledges where thin oxygen, steep cliffs, and icy gusts test balance and lung efficiency.",
      tempLabel: "-20°C to +14°C",
      tempPct: 28,
      moistureLabel: "400–900 mm/yr (snow/sleet)",
      moisturePct: 44,
      lightLabel: "High UV exposure",
      lightPct: 80,
      pressureLabel: "0.55–0.70 atm (thin air)",
      pressurePct: 64,
      featured: "Snow Leopard"
    }
  };

  /* ------------------------------------------------------------------------
     Bespoke Inline SVG Anatomical Plates (for secondary catalog specimens)
     Keeps all 12 cards visually cohesive with natural-history lithograph charm
     ------------------------------------------------------------------------ */
  function makePlateSVG(type, color, tint, figCode, scaleLabel) {
    const plates = {
      "polar-bear": `
        <path d="M110 175 C115 130, 165 110, 225 112 C265 113, 295 102, 315 108 C328 112, 336 122, 334 134 C326 142, 306 144, 298 152 C294 176, 290 198, 282 214 L256 214 C256 196, 250 184, 240 182 C226 184, 200 186, 180 182 C172 192, 166 204, 160 214 L132 214 C132 196, 128 186, 122 180 C114 180, 108 179, 110 175 Z" fill="#fcfcfa" stroke="${color}" stroke-width="2"/>
        <circle cx="313" cy="119" r="3" fill="${color}"/>
        <path d="M138 145 Q175 132 218 134 M192 126 Q230 120 268 124" stroke="${color}" stroke-width="0.9" stroke-dasharray="3 3" fill="none" opacity="0.6"/>
        <path d="M72 215 L348 215" stroke="${color}" stroke-width="1" opacity="0.4"/>
        <circle cx="242" cy="146" r="18" fill="none" stroke="#806024" stroke-width="1" stroke-dasharray="3 2"/>
        <line x1="255" y1="133" x2="294" y2="82" stroke="#806024" stroke-width="1"/>
        <text x="297" y="79" font-family="serif" font-size="11" fill="#18201c">Hollow hairs</text>
      `,
      "snowy-owl": `
        <path d="M120 196 C145 142, 175 96, 212 96 C236 96, 246 112, 248 130 C258 148, 286 168, 314 180 C282 188, 250 192, 224 196 C202 206, 152 214, 120 196 Z" fill="#fcfcfa" stroke="${color}" stroke-width="2"/>
        <ellipse cx="222" cy="117" rx="18" ry="14" fill="none" stroke="${color}" stroke-width="1.2"/>
        <circle cx="215" cy="115" r="3.5" fill="#806024"/>
        <circle cx="229" cy="115" r="3.5" fill="#806024"/>
        <path d="M168 156 Q205 148 242 158 M152 174 Q195 168 236 176" stroke="${color}" stroke-width="1.1" fill="none" opacity="0.55"/>
        <path d="M90 218 L325 218" stroke="${color}" stroke-width="1" opacity="0.4"/>
        <line x1="158" y1="168" x2="105" y2="95" stroke="#806024" stroke-width="1"/>
        <text x="58" y="88" font-family="serif" font-size="11" fill="#18201c">Serrated edge</text>
      `,
      "dromedary-camel": `
        <path d="M92 176 C100 162, 118 154, 134 150 C148 112, 186 90, 220 108 C236 116, 246 130, 254 140 C268 132, 284 102, 296 92 C308 82, 326 84, 336 96 C328 106, 314 106, 304 114 C290 132, 276 158, 260 166 L254 216 L236 216 L236 172 L198 172 L196 216 L176 216 L174 176 L138 176 L128 216 L112 216 L118 178 Z" fill="#fcfcfa" stroke="${color}" stroke-width="2"/>
        <path d="M150 144 C172 110, 212 104, 232 134" fill="none" stroke="#806024" stroke-width="1.5" stroke-dasharray="4 3"/>
        <path d="M62 216 L342 216" stroke="${color}" stroke-width="1" opacity="0.45"/>
        <line x1="192" y1="108" x2="152" y2="70" stroke="#806024" stroke-width="1"/>
        <text x="72" y="66" font-family="serif" font-size="11" fill="#18201c">Lipid fat reserve</text>
        <line x1="252" y1="214" x2="296" y2="188" stroke="#806024" stroke-width="1"/>
        <text x="298" y="186" font-family="serif" font-size="11" fill="#18201c">Wide pads</text>
      `,
      "sidewinder": `
        <path d="M74 186 C100 132, 134 132, 162 178 C188 218, 224 214, 248 164 C268 122, 298 118, 326 152" fill="none" stroke="${color}" stroke-width="14" stroke-linecap="round"/>
        <path d="M74 186 C100 132, 134 132, 162 178 C188 218, 224 214, 248 164 C268 122, 298 118, 326 152" fill="none" stroke="#fcfcfa" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M98 156 L112 162 M138 148 L150 160 M186 196 L196 184 M222 198 L228 182 M268 138 L278 148" stroke="${color}" stroke-width="1.4"/>
        <circle cx="326" cy="152" r="7" fill="${color}"/>
        <path d="M88 216 Q190 226 306 208" stroke="#806024" stroke-width="1" stroke-dasharray="6 4" fill="none"/>
        <line x1="168" y1="184" x2="132" y2="92" stroke="#806024" stroke-width="1"/>
        <text x="72" y="84" font-family="serif" font-size="11" fill="#18201c">J-shaped track contact</text>
      `,
      "mimic-octopus": `
        <path d="M180 118 C180 86, 228 82, 234 114 C238 134, 224 148, 206 148 C188 148, 180 136, 180 118 Z" fill="#fcfcfa" stroke="${color}" stroke-width="2"/>
        <circle cx="196" cy="128" r="3" fill="${color}"/>
        <circle cx="216" cy="128" r="3" fill="${color}"/>
        <path d="M190 144 C158 162, 118 154, 96 184 C112 190, 134 176, 152 178 C132 196, 112 208, 102 220" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/>
        <path d="M202 146 C188 172, 168 190, 162 218 M212 146 C226 172, 246 190, 254 218" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/>
        <path d="M222 144 C256 160, 294 152, 318 182 C296 190, 274 174, 256 178 C278 196, 298 206, 310 218" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/>
        <line x1="226" y1="100" x2="278" y2="68" stroke="#806024" stroke-width="1"/>
        <text x="282" y="66" font-family="serif" font-size="11" fill="#18201c">Skin papillae</text>
      `,
      "red-eyed-frog": `
        <path d="M108 192 C142 152, 198 118, 254 114 C272 114, 290 124, 294 140 C274 156, 246 176, 206 186 C174 194, 140 202, 108 192 Z" fill="#fcfcfa" stroke="${color}" stroke-width="2"/>
        <circle cx="272" cy="128" r="10" fill="#806024" opacity="0.88" stroke="${color}" stroke-width="1.5"/>
        <ellipse cx="272" cy="128" rx="2.5" ry="7" fill="#18201c"/>
        <path d="M222 174 L236 206 M236 206 L252 210 M236 206 L224 214" stroke="${color}" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M158 180 L174 208 M174 208 L190 210" stroke="${color}" stroke-width="2" fill="none" stroke-linecap="round"/>
        <circle cx="252" cy="210" r="4" fill="#806024"/>
        <circle cx="190" cy="210" r="4" fill="#806024"/>
        <line x1="254" y1="210" x2="296" y2="210" stroke="#806024" stroke-width="1"/>
        <text x="300" y="213" font-family="serif" font-size="11" fill="#18201c">Suction pads</text>
      `,
      "mountain-goat": `
        <path d="M126 164 C132 132, 174 114, 224 122 C248 126, 266 116, 278 100 C290 96, 302 104, 304 118 C294 124, 282 128, 278 142 C272 162, 268 184, 264 212 L248 212 L248 172 L182 172 L180 212 L162 212 L164 176 L138 176 L134 212 L120 212 Z" fill="#fcfcfa" stroke="${color}" stroke-width="2"/>
        <path d="M276 99 C272 78, 264 70, 256 68 M282 99 C282 78, 278 68, 272 64" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
        <path d="M84 212 L198 212 L218 228 L334 228" stroke="${color}" stroke-width="1.2" fill="none" opacity="0.5"/>
        <line x1="256" y1="212" x2="292" y2="188" stroke="#806024" stroke-width="1"/>
        <text x="295" y="185" font-family="serif" font-size="11" fill="#18201c">Cloven grip hoof</text>
      `
    };

    const inner = plates[type] || plates["polar-bear"];
    return `
      <svg class="specimen-card-svg" viewBox="0 0 400 300" role="img" aria-label="Archival line plate illustration">
        <rect width="400" height="300" fill="${tint}"/>
        <rect x="14" y="14" width="372" height="272" fill="none" stroke="${color}" stroke-width="0.7" opacity="0.35"/>
        <text x="26" y="36" font-family="monospace" font-size="10" fill="${color}" opacity="0.85">${figCode}</text>
        <text x="374" y="36" text-anchor="end" font-family="serif" font-style="italic" font-size="10" fill="#58655d">Field Monograph Plate</text>
        ${inner}
        <line x1="26" y1="264" x2="106" y2="264" stroke="${color}" stroke-width="1.2"/>
        <line x1="26" y1="259" x2="26" y2="269" stroke="${color}" stroke-width="1.2"/>
        <line x1="106" y1="259" x2="106" y2="269" stroke="${color}" stroke-width="1.2"/>
        <text x="114" y="268" font-family="monospace" font-size="9.5" fill="#58655d">${scaleLabel}</text>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     Complete 12-Specimen Museum Catalog
     ------------------------------------------------------------------------ */
  const SPECIMENS = [
    {
      id: "arctic-fox",
      acc: "ACC. 19.01",
      fig: "Plate I",
      name: "Arctic Fox",
      latin: "Vulpes lagopus",
      habitat: "arctic",
      type: "Structural",
      image: "assets/arctic-fox.jpg",
      dimensions: "Body 46–68 cm · Tail 30–35 cm",
      mass: "3.2–5.0 kg",
      trait: "Seasonal double-coat camouflage & heat-saving ears",
      summary: "Molts from earthy summer brown to pure winter white while curling its bushy tail across its muzzle against -40°C winds.",
      mechanism: "A countercurrent blood-vessel network inside the paws prevents warm arterial blood from freezing on sea ice, while rounded ears and a short snout sharply reduce exposed surface area.",
      fieldNote: "Winter tracks show almost no exposed toe pads: dense hair growth turns every paw into an insulated snowshoe."
    },
    {
      id: "polar-bear",
      acc: "ACC. 19.02",
      fig: "Plate II",
      name: "Polar Bear",
      latin: "Ursus maritimus",
      habitat: "arctic",
      type: "Physiological",
      svgType: "polar-bear",
      scaleLabel: "Scale ≈ 1 : 22",
      dimensions: "Length 2.2–2.6 m",
      mass: "350–680 kg",
      trait: "Hollow light-scattering fur over black heat-absorbing skin",
      summary: "Translucent hollow guard hairs trap dry air pockets and guide stray solar light down to dark epidermal skin beneath.",
      mechanism: "Layered beneath the fur lies an 11 cm blubber sheath that reduces heat loss in freezing seawater, keeping core body temperature steady near 37°C.",
      fieldNote: "Thermal cameras barely detect a resting polar bear because outer guard hairs match ambient air temperature."
    },
    {
      id: "snowy-owl",
      acc: "ACC. 19.03",
      fig: "Plate III",
      name: "Snowy Owl",
      latin: "Bubo scandiacus",
      habitat: "arctic",
      type: "Structural",
      svgType: "snowy-owl",
      scaleLabel: "Scale ≈ 1 : 10",
      dimensions: "Wingspan 1.25–1.5 m",
      mass: "1.6–2.9 kg",
      trait: "Feathered tarsi & comb-edged silent primary wings",
      summary: "Dense plumage wraps all the way around its talons while comb-like serrations break air turbulence during stealth approaches.",
      mechanism: "Instead of emitting an audible flap, leading-edge feather combs split rushing air into micro-eddies, enabling silent hunting across quiet open tundra.",
      fieldNote: "Its acute facial disc funnels faint lemming movement under thick crusted snow directly to asymmetrical ears."
    },
    {
      id: "fennec-fox",
      acc: "ACC. 19.04",
      fig: "Plate IV",
      name: "Fennec Fox",
      latin: "Vulpes zerda",
      habitat: "desert",
      type: "Structural",
      image: "assets/fennec-fox.jpg",
      dimensions: "Body 24–41 cm · Ears up to 15 cm",
      mass: "0.8–1.6 kg",
      trait: "Oversized vascularized ears for passive heat radiation",
      summary: "The smallest canid carries ears nearly a third of its body length to dump excess thermal load and hear burrowing insects beneath sand.",
      mechanism: "Blood flows close to the thin skin of each ear pinna, radiating core heat into cooler evening air without expending scarce drinking water on panting.",
      fieldNote: "Fur-lined soles insulate its feet from scorching dune surfaces exceeding 60°C at midday."
    },
    {
      id: "dromedary-camel",
      acc: "ACC. 19.05",
      fig: "Plate V",
      name: "Dromedary Camel",
      latin: "Camelus dromedarius",
      habitat: "desert",
      type: "Physiological",
      svgType: "dromedary-camel",
      scaleLabel: "Scale ≈ 1 : 28",
      dimensions: "Shoulder height 1.8–2.0 m",
      mass: "400–600 kg",
      trait: "Single lipid hump & elastic oval red blood cells",
      summary: "Stores concentrated fat in its dorsal hump rather than across the torso, allowing heat to escape freely along its flanks.",
      mechanism: "Oval erythrocytes keep flowing during severe dehydration and resist rupturing when the camel rapidly drinks over 80 liters of water in minutes.",
      fieldNote: "Closeable slit nostrils and twin interlocking eyelash rows seal out blowing silica during sandstorms."
    },
    {
      id: "sidewinder",
      acc: "ACC. 19.06",
      fig: "Plate VI",
      name: "Sidewinder Viper",
      latin: "Crotalus cerastes",
      habitat: "desert",
      type: "Behavioral",
      svgType: "sidewinder",
      scaleLabel: "Scale ≈ 1 : 9",
      dimensions: "Length 43–82 cm",
      mass: "0.18–0.35 kg",
      trait: "Diagonal lifting gait minimizing hot-sand contact",
      summary: "Advances obliquely across loose dune faces by lifting most of its body clear of the scorching sand between brief contact points.",
      mechanism: "By turning sliding friction into static J-shaped pressure prints, only two narrow arcs touch the ground at any instant, slashing both heat gain and slip.",
      fieldNote: "Distinctive parallel diagonal tracks across desert crests remain legible hours after dawn."
    },
    {
      id: "anglerfish",
      acc: "ACC. 19.07",
      fig: "Plate VII",
      name: "Deep-Sea Anglerfish",
      latin: "Melanocetus johnsonii",
      habitat: "ocean",
      type: "Physiological",
      image: "assets/anglerfish.jpg",
      dimensions: "Length 12–18 cm (female)",
      mass: "0.2–0.6 kg",
      trait: "Symbiotic bioluminescent lure & expandable hinged jaw",
      summary: "Cultivates light-producing bacteria inside a modified dorsal spine to draw curious prey into its pitch-black ambush zone.",
      mechanism: "Translucent inward-curving teeth and an elastic stomach let the anglerfish swallow prey larger than itself when meals are weeks apart.",
      fieldNote: "Lightless bathyal zones lack red wavelengths, so dark skin pigments absorb nearly every stray photon."
    },
    {
      id: "mimic-octopus",
      acc: "ACC. 19.08",
      fig: "Plate VIII",
      name: "Mimic Octopus",
      latin: "Thaumoctopus mimicus",
      habitat: "ocean",
      type: "Behavioral",
      svgType: "mimic-octopus",
      scaleLabel: "Scale ≈ 1 : 7",
      dimensions: "Arm span 50–60 cm",
      mass: "0.4–0.9 kg",
      trait: "Dynamic posture impersonation & rapid chromatophore shifts",
      summary: "Reconfigures skin texture, banding, and arm posture in seconds to imitate venomous sea snakes, lionfish, or flatfish.",
      mechanism: "Muscular papillae pop up from the dermis to break up its silhouette while chromatophore sacs expand or contract under direct neural control.",
      fieldNote: "Unlike single-disguise species, it tailors its impersonation specifically to the predator approaching."
    },
    {
      id: "chameleon",
      acc: "ACC. 19.09",
      fig: "Plate IX",
      name: "Panther Chameleon",
      latin: "Furcifer pardalis",
      habitat: "rainforest",
      type: "Structural",
      image: "assets/chameleon.jpg",
      dimensions: "Length 35–52 cm",
      mass: "0.14–0.21 kg",
      trait: "Zygodactyl gripping feet, prehensile tail & turret eyes",
      summary: "Opposable fused toes clasp slender canopy twigs like pincers while independently swiveling eyes scan a full 360-degree field.",
      mechanism: "Layered guanine nanocrystals beneath its skin adjust spacing when relaxed or excited, shifting reflected wavelengths for social signaling and background blending.",
      fieldNote: "Its ballistic tongue accelerates past prey in less than one-tenth of a second using stored elastic collagen recoil."
    },
    {
      id: "red-eyed-frog",
      acc: "ACC. 19.10",
      fig: "Plate X",
      name: "Red-Eyed Tree Frog",
      latin: "Agalychnis callidryas",
      habitat: "rainforest",
      type: "Behavioral",
      svgType: "red-eyed-frog",
      scaleLabel: "Scale ≈ 1 : 3",
      dimensions: "Length 5–7.5 cm",
      mass: "0.008–0.015 kg",
      trait: "Startle flash coloration & wet-adhesion toe discs",
      summary: "Sleeps tucked into an inconspicuous green leaf silhouette until disturbed, suddenly revealing vivid crimson eyes and bright flanks.",
      mechanism: "That abrupt flash creates a momentary visual afterimage in avian predators, giving the frog precious seconds to leap between wet leaves using capillary-grip toe pads.",
      fieldNote: "Its translucent lower eyelid carries a delicate gold mesh pattern that shields the eye while letting light alerts through."
    },
    {
      id: "snow-leopard",
      acc: "ACC. 19.11",
      fig: "Plate XI",
      name: "Snow Leopard",
      latin: "Panthera uncia",
      habitat: "alpine",
      type: "Structural",
      image: "assets/snow-leopard.jpg",
      dimensions: "Body 1.0–1.3 m · Tail 0.8–1.0 m",
      mass: "32–55 kg",
      trait: "Wide furred paws & long counter-balance tail",
      summary: "Uses broad cushioned paws to stay atop deep powder snow and a tail nearly as long as its body to steer across sharp cliff turns.",
      mechanism: "Expanded nasal chambers warm freezing mountain air before it enters the lungs, while smoky rosette fur dissolves against shadowed granite ledges.",
      fieldNote: "Unable to roar due to a flexible hyoid bone, it communicates with quiet chuffing calls across high valleys."
    },
    {
      id: "mountain-goat",
      acc: "ACC. 19.12",
      fig: "Plate XII",
      name: "Mountain Goat",
      latin: "Oreamnos americanus",
      habitat: "alpine",
      type: "Structural",
      svgType: "mountain-goat",
      scaleLabel: "Scale ≈ 1 : 18",
      dimensions: "Shoulder height 0.9–1.1 m",
      mass: "45–140 kg",
      trait: "Split rubbery hoof pads & low-center muscular shoulders",
      summary: "Cloven hooves spread wide around pebble edges with rough concave soles that act like climbing rubber on vertical ice and shale.",
      mechanism: "Deep double-layered wool keeps core heat intact at 3,500 meters, while a broad upper chest powers steep pulls up near-vertical faces.",
      fieldNote: "Young kids begin traversing steep rocky ledges within hours of birth."
    }
  ];

  /* ------------------------------------------------------------------------
     Match Lab Curated Rounds
     ------------------------------------------------------------------------ */
  const MATCH_ROUNDS = [
    {
      id: 0,
      label: "Round I · Camouflage & Form",
      pairs: [
        {
          id: "p1",
          animal: "Arctic Fox",
          habitatLabel: "Arctic Tundra",
          adaptation: "Seasonal White-to-Brown Coat",
          detail: "Switches pigment twice each year to blend with winter snow and thawed summer lichen.",
          clue: "Think of a mammal whose fur acts as a moving backdrop across changing polar seasons.",
          why: "Seasonal molting cuts detection risk year-round while doubling winter insulation density."
        },
        {
          id: "p2",
          animal: "Panther Chameleon",
          habitatLabel: "Tropical Canopy",
          adaptation: "Zygodactyl Clamping Toes",
          detail: "Fused opposable digits grip narrow vines tightly while turret eyes scan separately.",
          clue: "Built specifically for steady pincer balance high above the rainforest floor.",
          why: "Opposable grip toes paired with a coiled prehensile tail anchor the animal safely on swaying branches."
        },
        {
          id: "p3",
          animal: "Mimic Octopus",
          habitatLabel: "Deep Ocean",
          adaptation: "Multi-Species Impersonation",
          detail: "Reshapes arms, skin papillae, and dark banding to resemble venomous neighbors.",
          clue: "The only known marine invertebrate to imitate several distinct dangerous species.",
          why: "Dynamic mimicry deters different predators depending on which threat enters the area."
        },
        {
          id: "p4",
          animal: "Red-Eyed Tree Frog",
          habitatLabel: "Tropical Canopy",
          adaptation: "Startle Flash Coloration",
          detail: "Hides vivid flanks behind leaf-green posture, then flashes bright eyes when startled.",
          clue: "Uses a sudden burst of color solely to freeze a predator for one vital heartbeat.",
          why: "Startle displays buy brief escape time for a leap onto slick foliage with capillary toe discs."
        }
      ]
    },
    {
      id: 1,
      label: "Round II · Extreme Climates",
      pairs: [
        {
          id: "c1",
          animal: "Fennec Fox",
          habitatLabel: "Arid Desert",
          adaptation: "Oversized Heat-Radiating Ears",
          detail: "Dense capillary networks close to thin ear skin vent body heat without losing water.",
          clue: "Look for a structural radiator that doubles as an underground listening dish.",
          why: "Large ear surface area cools blood passively in dry heat while amplifying faint insect rustling."
        },
        {
          id: "c2",
          animal: "Polar Bear",
          habitatLabel: "Arctic Tundra",
          adaptation: "Hollow Fur & Dark Skin",
          detail: "Clear insulating guard hairs channel warmth over a thick 11 cm blubber layer.",
          clue: "Pairs pale optical camouflage above with heat-absorbing black epidermis underneath.",
          why: "Air trapped inside hollow hairs forms a buoyant thermal blanket for both ice travel and swimming."
        },
        {
          id: "c3",
          animal: "Dromedary Camel",
          habitatLabel: "Arid Desert",
          adaptation: "Localized Dorsal Fat Reserve",
          detail: "Stores lipid energy in one hump so thin flanks shed daytime desert heat cleanly.",
          clue: "Avoids full-body fat insulation so metabolic warmth escapes across the sides.",
          why: "Concentrated energy storage paired with oval blood cells prevents overheating and dehydration."
        },
        {
          id: "c4",
          animal: "Sidewinder Viper",
          habitatLabel: "Arid Desert",
          adaptation: "Minimal-Contact Lifting Gait",
          detail: "Loops its trunk diagonally so only two narrow arcs touch hot sand at a time.",
          clue: "A movement pattern that leaves distinct J-shaped prints across steep dune ridges.",
          why: "Reducing ground contact time cuts heat transfer and stops sliding down shifting slopes."
        }
      ]
    },
    {
      id: 2,
      label: "Round III · Darkness & Altitude",
      pairs: [
        {
          id: "d1",
          animal: "Deep-Sea Anglerfish",
          habitatLabel: "Deep Ocean",
          adaptation: "Bioluminescent Dorsal Lure",
          detail: "Houses glowing bacteria inside a hinged rod to attract scarce prey in darkness.",
          clue: "Produces cold living light where sunlight can never penetrate.",
          why: "In pitch-black bathyal waters, a glowing lure draws meals directly within reach of curved jaws."
        },
        {
          id: "d2",
          animal: "Snowy Owl",
          habitatLabel: "Arctic Tundra",
          adaptation: "Serrated Silent Flight Feathers",
          detail: "Comb-like leading edges split rushing air into tiny whisper-quiet eddies.",
          clue: "Acoustic stealth lets this bird hunt prey moving invisibly beneath snow.",
          why: "Eliminating wing-beat noise protects the owl's own keen hearing and prevents prey warning."
        },
        {
          id: "d3",
          animal: "Snow Leopard",
          habitatLabel: "Alpine Peaks",
          adaptation: "Counter-Balance Tail & Snow Paws",
          detail: "Extra-long tail steers sharp leaps across cliffs while broad paws distribute weight.",
          clue: "Combines a built-in rudder with wide furred cushions over rocky ridges.",
          why: "High-altitude stalking demands quiet traction on loose scree and warmed air through wide nasal chambers."
        },
        {
          id: "d4",
          animal: "Mountain Goat",
          habitatLabel: "Alpine Peaks",
          adaptation: "Concave Rubbery Cloven Hooves",
          detail: "Hard outer rims hook narrow ledges while pliable inner pads grip smooth stone.",
          clue: "Engineered like natural climbing boots for vertical alpine cliffs.",
          why: "Spreading toes absorb downward shock and maximize friction where predators rarely follow."
        }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function getBookmarks() {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKMARKS);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBookmarks(list) {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(list));
    } catch {
      /* ignore storage errors */
    }
  }

  function getBestScore() {
    try {
      const val = Number(localStorage.getItem(STORAGE_BEST) || "0");
      return Number.isFinite(val) ? val : 0;
    } catch {
      return 0;
    }
  }

  function setBestScore(score) {
    try {
      if (score > getBestScore()) {
        localStorage.setItem(STORAGE_BEST, String(score));
      }
    } catch {
      /* ignore storage errors */
    }
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function renderSpecimenMedia(specimen) {
    if (specimen.image) {
      return `<img src="${specimen.image}" alt="${specimen.name} natural history plate illustration" loading="lazy" data-fallback-title="${specimen.name}" />`;
    }
    const biome = BIOMES[specimen.habitat];
    return makePlateSVG(specimen.svgType, biome.color, biome.tint, specimen.fig, specimen.scaleLabel || "Archival Scale");
  }

  /* Zero-broken-image fallback hook */
  function attachImageFallbacks() {
    document.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => {
        if (img.dataset.fallbackApplied === "true") return;
        img.dataset.fallbackApplied = "true";
        const label = img.dataset.fallbackTitle || img.alt || "Museum Plate";
        const box = document.createElement("div");
        box.className = "img-fallback";
        box.innerHTML = `<span>${label}</span>`;
        img.replaceWith(box);
      });
    });
  }

  /* Reading progress hairline */
  function initProgressBar() {
    const bar = document.querySelector(".progress-bar");
    if (!bar) return;
    const update = () => {
      const doc = document.documentElement;
      const scrollMax = doc.scrollHeight - window.innerHeight;
      const ratio = scrollMax > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollMax)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
  }

  /* Accessible Mobile Menu Drawer */
  function initMobileNav() {
    const toggle = document.querySelector(".mobile-toggle");
    const drawer = document.querySelector(".mobile-drawer");
    if (!toggle || !drawer) return;

    toggle.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Specimen Accession Detail Modal (shared on Home & Habitats)
     ------------------------------------------------------------------------ */
  let modalState = {
    openId: null,
    lastFocus: null
  };

  function ensureAccessionModal() {
    let backdrop = document.getElementById("specimen-modal");
    if (backdrop) return backdrop;

    backdrop = document.createElement("div");
    backdrop.id = "specimen-modal";
    backdrop.className = "modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "modal-specimen-title");
    backdrop.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-header">
          <div class="meta-line" id="modal-acc-line"></div>
          <button type="button" class="modal-close" id="modal-close-btn" aria-label="Close specimen sheet">Close</button>
        </div>
        <div class="modal-body">
          <div class="modal-plate">
            <div class="plate-stage" id="modal-plate-stage"></div>
            <div class="figure-caption">
              <span id="modal-fig-label"></span>
              <span id="modal-wing-label"></span>
            </div>
          </div>
          <div class="modal-info">
            <p class="kicker" id="modal-habitat-kicker"></p>
            <h2 id="modal-specimen-title"></h2>
            <p class="specimen-latin" id="modal-latin"></p>
            <p style="margin:0.85rem 0 0;color:var(--ink-secondary);font-size:0.95rem;" id="modal-mechanism"></p>
            <dl class="accession-dl">
              <div><dt>Adaptation Type</dt><dd id="modal-type"></dd></div>
              <div><dt>Key Trait</dt><dd id="modal-trait"></dd></div>
              <div><dt>Dimensions</dt><dd id="modal-dimensions"></dd></div>
              <div><dt>Average Mass</dt><dd id="modal-mass"></dd></div>
              <div><dt>Habitat Range</dt><dd id="modal-temp"></dd></div>
            </dl>
            <p class="field-note" id="modal-note"></p>
          </div>
        </div>
        <div class="modal-footer">
          <div style="display:flex;gap:0.6rem;">
            <button type="button" class="btn btn-secondary" id="modal-prev-btn">Previous</button>
            <button type="button" class="btn btn-secondary" id="modal-next-btn">Next Specimen</button>
          </div>
          <button type="button" class="btn btn-primary" id="modal-bookmark-btn">Save to Study Sheet</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeSpecimenModal();
    });
    backdrop.querySelector("#modal-close-btn").addEventListener("click", closeSpecimenModal);
    backdrop.querySelector("#modal-prev-btn").addEventListener("click", () => stepSpecimenModal(-1));
    backdrop.querySelector("#modal-next-btn").addEventListener("click", () => stepSpecimenModal(1));
    backdrop.querySelector("#modal-bookmark-btn").addEventListener("click", () => {
      if (!modalState.openId) return;
      toggleBookmark(modalState.openId);
      syncModalBookmarkButton(modalState.openId);
    });

    document.addEventListener("keydown", (e) => {
      if (!backdrop.classList.contains("is-open")) return;
      if (e.key === "Escape") closeSpecimenModal();
      if (e.key === "ArrowLeft") stepSpecimenModal(-1);
      if (e.key === "ArrowRight") stepSpecimenModal(1);
    });

    return backdrop;
  }

  function syncModalBookmarkButton(specimenId) {
    const btn = document.getElementById("modal-bookmark-btn");
    if (!btn) return;
    const saved = getBookmarks().includes(specimenId);
    btn.textContent = saved ? "Saved in Study Sheet" : "Save to Study Sheet";
    btn.classList.toggle("btn-secondary", saved);
    btn.classList.toggle("btn-primary", !saved);
  }

  function openSpecimenModal(specimenId) {
    const specimen = SPECIMENS.find((s) => s.id === specimenId);
    if (!specimen) return;
    const biome = BIOMES[specimen.habitat];
    const backdrop = ensureAccessionModal();

    if (!backdrop.classList.contains("is-open")) {
      modalState.lastFocus = document.activeElement;
    }
    modalState.openId = specimenId;

    backdrop.querySelector("#modal-acc-line").innerHTML = `<strong>${specimen.acc}</strong><span class="meta-sep">·</span><span>${biome.name}</span><span class="meta-sep">·</span><span>${specimen.type}</span>`;
    backdrop.querySelector("#modal-plate-stage").innerHTML = renderSpecimenMedia(specimen);
    backdrop.querySelector("#modal-fig-label").textContent = `${specimen.fig} — ${specimen.name}`;
    backdrop.querySelector("#modal-wing-label").textContent = biome.wing;
    backdrop.querySelector("#modal-habitat-kicker").textContent = biome.name;
    backdrop.querySelector("#modal-habitat-kicker").style.color = biome.color;
    backdrop.querySelector("#modal-specimen-title").textContent = specimen.name;
    backdrop.querySelector("#modal-latin").textContent = specimen.latin;
    backdrop.querySelector("#modal-mechanism").textContent = specimen.mechanism;
    backdrop.querySelector("#modal-type").textContent = specimen.type;
    backdrop.querySelector("#modal-trait").textContent = specimen.trait;
    backdrop.querySelector("#modal-dimensions").textContent = specimen.dimensions;
    backdrop.querySelector("#modal-mass").textContent = specimen.mass;
    backdrop.querySelector("#modal-temp").textContent = biome.tempLabel;
    backdrop.querySelector("#modal-note").innerHTML = `<strong>Field Observation:</strong> ${specimen.fieldNote}`;

    syncModalBookmarkButton(specimenId);
    attachImageFallbacks();

    backdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
    backdrop.querySelector("#modal-close-btn").focus();
  }

  function closeSpecimenModal() {
    const backdrop = document.getElementById("specimen-modal");
    if (!backdrop || !backdrop.classList.contains("is-open")) return;
    backdrop.classList.remove("is-open");
    document.body.style.overflow = "";
    modalState.openId = null;
    if (modalState.lastFocus && typeof modalState.lastFocus.focus === "function") {
      modalState.lastFocus.focus();
    }
  }

  function stepSpecimenModal(delta) {
    if (!modalState.openId) return;
    const idx = SPECIMENS.findIndex((s) => s.id === modalState.openId);
    if (idx < 0) return;
    const nextIdx = (idx + delta + SPECIMENS.length) % SPECIMENS.length;
    openSpecimenModal(SPECIMENS[nextIdx].id);
  }

  function toggleBookmark(specimenId) {
    const list = getBookmarks();
    const exists = list.includes(specimenId);
    const updated = exists ? list.filter((id) => id !== specimenId) : [...list, specimenId];
    saveBookmarks(updated);
    updateBookmarkUI();
  }

  function updateBookmarkUI() {
    const list = getBookmarks();
    const countEl = document.getElementById("study-count");
    if (countEl) countEl.textContent = String(list.length);

    document.querySelectorAll(".bookmark-btn[data-specimen-id]").forEach((btn) => {
      const saved = list.includes(btn.dataset.specimenId);
      btn.setAttribute("aria-pressed", String(saved));
      btn.textContent = saved ? "Saved" : "Save";
    });
  }

  /* ------------------------------------------------------------------------
     HOME PAGE INITIALIZATION
     ------------------------------------------------------------------------ */
  function initHomePage() {
    document.querySelectorAll("[data-open-specimen]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        openSpecimenModal(trigger.dataset.openSpecimen);
      });
    });
  }

  /* ------------------------------------------------------------------------
     HABITATS PAGE — Catalog Rendering, Smooth Habitat-Filter Fades, Comparator
     ------------------------------------------------------------------------ */
  function initHabitatsPage() {
    const grid = document.getElementById("specimen-grid");
    if (!grid) return;

    const tabs = Array.from(document.querySelectorAll(".filter-tab[data-habitat]"));
    const typeSelect = document.getElementById("type-filter");
    const searchInput = document.getElementById("specimen-search");
    const resultsText = document.getElementById("results-text");
    const studyBtn = document.getElementById("open-study-sheet");

    const params = new URLSearchParams(window.location.search);
    let activeHabitat = params.get("habitat") && BIOMES[params.get("habitat")] ? params.get("habitat") : "all";
    let activeType = "all";
    let searchTerm = "";
    let fadeTimer = null;

    /* Render all 12 specimen cards once, then transition via opacity/transform fades */
    grid.innerHTML = SPECIMENS.map((s) => {
      const biome = BIOMES[s.habitat];
      return `
        <article class="specimen-card" data-id="${s.id}" data-habitat="${s.habitat}" data-type="${s.type}" style="--card-accent:${biome.color}">
          <div class="plate-stage">${renderSpecimenMedia(s)}</div>
          <div class="specimen-card-body">
            <div class="meta-line">
              <span>${s.acc}</span>
              <span class="meta-sep">·</span>
              <span style="color:${biome.color};font-weight:600;">${biome.name}</span>
              <span class="meta-sep">·</span>
              <span>${s.type}</span>
            </div>
            <h3 class="specimen-card-title">${s.name}</h3>
            <p class="specimen-latin">${s.latin}</p>
            <p class="specimen-summary">${s.summary}</p>
          </div>
          <div class="specimen-card-footer">
            <button type="button" class="card-link-btn" data-open-specimen="${s.id}">Read Specimen Sheet</button>
            <button type="button" class="bookmark-btn" data-specimen-id="${s.id}" aria-pressed="false">Save</button>
          </div>
        </article>
      `;
    }).join("") + `
      <div class="empty-state" id="catalog-empty" hidden>
        <h3>No matching specimens found</h3>
        <p>Try clearing the search query or returning to all five museum habitats.</p>
        <button type="button" class="btn btn-secondary" id="reset-filters-btn">Show All Specimens</button>
      </div>
    `;

    attachImageFallbacks();
    updateBookmarkUI();

    const cards = Array.from(grid.querySelectorAll(".specimen-card"));
    const emptyEl = document.getElementById("catalog-empty");

    grid.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-specimen]");
      if (openBtn) {
        openSpecimenModal(openBtn.dataset.openSpecimen);
        return;
      }
      const saveBtn = e.target.closest(".bookmark-btn[data-specimen-id]");
      if (saveBtn) {
        toggleBookmark(saveBtn.dataset.specimenId);
      }
    });

    const resetBtn = document.getElementById("reset-filters-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeHabitat = "all";
        activeType = "all";
        searchTerm = "";
        if (typeSelect) typeSelect.value = "all";
        if (searchInput) searchInput.value = "";
        syncHabitatTabs();
        applyFiltersWithFade();
      });
    }

    function syncHabitatTabs() {
      tabs.forEach((tab) => {
        const isActive = tab.dataset.habitat === activeHabitat;
        tab.setAttribute("aria-pressed", String(isActive));
      });
    }

    function matchesFilters(card) {
      const spec = SPECIMENS.find((s) => s.id === card.dataset.id);
      if (!spec) return false;
      if (activeHabitat !== "all" && spec.habitat !== activeHabitat) return false;
      if (activeType !== "all" && spec.type !== activeType) return false;
      if (searchTerm) {
        const haystack = `${spec.name} ${spec.latin} ${spec.trait} ${spec.summary} ${BIOMES[spec.habitat].name}`.toLowerCase();
        if (!haystack.includes(searchTerm)) return false;
      }
      return true;
    }

    /* Habitat-filter fades: smooth fade-out -> layout update -> staggered fade-in */
    function applyFiltersWithFade(immediate) {
      if (fadeTimer) {
        clearTimeout(fadeTimer);
        fadeTimer = null;
      }

      const doUpdate = () => {
        let visibleCount = 0;
        const enteringCards = [];

        cards.forEach((card) => {
          const show = matchesFilters(card);
          card.classList.remove("is-fading-out");
          if (show) {
            visibleCount++;
            card.classList.remove("is-hidden");
            if (!immediate && !prefersReducedMotion()) {
              card.classList.add("is-entering");
              enteringCards.push(card);
            } else {
              card.classList.remove("is-entering");
            }
          } else {
            card.classList.add("is-hidden");
            card.classList.remove("is-entering");
          }
        });

        if (emptyEl) emptyEl.hidden = visibleCount > 0;
        if (resultsText) {
          const habitatLabel = activeHabitat === "all" ? "all five habitats" : BIOMES[activeHabitat].name;
          resultsText.innerHTML = `Showing <strong class="tabular">${visibleCount}</strong> of <strong class="tabular">${SPECIMENS.length}</strong> specimens in ${habitatLabel}`;
        }

        if (enteringCards.length > 0) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              enteringCards.forEach((card, index) => {
                setTimeout(() => {
                  card.classList.remove("is-entering");
                }, Math.min(index * 36, 220));
              });
            });
          });
        }
      };

      if (immediate || prefersReducedMotion()) {
        doUpdate();
        return;
      }

      const visibleCards = cards.filter((c) => !c.classList.contains("is-hidden"));
      visibleCards.forEach((card) => card.classList.add("is-fading-out"));
      fadeTimer = setTimeout(doUpdate, 190);
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        const next = tab.dataset.habitat;
        if (next === activeHabitat) return;
        activeHabitat = next;
        syncHabitatTabs();
        applyFiltersWithFade(false);
      });
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const dir = e.key === "ArrowRight" ? 1 : -1;
          const target = tabs[(idx + dir + tabs.length) % tabs.length];
          target.focus();
          target.click();
        }
      });
    });

    if (typeSelect) {
      typeSelect.addEventListener("change", () => {
        activeType = typeSelect.value;
        applyFiltersWithFade(false);
      });
    }

    if (searchInput) {
      let searchTimeout = null;
      searchInput.addEventListener("input", () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
          searchTerm = searchInput.value.trim().toLowerCase();
          applyFiltersWithFade(false);
        }, 120);
      });
    }

    if (studyBtn) {
      studyBtn.addEventListener("click", openStudySheetModal);
    }

    syncHabitatTabs();
    applyFiltersWithFade(true);

    const openParam = params.get("specimen");
    if (openParam) {
      openSpecimenModal(openParam);
    }

    initBiomeComparator();
  }

  /* Study Sheet Drawer / Modal */
  function openStudySheetModal() {
    let modal = document.getElementById("study-sheet-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "study-sheet-modal";
      modal.className = "modal-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-labelledby", "study-sheet-heading");
      modal.innerHTML = `
        <div class="modal-dialog" style="max-width:700px;">
          <div class="modal-header">
            <h2 id="study-sheet-heading" class="serif" style="margin:0;font-size:1.35rem;">Personal Study Sheet</h2>
            <button type="button" class="modal-close" id="study-close-btn">Close</button>
          </div>
          <div id="study-sheet-body" class="study-list"></div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" id="study-clear-btn">Clear Saved</button>
            <button type="button" class="btn btn-primary" id="study-print-btn">Print Sheet</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          modal.classList.remove("is-open");
          document.body.style.overflow = "";
        }
      });
      modal.querySelector("#study-close-btn").addEventListener("click", () => {
        modal.classList.remove("is-open");
        document.body.style.overflow = "";
      });
      modal.querySelector("#study-print-btn").addEventListener("click", () => window.print());
      modal.querySelector("#study-clear-btn").addEventListener("click", () => {
        saveBookmarks([]);
        updateBookmarkUI();
        renderStudySheetItems();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("is-open")) {
          modal.classList.remove("is-open");
          document.body.style.overflow = "";
        }
      });
    }
    renderStudySheetItems();
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    modal.querySelector("#study-close-btn").focus();
  }

  function renderStudySheetItems() {
    const body = document.getElementById("study-sheet-body");
    if (!body) return;
    const savedIds = getBookmarks();
    if (savedIds.length === 0) {
      body.innerHTML = `<p style="margin:1rem 0;color:var(--ink-secondary);text-align:center;">No specimens saved yet. Use the <strong>Save</strong> button on any specimen plate to compile your school study sheet.</p>`;
      return;
    }
    body.innerHTML = savedIds.map((id) => {
      const s = SPECIMENS.find((x) => x.id === id);
      if (!s) return "";
      const biome = BIOMES[s.habitat];
      return `
        <div class="study-item">
          <div>
            <div class="meta-line"><span>${s.acc}</span><span class="meta-sep">·</span><span>${biome.name}</span><span class="meta-sep">·</span><span>${s.type}</span></div>
            <h4>${s.name} <em style="font-weight:400;color:var(--ink-muted);font-size:0.9rem;">(${s.latin})</em></h4>
            <p>${s.trait}</p>
          </div>
          <button type="button" class="bookmark-btn" data-remove-bookmark="${s.id}">Remove</button>
        </div>
      `;
    }).join("");

    body.querySelectorAll("[data-remove-bookmark]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleBookmark(btn.dataset.removeBookmark);
        renderStudySheetItems();
      });
    });
  }

  /* Biome Climate Comparator */
  function initBiomeComparator() {
    const selA = document.getElementById("compare-a");
    const selB = document.getElementById("compare-b");
    const out = document.getElementById("compare-grid");
    if (!selA || !selB || !out) return;

    function renderColumn(key) {
      const b = BIOMES[key];
      return `
        <div class="compare-col">
          <h3 style="color:${b.color};">${b.name}</h3>
          <p class="compare-sub">${b.wing} · Lead specimen: ${b.featured}</p>
          <div class="metric-row">
            <div class="metric-head"><span>Typical Temperature</span><strong>${b.tempLabel}</strong></div>
            <div class="metric-track"><div class="metric-fill" style="background:${b.color};transform:scaleX(${b.tempPct / 100});"></div></div>
          </div>
          <div class="metric-row">
            <div class="metric-head"><span>Moisture Availability</span><strong>${b.moistureLabel}</strong></div>
            <div class="metric-track"><div class="metric-fill" style="background:${b.color};transform:scaleX(${b.moisturePct / 100});"></div></div>
          </div>
          <div class="metric-row">
            <div class="metric-head"><span>Solar Light Exposure</span><strong>${b.lightLabel}</strong></div>
            <div class="metric-track"><div class="metric-fill" style="background:${b.color};transform:scaleX(${b.lightPct / 100});"></div></div>
          </div>
          <div class="metric-row">
            <div class="metric-head"><span>Environmental Pressure</span><strong>${b.pressureLabel}</strong></div>
            <div class="metric-track"><div class="metric-fill" style="background:${b.color};transform:scaleX(${b.pressurePct / 100});"></div></div>
          </div>
        </div>
      `;
    }

    function update() {
      out.innerHTML = renderColumn(selA.value) + renderColumn(selB.value);
    }

    selA.addEventListener("change", update);
    selB.addEventListener("change", update);
    update();
  }

  /* ------------------------------------------------------------------------
     MATCH LAB PAGE — Interactive Pairing Gallery
     ------------------------------------------------------------------------ */
  function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function initMatchPage() {
    const animalsCol = document.getElementById("match-animals");
    const traitsCol = document.getElementById("match-traits");
    if (!animalsCol || !traitsCol) return;

    const roundTabs = Array.from(document.querySelectorAll(".filter-tab[data-round]"));
    const feedback = document.getElementById("match-feedback");
    const scoreEl = document.getElementById("match-score");
    const attemptsEl = document.getElementById("match-attempts");
    const streakEl = document.getElementById("match-streak");
    const bestEl = document.getElementById("match-best");
    const hintBtn = document.getElementById("match-hint-btn");
    const resetBtn = document.getElementById("match-reset-btn");
    const clueBox = document.getElementById("match-clue");
    const completeBox = document.getElementById("round-complete");
    const ledgerList = document.getElementById("ledger-list");

    let roundIndex = 0;
    let selectedAnimal = null;
    let selectedTrait = null;
    let matchedIds = new Set();
    let score = 0;
    let attempts = 0;
    let streak = 0;
    let shuffledTraits = [];

    function setFeedback(text, mode) {
      feedback.textContent = text;
      feedback.classList.remove("is-success", "is-error");
      if (mode === "success") feedback.classList.add("is-success");
      if (mode === "error") feedback.classList.add("is-error");
    }

    function updateStats() {
      scoreEl.textContent = String(score);
      attemptsEl.textContent = String(attempts);
      streakEl.textContent = String(streak);
      bestEl.textContent = String(getBestScore());
    }

    function renderRound() {
      const round = MATCH_ROUNDS[roundIndex];
      selectedAnimal = null;
      selectedTrait = null;
      matchedIds = new Set();
      shuffledTraits = shuffle(round.pairs);
      clueBox.hidden = true;
      completeBox.hidden = true;
      ledgerList.innerHTML = `<p style="margin:0;color:var(--ink-muted);font-size:0.9rem;grid-column:1 / -1;">Verified field notes appear here as you pair each animal specimen with its matching survival adaptation.</p>`;

      roundTabs.forEach((t, i) => t.setAttribute("aria-pressed", String(i === roundIndex)));
      drawCards();
      setFeedback(`Select one animal specimen on the left, then pair it with the matching adaptation on the right.`, "neutral");
      updateStats();
    }

    function drawCards() {
      const round = MATCH_ROUNDS[roundIndex];

      animalsCol.innerHTML = round.pairs.map((pair) => {
        const isMatched = matchedIds.has(pair.id);
        const isSelected = selectedAnimal === pair.id;
        return `
          <button type="button" class="match-card${isSelected ? " is-selected" : ""}${isMatched ? " is-matched" : ""}" data-animal-id="${pair.id}" ${isMatched ? "disabled" : ""} aria-pressed="${isSelected}">
            <div class="match-card-head">
              <strong>${pair.animal}</strong>
              <span class="match-tag">${isMatched ? "Matched" : pair.habitatLabel}</span>
            </div>
            <p>${isMatched ? pair.adaptation : "Choose this specimen and pair its adaptation."}</p>
          </button>
        `;
      }).join("");

      traitsCol.innerHTML = shuffledTraits.map((pair) => {
        const isMatched = matchedIds.has(pair.id);
        const isSelected = selectedTrait === pair.id;
        return `
          <button type="button" class="match-card${isSelected ? " is-selected" : ""}${isMatched ? " is-matched" : ""}" data-trait-id="${pair.id}" ${isMatched ? "disabled" : ""} aria-pressed="${isSelected}">
            <div class="match-card-head">
              <strong>${pair.adaptation}</strong>
              <span class="match-tag">${isMatched ? "Verified" : "Adaptation"}</span>
            </div>
            <p>${pair.detail}</p>
          </button>
        `;
      }).join("");
    }

    function appendLedger(pair) {
      if (matchedIds.size === 1) {
        ledgerList.innerHTML = "";
      }
      const item = document.createElement("article");
      item.className = "ledger-item";
      item.innerHTML = `
        <div class="meta-line"><span>${pair.habitatLabel}</span><span class="meta-sep">·</span><span>${pair.adaptation}</span></div>
        <h4>${pair.animal}</h4>
        <p>${pair.why}</p>
      `;
      ledgerList.appendChild(item);
    }

    function checkPair() {
      if (!selectedAnimal || !selectedTrait) return;
      const round = MATCH_ROUNDS[roundIndex];
      attempts++;

      if (selectedAnimal === selectedTrait) {
        const pair = round.pairs.find((p) => p.id === selectedAnimal);
        matchedIds.add(pair.id);
        streak++;
        score += 10 + (streak >= 2 ? 5 : 0);
        setBestScore(score);
        selectedAnimal = null;
        selectedTrait = null;
        clueBox.hidden = true;
        drawCards();
        appendLedger(pair);
        updateStats();
        setFeedback(`Match confirmed — ${pair.animal} pairs with ${pair.adaptation}. ${pair.why}`, "success");

        if (matchedIds.size === round.pairs.length) {
          completeBox.hidden = false;
          const nextRoundBtn = document.getElementById("next-round-btn");
          const heading = document.getElementById("complete-heading");
          const text = document.getElementById("complete-text");
          heading.textContent = `${round.label} complete`;
          text.textContent = `You matched all ${round.pairs.length} pairs. Cumulative session score: ${score} points across ${attempts} total attempts.`;
          if (nextRoundBtn) {
            nextRoundBtn.textContent = roundIndex < MATCH_ROUNDS.length - 1 ? "Continue to Next Round" : "Replay Round I";
          }
        }
      } else {
        streak = 0;
        updateStats();
        const aCard = animalsCol.querySelector(`[data-animal-id="${selectedAnimal}"]`);
        const tCard = traitsCol.querySelector(`[data-trait-id="${selectedTrait}"]`);
        if (aCard) aCard.classList.add("is-wrong");
        if (tCard) tCard.classList.add("is-wrong");
        setFeedback("Not quite a match — review the clue or inspect the habitat notes and try again.", "error");
        setTimeout(() => {
          selectedAnimal = null;
          selectedTrait = null;
          drawCards();
        }, 420);
      }
    }

    animalsCol.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-animal-id]");
      if (!btn || btn.disabled) return;
      selectedAnimal = selectedAnimal === btn.dataset.animalId ? null : btn.dataset.animalId;
      clueBox.hidden = true;
      drawCards();
      checkPair();
    });

    traitsCol.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-trait-id]");
      if (!btn || btn.disabled) return;
      selectedTrait = selectedTrait === btn.dataset.traitId ? null : btn.dataset.traitId;
      drawCards();
      checkPair();
    });

    roundTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        roundIndex = Number(tab.dataset.round);
        renderRound();
      });
    });

    if (hintBtn) {
      hintBtn.addEventListener("click", () => {
        const round = MATCH_ROUNDS[roundIndex];
        const target = selectedAnimal
          ? round.pairs.find((p) => p.id === selectedAnimal)
          : round.pairs.find((p) => !matchedIds.has(p.id));
        if (!target) return;
        clueBox.hidden = false;
        clueBox.innerHTML = `<strong>Curatorial Hint (${target.animal}):</strong> ${target.clue}`;
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        score = 0;
        attempts = 0;
        streak = 0;
        renderRound();
      });
    }

    const nextRoundBtn = document.getElementById("next-round-btn");
    if (nextRoundBtn) {
      nextRoundBtn.addEventListener("click", () => {
        roundIndex = roundIndex < MATCH_ROUNDS.length - 1 ? roundIndex + 1 : 0;
        renderRound();
      });
    }

    renderRound();
  }

  /* ------------------------------------------------------------------------
     ABOUT PAGE — Interactive SVG Floorplan & Glossary Accordions
     ------------------------------------------------------------------------ */
  function initAboutPage() {
    const wings = Array.from(document.querySelectorAll(".floorplan-wing[data-wing]"));
    const titleEl = document.getElementById("fp-title");
    const kickerEl = document.getElementById("fp-kicker");
    const descEl = document.getElementById("fp-desc");
    const linkEl = document.getElementById("fp-link");

    function selectWing(key) {
      const b = BIOMES[key];
      if (!b || !titleEl) return;
      wings.forEach((w) => {
        const active = w.dataset.wing === key;
        w.classList.toggle("is-active", active);
        w.setAttribute("aria-pressed", String(active));
      });
      kickerEl.textContent = b.wing;
      kickerEl.style.color = b.color;
      titleEl.textContent = b.name;
      descEl.textContent = `${b.summary} Featured plate: ${b.featured}. Climate range: ${b.tempLabel}.`;
      linkEl.href = `habitats.html?habitat=${b.id}`;
      linkEl.textContent = `Open ${b.name} Specimens`;
    }

    wings.forEach((w) => {
      w.addEventListener("click", () => selectWing(w.dataset.wing));
      w.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectWing(w.dataset.wing);
        }
      });
    });

    if (wings.length > 0) selectWing("arctic");

    document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const panel = document.getElementById(trigger.getAttribute("aria-controls"));
        if (!panel) return;
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", String(!expanded));
        panel.hidden = expanded;
        const indicator = trigger.querySelector(".accordion-indicator");
        if (indicator) indicator.textContent = expanded ? "+" : "−";
      });
    });
  }

  /* ------------------------------------------------------------------------
     Boot on DOM Ready
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initProgressBar();
    initMobileNav();
    attachImageFallbacks();

    const page = document.body.dataset.page;
    if (page === "home") initHomePage();
    if (page === "habitats") initHabitatsPage();
    if (page === "match") initMatchPage();
    if (page === "about") initAboutPage();
  });
})();
