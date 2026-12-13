(function(root){'use strict';
const adventure={
  "id": 18,
  "title": "The Starlight Observatory",
  "subtitle": "Send a signal to a lost star.",
  "icon": "🔭",
  "color": "#4a5295",
  "rating": "Legendary 🔥🔥",
  "guide": "Nova the astronomer fox",
  "ending": "The complete constellation looks like a fox wearing enormous pajamas. Nova adjusts her telescope. “Those are my pajamas!” She asks the sky to keep that part quiet.",
  "scenes": [
   {
    "id": "square",
    "title": "The constellation triangle",
    "story": "Nova’s telescope points at a broken triangular star constellation. Repair the constellation to send light across the sky.",
    "puzzle": {
     "type": "small-assignment",
     "fixed": true,
     "layout": "slots",
     "spaceLayout": "triangle",
     "activityVersion": "magic-triangle-v1|18:square",
     "paletteHeading": "Star numbers",
     "paletteLabel": "Choose a star number",
     "placementTarget": "a circle on the triangle",
     "spacesHeading": "Constellation circles",
     "prompt": "Put each number 1–6 once on the triangle so each of the three sides adds up to 10.",
     "pieces": [
      {
       "id": "1",
       "label": "1",
       "value": 1
      },
      {
       "id": "2",
       "label": "2",
       "value": 2
      },
      {
       "id": "3",
       "label": "3",
       "value": 3
      },
      {
       "id": "4",
       "label": "4",
       "value": 4
      },
      {
       "id": "5",
       "label": "5",
       "value": 5
      },
      {
       "id": "6",
       "label": "6",
       "value": 6
      }
     ],
     "spaces": [
      "Top",
      "Top-left",
      "Bottom-left",
      "Bottom",
      "Bottom-right",
      "Top-right"
     ],
     "answer": [
      "1",
      "4",
      "5",
      "2",
      "3",
      "6"
     ],
     "constraint": {
      "kind": "line-sums",
      "target": 10,
      "lines": [
       [
        0,
        1,
        2
       ],
       [
        2,
        3,
        4
       ],
       [
        4,
        5,
        0
       ]
      ],
      "lineLabels": [
       "Left side",
       "Bottom side",
       "Right side"
      ]
     },
     "activityHints": [
      "Corner numbers are counted twice when adding all three side totals.",
      "The six numbers add up to 21, while three sides of 10 total 30—so the three corners must add up to 9."
     ]
    },
    "after": "The triangular constellation shines evenly and sends its beam into space.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "circuit",
    "title": "The rotated sky chart",
    "story": "Nova’s sky card maps five stars around the lost comet. Align the telescope chart to the rotated night sky.",
    "puzzle": {
     "type": "choice",
     "fixed": true,
     "prompt": "Nova rotates this 3×3 sky card 90° clockwise. Which star pattern appears?",
     "starGrid": {
      "size": 3,
      "stars": [
       [
        0,
        0
       ],
       [
        1,
        0
       ],
       [
        1,
        1
       ],
       [
        2,
        1
       ],
       [
        0,
        2
       ]
      ],
      "caption": "Original sky card (rotate 90° clockwise ↻)",
      "ariaLabel": "Original 3 by 3 sky card with stars at row 1 column 1, row 1 column 2, row 2 column 2, row 2 column 3, row 3 column 1"
     },
     "options": [
      "Chart A",
      "Chart B",
      "Chart C",
      "Chart D"
     ],
     "answers": [
      "Chart B"
     ],
     "choiceCards": [
      {
       "value": "Chart A",
       "label": "Chart A",
       "stars": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         1,
         1
        ],
        [
         2,
         1
        ],
        [
         0,
         2
        ]
       ],
       "ariaLabel": "Chart A: 3 by 3 sky card with stars at row 1 column 1, row 1 column 2, row 2 column 2, row 2 column 3, row 3 column 1"
      },
      {
       "value": "Chart B",
       "label": "Chart B",
       "stars": [
        [
         2,
         0
        ],
        [
         2,
         1
        ],
        [
         1,
         1
        ],
        [
         1,
         2
        ],
        [
         0,
         0
        ]
       ],
       "ariaLabel": "Chart B: 3 by 3 sky card with stars at row 1 column 1, row 1 column 3, row 2 column 2, row 2 column 3, row 3 column 2"
      },
      {
       "value": "Chart C",
       "label": "Chart C",
       "stars": [
        [
         0,
         2
        ],
        [
         0,
         1
        ],
        [
         1,
         1
        ],
        [
         1,
         0
        ],
        [
         2,
         2
        ]
       ],
       "ariaLabel": "Chart C: 3 by 3 sky card with stars at row 1 column 2, row 2 column 1, row 2 column 2, row 3 column 1, row 3 column 3"
      },
      {
       "value": "Chart D",
       "label": "Chart D",
       "stars": [
        [
         2,
         2
        ],
        [
         1,
         2
        ],
        [
         1,
         1
        ],
        [
         0,
         1
        ],
        [
         2,
         0
        ]
       ],
       "ariaLabel": "Chart D: 3 by 3 sky card with stars at row 1 column 3, row 2 column 1, row 2 column 2, row 3 column 2, row 3 column 3"
      }
     ],
     "activityHints": [
      "Follow the top row first: a 90° clockwise turn turns the top row into the right column.",
      "The bottom-left star moves to the top-left corner, and the top-left star moves to the top-right corner."
     ]
    },
    "after": "The telescope chart aligns cleanly with the rotated night sky.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "code",
    "title": "The Three Attempts",
    "story": "Nova finds three earlier attempts on the chart-room lock. The machine only counts digits in the correct position.\n\n“Helpful,” she says. “Though it could try being a little more specific!”",
    "puzzle": {
     "type": "code",
     "fixed": true,
     "matchMode": "position-only",
     "prompt": "Find the three-digit password. The digits are all different. Each attempt counts only digits in the correct position, without saying which ones. Other digits may still belong in the password.",
     "answer": "583",
     "clues": [
      {
       "guess": "013",
       "exact": 1
      },
      {
       "guess": "283",
       "exact": 2
      },
      {
       "guess": "510",
       "exact": 1
      }
     ],
     "activityHints": [
      "Try one possible password against all three attempts. Count matching positions only.",
      "Compare the two attempts that end in the same digit. Think about what must change between them.",
      "A possible password must give the stated count for every attempt, not just one."
     ]
    },
    "after": "The chart room opens. Nova unrolls the lost star’s constellation chart. It is almost as long as her telescope.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "fraction",
    "title": "The tiny-light lens",
    "story": "This optional expert lens puzzle uses fractions. Hints and the repair spell are always available.",
    "puzzle": {
     "type": "expression",
     "prompt": "Use 3, 3, 8, 8 once each to make 24. Fractions are allowed.",
     "operands": [
      3,
      3,
      8,
      8
     ],
     "target": 24,
     "solution": "8/(3-8/3)"
    },
    "after": "The lens makes one tiny light bright enough to guide a star.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "18:3",
      "guide": "Nova the astronomer fox",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "fraction",
      "namespace": "18:fraction",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "18:fraction",
      "tier": "Legendary",
      "guide": "Nova the astronomer fox"
     }
    }
   },
   {
    "id": "signal",
    "title": "The Flashing Stars",
    "story": "Yellow, Blue and Purple are guiding the lost star home. Their lights follow different patterns.\n\nWhen all three shine together, the lost star will recognize its constellation.",
    "puzzle": {
     "type": "periodic-sync",
     "fixed": true,
     "prompt": "At which beat will all three stars flash together for the first time? Use Next beat to observe, then enter your prediction and check your answer.",
     "answerLabel": "First shared beat",
     "afterBeat": 0,
     "signals": [
      {
       "id": "yellow",
       "label": "Yellow",
       "icon": "★",
       "color": "#b18819",
       "first": 1,
       "interval": 3
      },
      {
       "id": "blue",
       "label": "Blue",
       "icon": "★",
       "color": "#397cad",
       "first": 2,
       "interval": 4
      },
      {
       "id": "purple",
       "label": "Purple",
       "icon": "★",
       "color": "#8a59ae",
       "first": 2,
       "interval": 5
      }
     ],
     "activityHints": [
      "Begin with each star’s first flash, then use its interval to find later flashes.",
      "Look for a beat shared by all three patterns, not just two.",
      "Remember that Blue and Purple start later than Yellow."
     ]
    },
    "after": "All three stars shine together. The lost star spots its home and slips back into the constellation.",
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
