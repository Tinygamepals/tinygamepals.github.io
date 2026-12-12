(function(root){'use strict';
const adventure={
  "id": 31,
  "title": "The Snowflake Letter",
  "subtitle": "Decode a magical letter to winter.",
  "icon": "❄️",
  "color": "#497c78",
  "rating": "Legendary 🔥🔥",
  "guide": "Professor Pickles",
  "ending": "The snowflake address sparkles across the sky. Winter replies with a soft flurry and a promise to keep every doorstep clear.",
  "scenes": [
   {
    "id": "frost-fold",
    "title": "The Snowflake Letter",
    "story": "A frost sprite folds a sheet of magical paper and punches two holes. The unfolded pattern is the address on a letter to winter. Predict the whole pattern before opening the sheet.",
    "after": "The first puzzle is solved. Your new clue leads to the snow-mail trail.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "frost-fold"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "31:0",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "31:frost-fold",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "frost-fold-followup-1",
    "title": "The snow-mail trail",
    "story": "The unfolded letter points through a snowy maze. Find a clear path.",
    "after": "That challenge is complete. One more clue is waiting.",
    "puzzle": {
     "type": "maze",
     "prompt": "Guide the paw to the gem through the clear squares. Use direction buttons or arrow keys. Walls cannot be crossed.",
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
       1,
       1
      ],
      [
       2,
       1
      ],
      [
       3,
       1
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
       3
      ]
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "31:1",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "path",
      "namespace": "31:frost-fold-followup-1",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "31:frost-fold-followup-1",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "frost-fold-followup-2",
    "title": "The winter rune seal",
    "story": "Restore the balanced number seal that keeps the letter warm.",
    "after": "The snowflake address sparkles across the sky. Winter replies with a soft flurry and a promise to keep every doorstep clear.",
    "puzzle": {
     "type": "grid",
     "prompt": "Complete the nine-square rune seal. Use 1–9 once each. Every row, column and diagonal must total 15.",
     "answer": [
      8,
      1,
      6,
      3,
      5,
      7,
      4,
      9,
      2
     ],
     "givens": [
      8,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      2
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "31:2",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "view",
      "side": "back",
      "namespace": "31:frost-fold-followup-2",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "31:frost-fold-followup-2",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
