(function(root){'use strict';
const adventure={
  "id": 40,
  "title": "The Singing Window",
  "subtitle": "Repair a window that sings!",
  "icon": "🪟",
  "color": "#75609d",
  "rating": "Expert 🔥",
  "guide": "Oliver the ghost",
  "ending": "The window sings a warm welcome and opens onto a garden of musical flowers. Your team gets the first concert.",
  "scenes": [
   {
    "id": "rune-security",
    "title": "The Singing Window",
    "story": "A magical window has forgotten some of its runes. Each row and column needs every rune once. Restore the missing panes so the window can finish its welcome song.",
    "after": "The first puzzle is solved. Your new clue leads to the garden’s music cards.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "rune-security"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "40:0",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "40:rune-security",
      "tier": "Expert",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "rune-security-followup-1",
    "title": "The garden’s music cards",
    "story": "The window’s song needs its four music cards in order.",
    "after": "That challenge is complete. One more clue is waiting.",
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Arrange Bell, Drum, Flute, Harp. Bell is first. Flute is immediately after Drum. Harp cannot stand next to Bell. Type or tap the order.",
     "answer": [
      "Bell",
      "Drum",
      "Flute",
      "Harp"
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Bell",
       "Drum",
       "Flute",
       "Harp"
      ],
      "rules": {
       "first": "Bell",
       "pair": [
        "Drum",
        "Flute"
       ],
       "apart": [
        "Bell",
        "Harp"
       ]
      }
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "40:1",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "escape",
      "target": [
       "cipher"
      ],
      "namespace": "40:rune-security-followup-1",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "40:rune-security-followup-1",
      "tier": "Expert",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "rune-security-followup-2",
    "title": "The flower-bed rune seal",
    "story": "Complete the flower-bed number seal for the first concert.",
    "after": "The window sings a warm welcome and opens onto a garden of musical flowers. Your team gets the first concert.",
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
      "namespace": "40:2",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "tiles",
      "namespace": "40:rune-security-followup-2",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "40:rune-security-followup-2",
      "tier": "Expert",
      "guide": "Oliver the ghost"
     }
    }
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
