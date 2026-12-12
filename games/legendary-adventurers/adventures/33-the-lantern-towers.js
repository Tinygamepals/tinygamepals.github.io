(function(root){'use strict';
const adventure={
  "id": 33,
  "title": "The Lantern Towers",
  "subtitle": "Light the way for a lost airship.",
  "icon": "🏯",
  "color": "#a0753c",
  "rating": "Legendary 🔥🔥",
  "guide": "Mango the monkey",
  "ending": "The towers send their signal with the smallest set of runes. A lost airship sees the lights and sails safely into town.",
  "scenes": [
   {
    "id": "tower-network",
    "title": "The Lantern Tower Signal",
    "story": "Five lantern towers are ready to send a welcome signal. Connected towers must use different runes, and the city has only a small rune supply. Find a clever way to reuse it.",
    "after": "The first puzzle is solved. Your new clue leads to the airship cable.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "tower-network"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "33:0",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "33:tower-network",
      "tier": "Legendary",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "tower-network-followup-1",
    "title": "The two airship signals",
    "story": "One signal tower must reach both lost airships at the same time. Rotate the cable tiles so the signal branches to each airship.",
    "after": "Both airships receive the tower message at once.",
    "puzzle": {
     "type": "rotation",
     "fixed": true,
     "width": 3,
     "height": 3,
     "blocked": [
      0,
      5,
      6
     ],
     "ports": [
      [],
      [
       2,
       1
      ],
      [
       3,
       1
      ],
      [
       3,
       1
      ],
      [
       3,
       0,
       2
      ],
      [],
      [],
      [
       0,
       1
      ],
      [
       3,
       1
      ]
     ],
     "initial": [
      0,
      1,
      1,
      1,
      1,
      0,
      0,
      2,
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
       "id": "signal",
       "entry": {
        "cell": 3,
        "dir": 3
       },
       "exits": [
        {
         "cell": 2,
         "dir": 1,
         "label": "🛩️ Airship 1"
        },
        {
         "cell": 8,
         "dir": 1,
         "label": "🚁 Airship 2"
        }
       ],
       "entryLabel": "📡 Tower signal",
       "exitLabel": "🛩️ Airships"
      }
     ],
     "networkHint": "Check that the tower signal reaches both airships and that every cable opening connects with no leaks.",
     "checkLabel": "Check answer",
     "networkMessages": {
      "leak": "Some cable openings are unconnected. Make sure every opening connects cleanly.",
      "uncovered": "Connect every cable tile into the tower signal network with no unused loops."
     },
     "activityHints": [
      "Start with the three-way cable piece in the middle so the signal can split upward and downward.",
      "Make sure every open end connects cleanly to another cable, the tower, or one of the two airships."
     ],
     "prompt": "Turn the cable tiles so the tower signal reaches both airships. Every opening must connect to another tile or to the tower or an airship, and every cable tile must be part of the network."
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "tower-network-followup-2",
    "title": "The landing-pad seal",
    "story": "Balance the landing-pad numbers before the airship arrives.",
    "after": "The towers send their signal with the smallest set of runes. A lost airship sees the lights and sails safely into town.",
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
      "namespace": "33:2",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "tiles",
      "namespace": "33:tower-network-followup-2",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "33:tower-network-followup-2",
      "tier": "Legendary",
      "guide": "Mango the monkey"
     }
    }
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
