(function(root){'use strict';
const adventure={
  "id": 33,
  "version": 2,
  "title": "The Airship That Wouldn't Land",
  "subtitle": "Untangle the signals before two airships run out of patience.",
  "icon": "🏯",
  "color": "#a0753c",
  "rating": "Legendary 🔥🔥",
  "guide": "Mango the monkey",
  "ending": "One airship carries six spare seatbelts. The other carries a mountain of pillows. A passenger dives into the pillows and declares, “Best airport EVER!”",
  "scenes": [
   {
    "id": "tower-network",
    "title": "The Mixed-Up Landing Signals",
    "story": "Two airships circle the city. Every time the captains try to land, the towers flash conflicting signals. One captain shouts, “My passengers have eaten all the emergency biscuits!” Mango must untangle the landing signals.",
    "after": "The towers finally agree, but the landing signal still has no power. Mango discovers disconnected cables leading to both airships’ signal lamps.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "tower-network"
    },
    "hints": [
     "Find three towers that are all linked to one another first.",
     "Once connected towers have different runes, see where you can reuse the smallest rune set."
    ],
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "tower-network-followup-1",
    "title": "The Tangled Signal Cables",
    "story": "The two airships need working signal lamps before they can land. Mango opens the cable box. “Who installed this? A spaghetti chef?”",
    "after": "Both lamps light up. A gust of wind knocks the landing platform’s support blocks into a heap. Mango finds the builder’s plans.",
    "puzzle": {
     "type": "rotation",
     "fixed": true,
     "width": 4,
     "height": 5,
     "blocked": [],
     "ports": [
      [
       1,
       2,
       3
      ],
      [
       1,
       3
      ],
      [
       1,
       2,
       3
      ],
      [
       3
      ],
      [
       0,
       1,
       2
      ],
      [
       1,
       3
      ],
      [
       0,
       1,
       3
      ],
      [
       1,
       3
      ],
      [
       0,
       2
      ],
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       1,
       2
      ],
      [
       0
      ],
      [
       0,
       2
      ],
      [
       0,
       1
      ],
      [
       0,
       2,
       3
      ],
      [
       1,
       3
      ],
      [
       0,
       1,
       3
      ],
      [
       1,
       3
      ],
      [
       0,
       3
      ]
     ],
     "initial": [
      1,
      2,
      1,
      2,
      3,
      1,
      1,
      3,
      2,
      2,
      2,
      1,
      2,
      3,
      3,
      3,
      2,
      2,
      1,
      3
     ],
     "answer": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "networks": [
      {
       "id": "tower-a",
       "entry": {
        "cell": 0,
        "dir": 3
       },
       "exit": {
        "cell": 7,
        "dir": 1
       },
       "entryLabel": "📡 Tower A",
       "exitLabel": "🛩️ Airship 1"
      },
      {
       "id": "tower-b",
       "entry": {
        "cell": 16,
        "dir": 3
       },
       "exit": {
        "cell": 11,
        "dir": 1
       },
       "entryLabel": "🗼 Tower B",
       "exitLabel": "🚁 Airship 2"
      }
     ],
     "prompt": "Rotate the cables to connect each tower to its own airship. Every opening must connect, and every tile must be used. Keep the two networks separate.",
     "checkLabel": "Check answer",
     "activityHints": [
      "Start with corners, edges, and the fixed input and output positions.",
      "Follow each network from its input to its destination. Check every opening."
     ],
     "networkMessages": {
      "mixed": "The two networks are connected to each other. Keep them separate.",
      "leak": "Some openings are unconnected. Match every open end.",
      "uncovered": "Every tile must belong to a connected network."
     },
     "networkHint": "Check that each input reaches its correct destination."
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 3
   },
   {
    "id": "airship-platform-supports",
    "title": "The Wobbly Landing Platform",
    "story": "The landing platform is leaning like a pancake sliding off a plate. Mango needs to rebuild its supports using the footprint, front view, side view and all seventeen spare cubes.",
    "after": "The platform stands straight again. The final landing sign keeps cycling through different stations, and the captains need to know which station it will show.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "airship-platform-supports"
    },
    "hints": [
     "An empty footprint square cannot hold any cubes. Start from columns or rows with forced tallest stacks.",
     "Use the total of 17 cubes together with both views to settle the smaller stacks."
    ],
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "tower-network-followup-2",
    "title": "The Spinning Landing Sign",
    "story": "The sign repeats the same sequence forever. Mango must predict its next signal so the captains can coordinate their landing.",
    "after": "Both airships land safely at Station B. Unfortunately, the terminal shuttle is about to stop running. Mango must reserve a route that gets the passengers to the terminal before it closes.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "airship-landing-sign"
    },
    "widgetCopy": {
     "cycleQuestion": "The sign moves forward 38 steps, backward 8 steps, then forward 6 steps. Which station is displayed?",
     "stationLabel": "Station "
    },
    "hints": [
     "Count the stations in one full cycle, keeping repeated stations at their exact positions.",
     "Combine the forward and backward moves first. Then find how many steps remain after complete loops."
    ],
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "airship-docking-schedule",
    "title": "The Last Docking Slot",
    "story": "The airship passengers must take a shuttle from Station B to the docking platform, then a second shuttle to the terminal. Mango arrives at Station B at 10:00 AM, needs at least five minutes to change shuttles, and must reach the terminal by 10:50 AM. Which two shuttles should Mango reserve?",
    "after": "The shuttles carry the passengers to the terminal just before it closes.",
    "puzzle": {
     "type": "timetable",
     "fixed": true,
     "readyAt": 600,
     "deadline": 650,
     "minTransfer": 5,
     "deadlineInclusive": true,
     "transferCheckFeedback": "Check ready time at Station B, minimum transfer minutes between shuttles, and the 10:50 AM terminal deadline together.",
     "prompt": "Mango arrives at Station B at 10:00 AM and needs at least 5 minutes to change shuttles. Choose one shuttle for each leg to reach the terminal by 10:50 AM.",
     "factClues": [
      "Ready to board at Station B: 10:00 AM.",
      "Minimum transfer time at the docking platform: 5 minutes.",
      "Must reach the terminal by 10:50 AM."
     ],
     "legs": [
      {
       "label": "Leg 1 · Station B → Platform",
       "columns": [
        { "key": "label", "label": "Shuttle" },
        { "key": "departure", "label": "Departs" },
        { "key": "arrival", "label": "Arrives" }
       ],
       "rows": [
        { "id": "A", "label": "Shuttle A", "departure": 598, "arrival": 613 },
        { "id": "B", "label": "Shuttle B", "departure": 604, "arrival": 619 },
        { "id": "C", "label": "Shuttle C", "departure": 610, "arrival": 628 }
       ]
      },
      {
       "label": "Leg 2 · Platform → Terminal",
       "columns": [
        { "key": "label", "label": "Shuttle" },
        { "key": "departure", "label": "Departs" },
        { "key": "arrival", "label": "Arrives" }
       ],
       "rows": [
        { "id": "D", "label": "Shuttle D", "departure": 622, "arrival": 642 },
        { "id": "E", "label": "Shuttle E", "departure": 624, "arrival": 649 },
        { "id": "F", "label": "Shuttle F", "departure": 634, "arrival": 654 }
       ]
      }
     ],
     "activityHints": [
      "Discard shuttles that depart before Mango arrives at 10:00 AM.",
      "Add five transfer minutes to the first shuttle’s arrival before picking the second shuttle."
     ]
    },
    "hints": [
     "Discard shuttles that depart before Mango arrives at 10:00 AM.",
     "Add five transfer minutes to the first shuttle’s arrival before picking the second shuttle."
    ],
    "generator": {
     "fixed": true
    }
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
