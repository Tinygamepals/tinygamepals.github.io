(function(root){'use strict';
const adventure={
  "id": 19,
  "title": "The Crooked Fountain",
  "subtitle": "Rescue a wizard’s runaway toothbrush.",
  "icon": "🧩",
  "color": "#497c78",
  "rating": "Explorer",
  "guide": "Professor Pickles",
  "ending": "The rune fountain flows again. Pickles retrieves his toothbrush and crowns your team Keepers of the Crooked Fountain.",
  "scenes": [
   {
    "id": "rune-floor",
    "title": "The Crooked Fountain",
    "story": "Professor Pickles lands beside a fountain whose floor has fallen apart. “My toothbrush cannot swim!” Help him rebuild the path before his floating toothbrush drifts away.",
    "after": "The first puzzle is solved. Your new clue leads to the fountain’s labels.",
    "puzzle": {
     "type": "tile-fit",
     "width": 3,
     "height": 2,
     "pieces": [
      {
       "id": "A",
       "shape": [
        [
         0,
         0
        ],
        [
         0,
         1
        ],
        [
         1,
         1
        ]
       ]
      },
      {
       "id": "B",
       "shape": [
        [
         0,
         0
        ],
        [
         1,
         0
        ]
       ]
      },
      {
       "id": "C",
       "shape": [
        [
         0,
         0
        ]
       ]
      }
     ],
     "prompt": "Choose a piece, then tap the floor squares it should cover. Fit all three pieces with no gaps or overlaps. You may turn pieces, but not flip them over."
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "rune-floor-followup-1",
    "title": "Five Magical Statues",
    "story": "Five statues block the fountain’s secret canal. Each stands on the wrong pedestal.\n\n“Even the clouds are getting their feet wet!” grumbles Pickles.",
    "after": "The statues lift their stone feet. A hidden canal opens beneath them, and something bristly splashes inside.",
    "puzzle": {
     "type": "small-assignment",
     "fixed": true,
     "activityVersion": 1,
     "layout": "slots",
     "pieces": [
      {
       "id": "moon",
       "label": "Moon",
       "icon": "🌙"
      },
      {
       "id": "sun",
       "label": "Sun",
       "icon": "☀️"
      },
      {
       "id": "leaf",
       "label": "Leaf",
       "icon": "🍃"
      },
      {
       "id": "star",
       "label": "Star",
       "icon": "⭐"
      },
      {
       "id": "cloud",
       "label": "Cloud",
       "icon": "☁️"
      }
     ],
     "spaces": [
      "1",
      "2",
      "3",
      "4",
      "5"
     ],
     "answer": [
      "sun",
      "moon",
      "star",
      "cloud",
      "leaf"
     ],
     "prompt": "Use all the clues to arrange the pieces.",
     "factClues": [
      "Star is in the middle.",
      "Cloud is exactly two positions to the right of Moon.",
      "Leaf is immediately to the right of Cloud.",
      "Sun is somewhere to the left of Moon."
     ],
     "activityHints": [
      "Start with a clue that fixes an exact place.",
      "Consider the pieces whose positions are linked.",
      "Check every clue against your complete arrangement."
     ],
     "spaceLayout": "row",
     "paletteHeading": "Statues",
     "paletteLabel": "Choose a statue",
     "spacesHeading": "Pedestals, left to right",
     "placementTarget": "a pedestal"
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "rune-floor-followup-2",
    "title": "The toothbrush canal",
    "story": "The rune fountain’s canal has swift water currents. Guide the floating toothbrush along the canal to Professor Pickles.",
    "after": "The rune fountain flows again. Pickles retrieves his toothbrush and crowns your team Keepers of the Crooked Fountain.",
    "puzzle": {
     "type": "maze",
     "fixed": true,
     "prompt": "Guide the toothbrush to Pickles. On an arrow tile, your next move must follow the current.",
     "width": 5,
     "height": 5,
     "start": [
      0,
      0
     ],
     "end": [
      4,
      4
     ],
     "walls": [
      [
       2,
       0
      ],
      [
       2,
       1
      ],
      [
       0,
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
      [
       3,
       4
      ]
     ],
     "currents": {
      "1,0": "down",
      "1,1": "up",
      "2,2": "right",
      "3,2": "down",
      "3,3": "right"
     },
     "actor": "🪥",
     "goalIcon": "🐉",
     "boardAria": "Canal map",
     "blockedMessage": "A canal wall or edge blocks that move. Try another direction.",
     "activityHints": [
      "Watch out for the two arrows near the top that loop back and forth—try heading down first.",
      "Cross through the lower open water to the middle, then follow the currents toward Pickles."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
