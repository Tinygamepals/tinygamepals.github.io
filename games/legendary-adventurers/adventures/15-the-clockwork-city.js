(function(root){'use strict';
const adventure={
  "id": 15,
  "title": "The Clockwork City",
  "subtitle": "Fix the festival, one clever cog at a time.",
  "icon": "⚙️",
  "color": "#657d85",
  "rating": "Expert 🔥",
  "guide": "Cogsworth the clockwork hedgehog",
  "ending": "The festival bell rings a happy tune. Cogsworth replaces the city’s hurry-up signs with “There is time to help a friend.”",
  "scenes": [
   {
    "id": "parts",
    "title": "The missing cog delivery",
    "story": "Cogsworth has a screwdriver for a hat and a picnic fork for a tail. Count the spare parts.",
    "puzzle": {
     "type": "number",
     "prompt": "There are 4 boxes with 6 cogs each, plus 3 extra cogs. How many altogether?",
     "answer": 27,
     "dynamicMath": {
      "kind": "mix",
      "noun": "cogs",
      "container": "boxes"
     }
    },
    "after": "The repair cart has every part it needs.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "15:0",
      "guide": "Cogsworth the clockwork hedgehog",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "chain",
      "namespace": "15:parts",
      "tier": "Expert",
      "guide": "Cogsworth the clockwork hedgehog"
     }
    }
   },
   {
    "id": "power",
    "title": "The stacked plates",
    "story": "Overlapping clockwork plates hide a small panel. Lift them in the right order without tugging anything underneath.",
    "puzzle": {
     "type": "rotation",
     "prompt": "Turn each tile to connect IN at the left of tile 1 to OUT at the right of tile 9. Paths must touch on both sides. Tap a tile to rotate it clockwise.",
     "ports": [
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
       2,
       3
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
       1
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
      2,
      1,
      3,
      2,
      1,
      3,
      1,
      2,
      1
     ],
     "answer": [
      1,
      0,
      0,
      2,
      1,
      2,
      0,
      0,
      1
     ]
    },
    "after": "With the stacked plates lifted clear, the clockwork panel underneath opens smoothly.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "15:1",
      "guide": "Cogsworth the clockwork hedgehog",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "layers",
      "args": [
       6,
       true,
       {
        "noun": "plates",
        "story": "Overlapping patterned plates hide a small clockwork panel. Lift them without tugging anything underneath."
       }
      ],
      "namespace": "15:power",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "15:power",
      "tier": "Expert",
      "guide": "Cogsworth the clockwork hedgehog"
     }
    },
    "stateVersion": 2
   },
   {
    "id": "lock",
    "title": "The workshop counterweight",
    "story": "The workshop door opens when its lever is balanced. Set the counterweight at the right distance from the pivot.",
    "puzzle": {
     "type": "choice",
     "fixed": true,
     "compactChoices": true,
     "prompt": "At which distance from the pivot will the lever balance?",
     "lever": {
      "left": {
       "kg": 6,
       "at": 2
      },
      "right": {
       "kg": 4,
       "min": 1,
       "max": 4
      }
     },
     "options": [
      "1 unit",
      "2 units",
      "3 units",
      "4 units"
     ],
     "choiceCards": [
      {
       "value": "1 unit",
       "label": "1 unit"
      },
      {
       "value": "2 units",
       "label": "2 units"
      },
      {
       "value": "3 units",
       "label": "3 units"
      },
      {
       "value": "4 units",
       "label": "4 units"
      }
     ],
     "answers": [
      "3 units"
     ],
     "activityHints": [
      "Compare weight × distance on each side of the pivot.",
      "The left side is 6 × 2. Find the distance where 4 kg gives the same number."
     ]
    },
    "after": "The counterweight settles and the workshop door slides open.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "keeper",
    "title": "The switch panel",
    "story": "Three switches, A, B and C, control the workshop lamps. Use the lamp clues to diagnose which switches are on.",
    "puzzle": {
     "type": "logic",
     "fixed": true,
     "prompt": "Set switches A, B and C to match the three fixed lamp clues.",
     "factClues": [
      "The Green lamp is on exactly when both A and B are on.",
      "The Amber lamp is on when B or C (or both) is on.",
      "The Red lamp is on exactly when C is on."
     ],
     "visualCardsAria": "Lamp clues: Green on, Amber on, Red off",
     "visualCards": [
      {
       "icon": "🟢",
       "label": "Green lamp",
       "value": "On"
      },
      {
       "icon": "🟠",
       "label": "Amber lamp",
       "value": "On"
      },
      {
       "icon": "🔴",
       "label": "Red lamp",
       "value": "Off"
      }
     ],
     "toggleGroupLabel": "Workshop switches",
     "toggleOptions": [
      {
       "id": "A",
       "label": "Switch A"
      },
      {
       "id": "B",
       "label": "Switch B"
      },
      {
       "id": "C",
       "label": "Switch C"
      }
     ],
     "answerSet": [
      "A",
      "B"
     ],
     "activityHints": [
      "Begin with the Red lamp: it tells you about switch C.",
      "Green on means A and B are both on. Check that Amber agrees."
     ]
    },
    "after": "The panel hums. You found the right switch settings.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "festival",
    "title": "A festival for every speed",
    "story": "Celebrate slowly enough for the smallest clockwork mouse to join.",
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Act or describe a slow, friendly robot.",
      "Make a gentle pretend bell sound or a silent bell gesture.",
      "Invent a way the smallest robot can join the festival."
     ]
    },
    "after": "Cogsworth starts the everyone-is-welcome festival.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "15:4",
      "guide": "Cogsworth the clockwork hedgehog",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "15:festival",
      "kind": "poses",
      "pool": [
       "robot",
       "robot-wave",
       "robot-freeze",
       "robot-button"
      ]
     },
     "variation": {
      "family": "variety",
      "kind": "balance",
      "pose": "airplane",
      "onlyPoses": true,
      "namespace": "15:festival",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "15:festival",
      "tier": "Expert",
      "guide": "Cogsworth the clockwork hedgehog"
     }
    }
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
