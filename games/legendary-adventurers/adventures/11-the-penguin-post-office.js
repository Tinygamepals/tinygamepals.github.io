(function(root){'use strict';
const adventure={
  "id": 11,
  "title": "The Penguin Post Office",
  "subtitle": "Deliver snow mail and rescue a seal.",
  "icon": "🐧",
  "color": "#347c94",
  "rating": "Explorer",
  "guide": "Pip the penguin postmaster",
  "ending": "The seal family is together again. Pip opens a cozy snow café, where every explorer gets a pretend mug of warm cocoa.",
  "scenes": [
   {
    "id": "stamps",
    "title": "The slippery stamp desk",
    "story": "Pip needs a different postage design for each envelope before the sled departs.",
    "puzzle": {
     "type": "number",
     "fixed": true,
     "prompt": "Each envelope gets one red stamp and one blue stamp. The Star stamp cannot be paired with the Fish stamp. How many different valid pairs are possible?",
     "visualGroups": [
      {
       "heading": "Red stamps",
       "tone": "red",
       "items": [
        {
         "icon": "⭐",
         "label": "Star"
        },
        {
         "icon": "❤️",
         "label": "Heart"
        },
        {
         "icon": "🌙",
         "label": "Moon"
        }
       ]
      },
      {
       "heading": "Blue stamps",
       "tone": "blue",
       "items": [
        {
         "icon": "🐟",
         "label": "Fish"
        },
        {
         "icon": "🔔",
         "label": "Bell"
        }
       ]
      }
     ],
     "answer": 5,
     "activityHints": [
      "Count the valid blue stamp partners for each red stamp.",
      "Star can only pair with Bell, while Heart and Moon can each pair with either blue stamp."
     ]
    },
    "after": "The letters have all the stamp designs they need.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "packing",
    "title": "The sled checklist",
    "story": "Pip loads five sled supplies, then checks the pile after a snowy bump. One supply fell off!",
    "puzzle": {
     "type": "memory",
     "fixed": true,
     "recallMode": "missing-object",
     "prompt": "Study the five sled supplies. Hide them, then look at the four left behind and choose which supply is missing.",
     "items": [
      "Hat",
      "Fish",
      "Rope",
      "Bell",
      "Map"
     ],
     "remainingItems": [
      "Bell",
      "Hat",
      "Map",
      "Fish"
     ],
     "options": [
      "Bell",
      "Fish",
      "Hat",
      "Map",
      "Rope"
     ],
     "answer": [
      "Rope"
     ],
     "activityHints": [
      "Match each of the four supplies still on the sled back to the five you studied.",
      "Check the five supplies one by one to spot the single missing item."
     ]
    },
    "after": "You spot the missing rope and pack the sled snugly.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "cocoa",
    "title": "Warm cocoa for everyone",
    "story": "A seal family poured three mugs of warm cocoa, but the marshmallows are uneven. Equalize the mugs by moving marshmallows from the fullest mug to the emptiest mug.",
    "puzzle": {
     "type": "number",
     "fixed": true,
     "prompt": "Move marshmallows only from the fullest mug to the emptiest mug until all three mugs have equal amounts. How many marshmallows must you move?",
     "visualCardsAria": "Three cocoa mugs with marshmallow counts",
     "visualCards": [
      {
       "icon": "☕",
       "label": "Mug 1",
       "value": "2",
       "detail": "marshmallows"
      },
      {
       "icon": "☕",
       "label": "Mug 2",
       "value": "5",
       "detail": "marshmallows"
      },
      {
       "icon": "☕",
       "label": "Mug 3",
       "value": "8",
       "detail": "marshmallows"
      }
     ],
     "answer": 3,
     "activityHints": [
      "The middle mug already has the right amount.",
      "Count how many marshmallows must move from the mug with 8 to the mug with 2 so both reach 5."
     ]
    },
    "after": "Every mug holds five marshmallows, and the helpers are warm and ready to go.",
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
     "items": [
      {
       "id": "parcel-1",
       "label": "1 points",
       "icon": "📦",
       "weight": 1
      },
      {
       "id": "parcel-2",
       "label": "2 points",
       "icon": "📦",
       "weight": 2
      },
      {
       "id": "parcel-3",
       "label": "3 points",
       "icon": "📦",
       "weight": 3
      },
      {
       "id": "parcel-4",
       "label": "4 points",
       "icon": "📦",
       "weight": 4
      },
      {
       "id": "parcel-5",
       "label": "5 points",
       "icon": "📦",
       "weight": 5
      },
      {
       "id": "parcel-7",
       "label": "7 points",
       "icon": "📦",
       "weight": 7
      }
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
    "title": "The Last Delivery",
    "story": "Pip reaches the delivery station with one final parcel. The seal family needs it before their snow café opens.",
    "puzzle": {
     "type": "timetable",
     "fixed": true,
     "prompt": "Which sled should Pip take?",
     "readyAt": 600,
     "deadline": 630,
     "columns": [
      {
       "key": "label",
       "label": "Sled"
      },
      {
       "key": "departure",
       "label": "Departure"
      },
      {
       "key": "arrival",
       "label": "Arrival"
      }
     ],
     "rows": [
      {
       "id": "A",
       "label": "A",
       "departure": 595,
       "arrival": 615
      },
      {
       "id": "B",
       "label": "B",
       "departure": 605,
       "arrival": 625
      },
      {
       "id": "C",
       "label": "C",
       "departure": 610,
       "arrival": 635
      }
     ],
     "factClues": [
      "Pip reaches the station at 10:00 AM.",
      "The parcel must arrive before 10:30 AM."
     ],
     "activityHints": [
      "Pip cannot catch a sled that has already left.",
      "Compare the arrival times with the café’s opening time.",
      "The chosen sled must fit both time requirements."
     ]
    },
    "after": "The final parcel arrives before the café opens. The seal family waves Pip inside, where cocoa is already waiting.",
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
