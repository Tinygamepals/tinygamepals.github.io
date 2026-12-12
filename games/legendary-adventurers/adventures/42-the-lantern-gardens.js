(function(root){'use strict';
const adventure={
  "id": 42,
  "title": "The Lantern Gardens",
  "subtitle": "Create four matching festival gardens.",
  "icon": "🏮",
  "color": "#477c9d",
  "rating": "Legendary 🔥🔥",
  "guide": "Detective Whiskers",
  "ending": "Every family plants a matching lantern garden. At dusk, the four gardens glow together like one enormous welcome sign.",
  "scenes": [
   {
    "id": "kingdom-split",
    "title": "The Lantern Garden Promise",
    "story": "Four families want matching gardens for the lantern festival. Each garden needs one lantern, and no square can be left out. Turn and flip the L shapes to make a fair plan.",
    "after": "The first puzzle is solved. Your new clue leads to the lantern welcome line.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "kingdom-split"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "42:0",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "42:kingdom-split",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "kingdom-split-followup-1",
    "title": "The lantern welcome line",
    "story": "Arrange four welcome signs after the matching gardens are ready.",
    "after": "That challenge is complete. One more clue is waiting.",
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Arrange Apple, Berry, Cherry, Date. Apple is before Berry, but is not first. Date is immediately after Cherry. Berry is last. Type or tap the order.",
     "answer": [
      "Cherry",
      "Date",
      "Apple",
      "Berry"
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Apple",
       "Berry",
       "Cherry",
       "Date"
      ],
      "rules": {
       "before": [
        "Apple",
        "Berry"
       ],
       "pair": [
        "Cherry",
        "Date"
       ],
       "notFirst": "Apple",
       "last": "Berry"
      }
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "42:1",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "42:kingdom-split-followup-1",
      "kind": "number-recall",
      "story": "The welcome lanterns flash a line of numbers. Remember their order to light the path for every guest.",
      "level": {
       "count": 8,
       "min": 10,
       "max": 99
      }
     },
     "variation": {
      "family": "reasoning",
      "kind": "lanterns",
      "namespace": "42:kingdom-split-followup-1",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "42:kingdom-split-followup-1",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "kingdom-split-followup-2",
    "title": "The festival’s number lantern",
    "story": "Use every number card to switch on the final lantern.",
    "after": "Every family plants a matching lantern garden. At dusk, the four gardens glow together like one enormous welcome sign.",
    "puzzle": {
     "type": "expression",
     "fixed": true,
     "prompt": "Use 2, 4, 6 once each to make 16. You may use +, −, ×, ÷ and brackets.",
     "operands": [
      2,
      4,
      6
     ],
     "target": 16,
     "solution": "(6-2)*4"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "42:2",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "best-offers",
      "namespace": "42:kingdom-split-followup-2",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
