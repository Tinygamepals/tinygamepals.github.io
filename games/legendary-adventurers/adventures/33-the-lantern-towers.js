(function(root){'use strict';
const adventure={
  "id": 33,
  "version": 2,
  "title": "The Airship That Wouldn't Land",
  "subtitle": "Untangle the signals before two airships run out of patience.",
  "icon": "🏯",
  "color": "#a0753c",
  "rating": "Explorer",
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
      "width": 3,
      "height": 3,
      "blocked": [
        3,
        4,
        6,
        7
      ],
      "ports": [
        [
          1,
          3
        ],
        [
          1,
          3
        ],
        [
          2,
          3
        ],
        [],
        [],
        [
          0,
          2
        ],
        [],
        [],
        [
          0,
          1
        ]
      ],
      "initial": [
        1,
        0,
        1,
        0,
        0,
        1,
        0,
        0,
        1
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
        0
      ],
      "networks": [
        {
          "id": "landing-power",
          "entry": {
            "cell": 0,
            "dir": 3
          },
          "exit": {
            "cell": 8,
            "dir": 1
          },
          "entryLabel": "📡 Tower",
          "exitLabel": "💡 Signal lamps"
        }
      ],
      "prompt": "Rotate the cables to power both airships’ signal lamps through one connected cable. Connect every opening and use every pipe tile.",
      "checkLabel": "Check answer",
      "activityHints": [
        "Start with the input and output.",
        "Follow the cable from the tower to the lamps."
      ],
      "networkMessages": {
        "leak": "Some openings are unconnected. Match every open end.",
        "uncovered": "Every pipe tile must belong to the connected network."
      },
      "networkHint": "Check that the tower reaches the signal lamps."
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 5
   },
   {
    "id": "airship-platform-supports",
    "title": "The Wobbly Landing Platform",
    "story": "The landing platform is leaning like a pancake sliding off a plate. Mango needs to check the builder’s plan using a photo from above.",
    "after": "The platform stands straight again. The final landing sign keeps cycling through different stations, and the captains need to know which station it will show.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "airship-platform-supports"
    },
    "stateVersion": 3,
    "hints": [
     "Look at the builder’s plan from directly above.",
     "Mark every position that contains at least one cube."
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
     "cycleQuestion": "The sign moves forward 7 steps. Which station is displayed?",
     "stationLabel": "Station "
    },
    "hints": [
     "Count the three stations in one full cycle.",
     "Start at A and follow seven moves around the loop."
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
