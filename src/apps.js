// Auto-generated from website/data/apps.json via build_assets.py
export const APPS = [
  {
    "slug": "gamehub",
    "name": "GameHub",
    "category": "Games",
    "status": "Pre-Launch",
    "progress": 95,
    "version": "1.0.8",
    "platforms": [
      "Android",
      "iOS"
    ],
    "featured": true,
    "accent": "#6366F1",
    "accent2": "#F59E0B",
    "tagline": "20+ classic puzzle, word, card, and arcade games in one clean hub.",
    "summary": "Daily challenges, global leaderboards, cloud saves, and 21 handcrafted mini-games built into a single fast mobile experience.",
    "overview": "GameHub brings together word puzzles, classic board and card games, and bite-sized arcade hits in one cohesive app. Jump straight in as a guest or sign in to sync daily challenge streaks, cloud saves, coin balances, and achievements across Android and iOS.",
    "screenshots": [
      {
        "src": "/assets/gamehub/01_dashboard.webp",
        "alt": "GameHub dashboard featuring Daily challenges, ad-free timer, and continue playing carousel",
        "caption": "Home Dashboard & Daily Challenges"
      },
      {
        "src": "/assets/gamehub/02_games_grid.webp",
        "alt": "GameHub full game library showing arcade, card, word, and puzzle titles",
        "caption": "21 Playable Games Library"
      },
      {
        "src": "/assets/gamehub/03_skyward.webp",
        "alt": "Skyward daily trivia rocket challenge screen inside GameHub",
        "caption": "Skyward Daily Challenge"
      },
      {
        "src": "/assets/gamehub/04_gummy_pack.webp",
        "alt": "Gummy Pack color matching tile puzzle level inside GameHub",
        "caption": "Gummy Pack Puzzle"
      }
    ],
    "gameGroups": [
      {
        "title": "Word & Trivia",
        "items": [
          "Skyward",
          "Word Search",
          "WordGrid",
          "Associations",
          "Hangman",
          "Letter Merger"
        ]
      },
      {
        "title": "Puzzles & Strategy",
        "items": [
          "Sudoku",
          "Gummy Pack",
          "Plumb Perfect",
          "Mow Master",
          "Lily Pond",
          "Snail Trail",
          "Kingdoms: Last Stand"
        ]
      },
      {
        "title": "Cards & Arcade",
        "items": [
          "Solitaire",
          "+4",
          "Brick Break",
          "Piano Rush",
          "Silverball Pinball",
          "Sky Temple",
          "Flap Bat",
          "Slime Bucket"
        ]
      }
    ],
    "features": [
      {
        "title": "Daily Challenges & Trophies",
        "description": "Fresh daily rounds across Word Search, Sudoku, WordGrid, and Skyward with automated leaderboard podium rewards."
      },
      {
        "title": "Cross-Device Cloud Sync",
        "description": "Sign in with Google, Apple, or email to preserve your streaks, saves, coins, and unlocked badges across devices."
      },
      {
        "title": "Fair Ad-Free Flexibility",
        "description": "Optional rewarded ad-free play blocks alongside one-tap coin packs for hints, revives, and cosmetics."
      }
    ],
    "milestones": [
      {
        "label": "21 playable games & overhaul UI complete",
        "done": true
      },
      {
        "label": "Supabase cloud saves, wallets & daily leaderboards",
        "done": true
      },
      {
        "label": "StoreKit 2 & Google Play Billing verification",
        "done": true
      },
      {
        "label": "Closed testing (Alpha) live & final TestFlight pass",
        "done": false
      },
      {
        "label": "Public Google Play & App Store launch",
        "done": false
      }
    ],
    "links": {
      "privacy": "/privacy",
      "deleteAccount": "/delete-account",
      "support": "mailto:bakingsodastudios@gmail.com?subject=GameHub%20Support"
    }
  },
  {
    "slug": "hatchy",
    "name": "Hatchy",
    "category": "Utilities",
    "status": "Beta Testing",
    "progress": 90,
    "version": "1.0.1",
    "platforms": [
      "Android",
      "iOS"
    ],
    "featured": false,
    "accent": "#F59E0B",
    "accent2": "#FB923C",
    "tagline": "Incubation and hatching companion for backyard breeders and homesteaders.",
    "summary": "Track incubation days, temperature and humidity targets, turning schedules, and hatch logs per clutch.",
    "overview": "Hatchy keeps every incubator batch organized from set day to lockdown and hatch. Monitor target species schedules, log candling notes, catch temperature or humidity drift early, and track hatch rates over time.",
    "features": [
      {
        "title": "Batch & Clutch Timers",
        "description": "Automatic lockdown countdowns, turning reminders, and expected hatch dates tailored by poultry species."
      },
      {
        "title": "Environment Checklists",
        "description": "Record daily temperature, humidity percentages, and candling fertility checks in one structured log."
      }
    ],
    "milestones": [
      {
        "label": "Core batch tracker & species presets",
        "done": true
      },
      {
        "label": "Reminders & candling history",
        "done": true
      },
      {
        "label": "iOS & Android beta verification",
        "done": false
      }
    ],
    "links": {
      "privacy": "/privacy",
      "support": "mailto:bakingsodastudios@gmail.com?subject=Hatchy%20Support"
    }
  },
  {
    "slug": "carflip",
    "name": "CarFlip",
    "category": "Utilities",
    "status": "Closed Testing",
    "progress": 88,
    "version": "1.0.9",
    "platforms": [
      "Android"
    ],
    "featured": false,
    "accent": "#EF4444",
    "accent2": "#F97316",
    "tagline": "Vehicle flip, repair cost, and profit margin ledger.",
    "summary": "Track purchase prices, parts, workshop expenses, and real net profit across every vehicle project.",
    "overview": "CarFlip replaces messy spreadsheets for mechanics and car flippers. Keep itemized parts receipts, registration and transport fees, repair logs, and sale outcomes organized per VIN or project so you always know your true margin.",
    "features": [
      {
        "title": "Project Cost Breakdown",
        "description": "Itemize purchase price, parts, consumables, and fees against expected resale targets."
      },
      {
        "title": "Portfolio Margin Summary",
        "description": "See active builds, days held, capital tied up, and realized return across completed sales."
      }
    ],
    "milestones": [
      {
        "label": "Vehicle ledger, receipts & profit metrics",
        "done": true
      },
      {
        "label": "Closed testing track rollout",
        "done": true
      },
      {
        "label": "Public Play Store release",
        "done": false
      }
    ],
    "links": {
      "privacy": "/privacy",
      "support": "mailto:bakingsodastudios@gmail.com?subject=CarFlip%20Support"
    }
  },
  {
    "slug": "chargespec",
    "name": "ChargeSpec",
    "category": "Utilities",
    "status": "In Testing",
    "progress": 80,
    "version": "1.0.0",
    "platforms": [
      "Android",
      "iOS"
    ],
    "featured": false,
    "accent": "#06B6D4",
    "accent2": "#38BDF8",
    "tagline": "Charging telemetry and USB-PD cable/adapter diagnostic instrument.",
    "summary": "Measure real charging wattage, current stability, battery temperature, and adapter performance in real time.",
    "overview": "ChargeSpec turns your phone into a clear charging bench monitor. Spot underperforming bricks, high-resistance cables, and thermal throttling with live wattage graphs and session comparisons.",
    "features": [
      {
        "title": "Live Voltage, Current & Wattage",
        "description": "Track real-time intake curves and peak sustained wattage across adapters and cables."
      },
      {
        "title": "Session Benchmarks",
        "description": "Compare chargers side-by-side to identify weak USB cables and thermally throttled ports."
      }
    ],
    "milestones": [
      {
        "label": "Real-time telemetry engine & session graphs",
        "done": true
      },
      {
        "label": "Adapter comparison benchmarks",
        "done": true
      },
      {
        "label": "Store readiness & device testing",
        "done": false
      }
    ],
    "links": {
      "privacy": "/privacy",
      "support": "mailto:bakingsodastudios@gmail.com?subject=ChargeSpec%20Support"
    }
  },
  {
    "slug": "adetoolbox",
    "name": "ADE Toolbox",
    "category": "Utilities",
    "status": "In Testing",
    "progress": 75,
    "version": "1.0.0",
    "platforms": [
      "Android"
    ],
    "featured": false,
    "accent": "#EAB308",
    "accent2": "#0EA5E9",
    "tagline": "Practical compliance and PDF reporting tools for the electrical trade.",
    "summary": "Streamlined smoke alarm compliance checks, job site checklists, and clean client-ready PDF exports.",
    "overview": "Built around real Australian electrical trade workflows, ADE Toolbox helps sparkies capture smoke alarm serials, compliance checks, and site photos on the job, generating tidy PDF documentation on the spot.",
    "features": [
      {
        "title": "Smoke Alarm Compliance Logs",
        "description": "Record unit locations, expiry dates, interconnection status, and circuit details quickly."
      },
      {
        "title": "Instant PDF Reports",
        "description": "Export formatted inspection sheets straight from your phone without retyping paperwork after hours."
      }
    ],
    "milestones": [
      {
        "label": "Compliance checklist workflow",
        "done": true
      },
      {
        "label": "Automated PDF report generation",
        "done": true
      },
      {
        "label": "Field testing & Play Store release prep",
        "done": false
      }
    ],
    "links": {
      "privacy": "/privacy",
      "support": "mailto:bakingsodastudios@gmail.com?subject=ADE%20Toolbox%20Support"
    }
  },
  {
    "slug": "magical-water-sort",
    "name": "Magical Water Sort",
    "category": "Games",
    "status": "In Testing",
    "progress": 70,
    "version": "1.0.0",
    "platforms": [
      "Android"
    ],
    "featured": false,
    "accent": "#8B5CF6",
    "accent2": "#2DD4BF",
    "tagline": "Tactile color-sorting liquid puzzle with smooth pours and escalating levels.",
    "summary": "Sort vibrant potions into matching vials using smart planning, undo moves, and extra tubes.",
    "overview": "Magical Water Sort refines the classic liquid-pouring puzzle with crisp animations, balanced level curves, and snappy feedback designed for short breaks or long puzzle sessions.",
    "features": [
      {
        "title": "Balanced Progressive Levels",
        "description": "Hundreds of solvable layouts scaling gently from quick warmups to tricky multi-color puzzles."
      },
      {
        "title": "Responsive Touch Controls",
        "description": "Fluid glass shaders, clear color contrast, and instant undo/restart flow."
      }
    ],
    "milestones": [
      {
        "label": "Core sorting engine & level progression",
        "done": true
      },
      {
        "label": "Fluid animations & sound polish",
        "done": true
      },
      {
        "label": "Closed testing rollout",
        "done": false
      }
    ],
    "links": {
      "privacy": "/privacy",
      "support": "mailto:bakingsodastudios@gmail.com?subject=Magical%20Water%20Sort%20Support"
    }
  },
  {
    "slug": "managemyproperty",
    "name": "ManageMyProperty",
    "category": "Utilities",
    "status": "In Development",
    "progress": 65,
    "version": "0.1.0",
    "platforms": [
      "Android"
    ],
    "featured": false,
    "accent": "#10B981",
    "accent2": "#14B8A6",
    "tagline": "Local-first rental property, lease, and maintenance expense tracker.",
    "summary": "Organize properties, rent schedules, maintenance receipts, and annual expenses privately on your device.",
    "overview": "ManageMyProperty gives independent landlords a private, local-first workspace to track rental properties, lease dates, maintenance tasks, and expense categories without mandatory cloud subscriptions.",
    "features": [
      {
        "title": "Local-First Privacy",
        "description": "Property records, tenant schedules, and expense logs stay under your control on your device."
      },
      {
        "title": "Maintenance & Tax Summaries",
        "description": "Keep repairs, rates, insurance, and rental income categorized year-round."
      }
    ],
    "milestones": [
      {
        "label": "Property & lease ledger foundation",
        "done": true
      },
      {
        "label": "Expense categorization & reminders",
        "done": false
      },
      {
        "label": "Closed beta testing",
        "done": false
      }
    ],
    "links": {
      "privacy": "/privacy",
      "support": "mailto:bakingsodastudios@gmail.com?subject=ManageMyProperty%20Support"
    }
  }
];

export function findAppBySlug(slug) {
  return APPS.find((app) => app.slug === slug) || null;
}
