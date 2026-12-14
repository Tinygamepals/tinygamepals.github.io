(function(root){'use strict';
const adventure={
  "id": 11,
  "version": 2,
  "title": "The Runaway Penguin Sled",
  "subtitle": "Catch a runaway parcel sled before the snow café opens.",
  "icon": "🐧",
  "color": "#347c94",
  "rating": "Explorer",
  "guide": "Pip the penguin postmaster",
  "ending": "The seal family opens the parcel. Inside is a tiny snowplow for clearing their front step. Pip puts a sign on his sled: “NO MORE MAGNETS, PLEASE!”",
  "scenes": [
   {
    "id": "stamps",
    "title": "The Secret Parcel",
    "story": "Pip’s delivery sled starts pulling sideways toward a giant metal snowplow. Someone has hidden a powerful magnet inside one of six identical parcels. Find the heavier parcel before the sled takes off again!",
    "puzzle": {
     "type": "escape-balance",
     "fixed": true,
     "boxes": 6,
     "heavy": 4,
     "maxWeighings": 2,
     "prompt": "Exactly one of these six parcels is heavier. Use the balance scale (at most two weighings) to prove which one it is. Then enter its parcel number.",
     // Cover both possible first-weighing outcomes without revealing the heavy parcel.
     "activityHints": [
      "Weigh equal groups first, keeping some parcels off the scale—balanced pans rule out everything on the scale.",
      "Weigh two parcels against two. If the scale balances, compare the two parcels left off. Otherwise, compare the two parcels on the heavier side."
     ]
    },
    "after": "Pip removes the magnet. The sled shoots forward down the hill, dropping supplies as it goes.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "packing",
    "title": "The sled checklist",
    "story": "Pip loads three supplies onto the sled. Remember their order so he can check his packing list.",
    "puzzle": {
     "type": "memory",
     "fixed": true,
     "recallMode": "forward",
     "prompt": "Remember these three supplies. Hide them, then tap them in the same order.",
     "items": [
      "Hat",
      "Fish",
      "Rope"
     ],
     "answer": [
      "Hat",
      "Fish",
      "Rope"
     ],
     "options": [
      "Hat",
      "Fish",
      "Rope"
     ],
     "activityHints": [
      "Picture the supplies together in a silly story.",
      "Say the three supplies in order before hiding them."
     ]
    },
    "after": "Pip checks the supplies and packs the sled snugly.",
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "memory",
       "fixed": true,
       "recallMode": "forward",
       "prompt": "Remember these three supplies. Hide them, then tap them in the same order.",
       "items": [
        "Map",
        "Bell",
        "Hat"
       ],
       "answer": [
        "Map",
        "Bell",
        "Hat"
       ],
       "options": [
        "Map",
        "Bell",
        "Hat"
       ],
       "activityHints": [
        "Picture the supplies together in a silly story.",
        "Say the three supplies in order before hiding them."
       ]
      },
      {
       "type": "memory",
       "fixed": true,
       "recallMode": "forward",
       "prompt": "Remember these three supplies. Hide them, then tap them in the same order.",
       "items": [
        "Rope",
        "Map",
        "Fish"
       ],
       "answer": [
        "Rope",
        "Map",
        "Fish"
       ],
       "options": [
        "Rope",
        "Map",
        "Fish"
       ],
       "activityHints": [
        "Picture the supplies together in a silly story.",
        "Say the three supplies in order before hiding them."
       ]
      },
      {
       "type": "memory",
       "fixed": true,
       "recallMode": "forward",
       "prompt": "Remember these three supplies. Hide them, then tap them in the same order.",
       "items": [
        "Bell",
        "Fish",
        "Rope"
       ],
       "answer": [
        "Bell",
        "Fish",
        "Rope"
       ],
       "options": [
        "Bell",
        "Fish",
        "Rope"
       ],
       "activityHints": [
        "Picture the supplies together in a silly story.",
        "Say the three supplies in order before hiding them."
       ]
      }
     ]
    },
    "stateVersion": 3
   },
   {
    "id": "cocoa",
    "title": "The Sled Junction",
    "story": "Pip catches up with two parcel sleds racing toward different stations. One is red, one is blue. Their tracks split at three switches. Send both sleds to their matching stations before they disappear into the snow.",
    "puzzle": {
     "type": "railway-switches",
     "fixed": true,
     "vehicleLabel": "sled",
     "prompt": "Set the switches so both sleds reach their own station.",
     "switches": [
      {
       "id": "S1",
       "states": ["left", "right"],
       "routes": {
        "left": "siding",
        "right": "S3.upper"
       }
      },
      {
       "id": "S2",
       "states": ["left", "right"],
       "routes": {
        "left": "S3.lower",
        "right": "siding"
       }
      },
      {
       "id": "S3",
       "states": ["straight", "crossed"],
       "routes": {
        "straight": {
         "upper": "Blue Station",
         "lower": "Red Station"
        },
        "crossed": {
         "upper": "Red Station",
         "lower": "Blue Station"
        }
       }
      }
     ],
     "trains": [
      { "id": "Red", "start": "S1", "station": "Red Station" },
      { "id": "Blue", "start": "S2", "station": "Blue Station" }
     ],
     "initial": {
      "S1": "left",
      "S2": "right",
      "S3": "straight"
     },
     "activityHints": [
      "Turn S1 and S2 away from their sidings toward S3 first.",
      "Notice S3 straight sends the upper track to Blue Station and lower track to Red Station, so check whether S3 needs to cross."
     ]
    },
    "after": "Both sleds reach the correct stations, and Pip gathers the parcels. Now the loaded sled is leaning dangerously to one side.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "sign",
    "title": "The Wobbly Sled",
    "story": "Pip loads six parcels onto a wobbly sled. The seal family is waiting, but the sled keeps leaning sideways.",
    "puzzle": {
     "type": "equal-distribution",
     "fixed": true,
     "prompt": "Put exactly three parcels on each side of the sled. Both sides must have the same total weight.",
     // Parcel labels describe weight, not game points; retain numeric weights and stable IDs.
     "items": [
      { "id": "parcel-1", "label": "1 weight unit", "icon": "📦", "weight": 1 },
      { "id": "parcel-2", "label": "2 weight units", "icon": "📦", "weight": 2 },
      { "id": "parcel-3", "label": "3 weight units", "icon": "📦", "weight": 3 },
      { "id": "parcel-4", "label": "4 weight units", "icon": "📦", "weight": 4 },
      { "id": "parcel-5", "label": "5 weight units", "icon": "📦", "weight": 5 },
      { "id": "parcel-7", "label": "7 weight units", "icon": "📦", "weight": 7 }
     ],
     "slotsPerSide": 3,
     "activityHints": [
      "Both the number of parcels and their weights matter.",
      "Think about what a fair share of all the weight would be.",
      "Try two partners for the heaviest parcel, then compare the other side."
     ],
     "solvedRider": {
      "icon": "🐧",
      "side": 0
     }
    },
    "after": "The sled balances perfectly. Pip jumps aboard—and it tilts again.\n\n“Oh. I forgot to weigh the penguin!”",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "welcome",
    "title": "The Broken Ice Bridge",
    "story": "The snow café is just across a frozen stream. The bridge has broken into numbered ice blocks. Pip needs to connect them into the longest possible safe bridge.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "ice-bridge-chain"
    },
    "widgetCopy": {
     "startLabel": "Start",
     "endLabel": "Café"
    },
    "hints": [
     "Start with a 2 on the left. The numbers on each block stay in their original order.",
     "Compare the available blocks before choosing which path to follow to 6."
    ],
    "after": "The sled crosses the bridge and reaches the café with the last parcel just in time.",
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
