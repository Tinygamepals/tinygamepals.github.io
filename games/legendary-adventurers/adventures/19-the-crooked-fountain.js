(function(root){'use strict';
const adventure={
  "id": 19,
  "version": 2,
  "title": "The Crooked Fountain",
  "subtitle": "Rescue a runaway toothbrush from a very silly fountain.",
  "icon": "🧩",
  "color": "#497c78",
  "rating": "Explorer",
  "guide": "Professor Pickles",
  "ending": "Pickles smiles. The toothbrush is perfectly clean. A tiny bubble lands on his nose and pops. “Next time, I’m bringing a spare.”",
  "scenes": [
   {
    "id": "rune-floor",
    "title": "The Crooked Fountain",
    "story": "Professor Pickles lands beside a fountain whose floor has fallen apart. “My toothbrush cannot swim!” Help him rebuild the path before his floating toothbrush drifts away.",
    // Connect the repaired path to the next story challenge rather than a generic success message.
    "after": "Pickles crosses the repaired floor just in time to see his toothbrush disappear into the fountain’s pump. Two gears are spinning beside it.",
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
    "title": "The Toothbrush Pump",
    "story": "Pickles spots his toothbrush spinning inside the fountain’s pump. Two gears control the release mechanism. “My toothbrush is not a propeller!”",
    "after": "The pump releases the toothbrush, but the fountain sneezes a giant bubble and sends it flying into a tangled water pipe system.",
    "hints": [
     "Count the teeth on both meshed gears and compare how many teeth meet each turn.",
     "Touching gears always turn in opposite directions. Try turning Gear A once with the preview and watch the reference dots."
    ],
    "puzzle": {
     // Explorer introduces opposite directions without a changing gear ratio.
     "type": "gear-train",
     "fixed": true,
     "gears": [
      { "id": "A", "label": "Gear A", "teeth": 6 },
      { "id": "B", "label": "Gear B", "teeth": 6 }
     ],
     "driverIndex": 0,
     "targetIndex": 1,
     "driverTurns": 2,
     "driverDirection": "clockwise",
     "prompt": "Count the teeth on A and B. Gear A turns clockwise two times. Predict how many turns B makes and its direction.",
     "countTeeth": true,
     "preview": true
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "rune-floor-followup-2",
    "title": "The Fountain That Sneezed",
    "story": "Three tanks feed the fountain. When their water arrives together, the fountain will stop sneezing and the toothbrush will float safely back to Pickles.",
    "after": "All three streams arrive together. The fountain stops sneezing, and the toothbrush sails into Pickles’ hand.",
    "puzzle": {
     "type": "water-sync",
     "fixed": true,
     "prompt": "Water travels one marked section every beat. Choose when to open each tank so that all three streams arrive together.",
     "pipes": [
      {
       "id": "A",
       "path": [
        [0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [2, 4], [3, 4]
       ]
      },
      {
       "id": "B",
       "path": [
        [3, 0], [3, 1], [3, 2], [3, 3], [3, 4]
       ]
      },
      {
       "id": "C",
       "path": [
        [5, 4], [4, 4], [3, 4]
       ]
      }
     ],
     "releaseRange": [1, 6],
     "activityHints": [
      "Count how many marked sections water travels through from each tank to the fountain.",
      "A longer pipe needs its tank opened earlier so the shorter pipes catch up at the same beat."
     ],
     "engineLabel": "Fountain",
     "engineIcon": "⛲"
    },
    "hints": [
     "Count how many marked sections water travels through from each tank to the fountain.",
     "A longer pipe needs its tank opened earlier so the shorter pipes catch up at the same beat."
    ],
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
