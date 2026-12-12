(function(root){'use strict';
const adventure={
  "id": 34,
  "title": "The Stone Bridge",
  "subtitle": "Build a bridge from matching stones.",
  "icon": "🪨",
  "color": "#477c9d",
  "rating": "Legendary 🔥🔥",
  "guide": "Detective Whiskers",
  "ending": "The bridge reaches the far bank. The sea creatures cross in a grateful procession, with the smallest crab carrying the biggest flag.",
  "scenes": [
   {
    "id": "stone-bridge",
    "title": "The Bridge of Matching Stones",
    "story": "Coral finds a river with numbered bridge stones on its bank. Build the longest matching crossing from 1 to 4 so as many stones as possible have a job.",
    "after": "The first puzzle is solved. Your new clue leads to the riverbank trail.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "stone-bridge"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "34:0",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "34:stone-bridge",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "stone-bridge-followup-1",
    "title": "The stone supply route",
    "story": "Build a route across the bridge plans using all of the remaining stone supplies.",
    "after": "That challenge is complete. One more clue is waiting.",
    "puzzle": {
     "type": "score-path",
     "fixed": true,
     "width": 4,
     "height": 4,
     "budget": 12,
     "grid": [
      {
       "kind": "stone",
       "value": 0
      },
      {
       "kind": "stone",
       "value": 2
      },
      {
       "kind": "stone",
       "value": 4
      },
      {
       "kind": "stone",
       "value": 1
      },
      {
       "kind": "stone",
       "value": 3
      },
      {
       "kind": "stone",
       "value": 5
      },
      {
       "kind": "stone",
       "value": 1
      },
      {
       "kind": "stone",
       "value": 4
      },
      {
       "kind": "stone",
       "value": 1
      },
      {
       "kind": "stone",
       "value": 2
      },
      {
       "kind": "stone",
       "value": 6
      },
      {
       "kind": "stone",
       "value": 2
      },
      {
       "kind": "stone",
       "value": 4
      },
      {
       "kind": "stone",
       "value": 3
      },
      {
       "kind": "stone",
       "value": 1
      },
      {
       "kind": "stone",
       "value": 0
      }
     ],
     "prompt": "Move only right or down from the upper-left Start to the lower-right Finish. Entering a tile spends that many stone units. You carry exactly 12 stone units and must spend exactly 12 by the Finish."
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "stone-bridge-followup-2",
    "title": "The bridge-builder’s markers",
    "story": "Overlapping construction markers cover the last gap in the bridge. Lift the top marker first to uncover the keystone below.",
    "after": "The bridge reaches the far bank. The sea creatures cross in a grateful procession, with the smallest crab carrying the biggest flag.",
    "puzzle": {
     "type": "expression",
     "fixed": true,
     "prompt": "Use 1, 2, 3 once each to make 7. You may use +, −, ×, ÷ and brackets.",
     "operands": [
      1,
      2,
      3
     ],
     "target": 7,
     "solution": "1+2*3"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "34:2",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "layers",
      "args": [
       7,
       false,
       {
        "noun": "construction markers",
        "story": "Overlapping construction markers lie across the bridge plans. The lost keystone is underneath."
       }
      ],
      "namespace": "34:stone-bridge-followup-2",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "34:stone-bridge-followup-2",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    },
    "stateVersion": 2
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
